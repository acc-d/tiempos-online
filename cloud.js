/*
 * Rally Online · sincronización con Supabase
 *
 * Las páginas siguen guardando en localStorage como siempre. Este archivo:
 *  - Sube a Supabase los cambios de las claves compartidas (solo con sesión iniciada).
 *  - Descarga los datos al abrir la página y escucha cambios en directo (Realtime).
 *  - Trocea cada clave en varias filas (un rally, un horario...) para que dos personas
 *    editando a la vez cosas distintas no se pisen.
 *
 * Cada página puede definir window.RallyCloudHooks[clave](valor) para pintar los datos
 * nuevos sin recargar. Si el hook devuelve false, se reintenta más tarde (p. ej. el
 * usuario está escribiendo en un campo).
 */
(function () {
  'use strict';

  const cfg = window.RALLY_SUPABASE || {};
  const TABLE = cfg.table || 'rally_store';
  const configured = !!(cfg.url && cfg.anonKey && !/TU_/.test(cfg.url + cfg.anonKey));
  const enabled = configured && !!(window.supabase && window.supabase.createClient);
  const ls = window.localStorage;
  const rawSet = Storage.prototype.setItem;

  // ---------- utilidades ----------
  const parse = (text) => { try { return JSON.parse(text); } catch (_) { return null; } };
  function sortDeep(v) {
    if (Array.isArray(v)) return v.map(sortDeep);
    if (v && typeof v === 'object') {
      const out = {};
      Object.keys(v).sort().forEach((k) => { out[k] = sortDeep(v[k]); });
      return out;
    }
    return v;
  }
  const stable = (v) => JSON.stringify(sortDeep(v));

  // Supabase a veces emite la sesión con la hora un poco adelantada respecto a la base de datos
  // ("JWT issued at future"). Pasados unos segundos ya es válida, así que se reintenta.
  const isClockSkew = (e) => /issued at future|used before issued/i.test(String((e && e.message) || e || ''));
  async function retrySkew(run, tries = 12, wait = 1500) {
    let res = await run();
    for (let i = 0; i < tries && res && res.error && isClockSkew(res.error); i++) {
      await new Promise((r) => setTimeout(r, wait));
      res = await run();
    }
    return res;
  }
  const stableRows = (rows) => {
    const out = {};
    Object.keys(rows).forEach((k) => { out[k] = stable(rows[k]); });
    return out;
  };
  const sameRows = (a, b) => {
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every((k) => a[k] === b[k]);
  };

  // ---------- cómo se trocea cada clave de localStorage en filas ----------
  const CODECS = {
    // Web principal: lista de rallies + detalle (inscritos, itinerario, sanciones) de cada uno
    rallyOnlineData: {
      prefix: 'app:',
      explode(v) {
        const rows = {};
        if (!v || !Array.isArray(v.events)) return rows;
        rows['app:events'] = v.events;
        Object.entries(v.details || {}).forEach(([id, d]) => { rows['app:detail:' + id] = d; });
        return rows;
      },
      implode(rows) {
        if (!Array.isArray(rows['app:events'])) return null;
        const details = {};
        Object.entries(rows).forEach(([k, v]) => {
          if (k.startsWith('app:detail:')) details[k.slice('app:detail:'.length)] = v;
        });
        return { events: rows['app:events'], details };
      }
    },
    // Controles horarios: cada prueba en una fila y cada horario (piloto + control) en otra
    rallyControlManagerV1: {
      prefix: 'mgr:',
      explode(list) {
        const rows = {};
        if (!Array.isArray(list)) return rows;
        rows['mgr:list'] = list.map((r) => String(r.id));
        list.forEach((r) => {
          const { schedules, ...rest } = r;
          rows['mgr:rally:' + r.id] = rest;
          Object.entries(schedules || {}).forEach(([crew, byControl]) => {
            Object.entries(byControl || {}).forEach(([control, value]) => {
              rows['mgr:sch:' + JSON.stringify([String(r.id), crew, control])] = value;
            });
          });
        });
        return rows;
      },
      implode(rows) {
        const ids = rows['mgr:list'];
        if (!Array.isArray(ids)) return null;
        const byId = {};
        ids.forEach((id) => {
          const r = rows['mgr:rally:' + id];
          if (r) byId[id] = { ...r, schedules: {} };
        });
        Object.entries(rows).forEach(([k, v]) => {
          if (!k.startsWith('mgr:sch:')) return;
          const parts = parse(k.slice('mgr:sch:'.length));
          if (!Array.isArray(parts)) return;
          const [id, crew, control] = parts, r = byId[id];
          if (!r) return;
          (r.schedules[crew] = r.schedules[crew] || {})[control] = v;
        });
        return ids.map((id) => byId[id]).filter(Boolean);
      }
    },
    // Registros antiguos de la Control Card (formato previo)
    rallyControlRecordsV1: {
      prefix: 'rec:',
      explode(v) { return v && typeof v === 'object' ? { 'rec:all': v } : {}; },
      implode(rows) { return rows['rec:all'] || null; }
    }
  };
  const KEYS = Object.keys(CODECS);
  const keyForRow = (rowKey) => KEYS.find((k) => rowKey.startsWith(CODECS[k].prefix));
  const localRows = (k) => CODECS[k].explode(parse(ls.getItem(k)));

  // ---------- estado ----------
  const remote = {};          // filas tal y como están en Supabase
  const base = {};            // por clave: filas (stable) con las que está alineado este navegador
  const uploadTimers = {};
  const applyTimers = {};
  const pendingApply = new Set();
  const bootSnapshot = {};    // lo que había en localStorage antes de arrancar la página
  let client = null, session = null, ready = false, applying = false, connected = false;
  // Cuentas de la web VRC: solo se usan para iniciar sesión (no se guarda nada allí)
  const vrcCfg = window.RALLY_VRC || {};
  let vrcClient = null, clientReadyResolve;
  // Pase de editor firmado por la función vrc-login (solo en memoria: al recargar se vuelve a entrar)
  let staffToken = null, staffTimer = null, staffClient = null, loginBusy = null;
  const db = () => (staffToken && staffClient ? staffClient : client);
  function clearStaff() {
    staffToken = null;
    clearTimeout(staffTimer);
    staffTimer = null;
  }
  const clientReady = new Promise((resolve) => { clientReadyResolve = resolve; });
  let inflight = 0, lastError = '';
  const buffered = [];

  KEYS.forEach((k) => { bootSnapshot[k] = stableRows(localRows(k)); });

  // ---------- indicador de estado ----------
  let badge = null;
  function setStatus() {
    if (!document.body) return;
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'cloudStatus';
      badge.setAttribute('role', 'status');
      badge.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:9999;padding:5px 9px;border-radius:999px;font:700 11px/1.2 Arial,sans-serif;letter-spacing:.3px;background:#11171dd9;color:#fff;pointer-events:none;box-shadow:0 2px 8px #0004';
      document.body.appendChild(badge);
    }
    let text, color;
    if (!configured) { text = 'Modo local · falta config.js'; color = '#f5a524'; }
    else if (!enabled) { text = 'Sin conexión con Supabase'; color = '#f04438'; }
    else if (lastError) { text = 'Error al guardar · ' + lastError; color = '#f04438'; }
    else if (inflight) { text = 'Guardando…'; color = '#f5a524'; }
    else if (!ready) { text = 'Conectando…'; color = '#f5a524'; }
    else if (!connected) { text = 'Reconectando…'; color = '#f5a524'; }
    else { text = session ? 'En directo · sesión iniciada' : 'En directo'; color = '#32d583'; }
    badge.innerHTML = '<span style="color:' + color + '">●</span> ' + text.replace(/[<>&]/g, '');
  }

  // ---------- subida ----------
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (enabled && this === ls && CODECS[k] && !applying) scheduleUpload(k);
  };

  function scheduleUpload(k) {
    if (!ready) return;
    clearTimeout(uploadTimers[k]);
    uploadTimers[k] = setTimeout(() => { delete uploadTimers[k]; upload(k); }, 250);
  }

  function upload(k) {
    if (!ready || !session) return Promise.resolve();
    const rows = localRows(k);
    if (!Object.keys(rows).length) return Promise.resolve();
    const prev = base[k] || {}, now = stableRows(rows);
    const upserts = [], deletes = [], stamp = new Date().toISOString();
    Object.keys(rows).forEach((rk) => {
      if (prev[rk] !== now[rk]) upserts.push({ key: rk, value: rows[rk], updated_at: stamp });
    });
    Object.keys(prev).forEach((rk) => { if (!(rk in rows)) deletes.push(rk); });
    if (!upserts.length && !deletes.length) return Promise.resolve();

    // Optimista: lo damos por guardado y, si falla, se reintenta en el siguiente cambio
    base[k] = now;
    upserts.forEach((r) => { remote[r.key] = r.value; });
    deletes.forEach((rk) => { delete remote[rk]; });
    inflight++; setStatus();

    const jobs = [];
    for (let i = 0; i < upserts.length; i += 200) {
      const chunk = upserts.slice(i, i + 200);
      jobs.push(retrySkew(() => db().from(TABLE).upsert(chunk), 6));
    }
    for (let i = 0; i < deletes.length; i += 200) {
      const chunk = deletes.slice(i, i + 200);
      jobs.push(retrySkew(() => db().from(TABLE).delete().in('key', chunk), 6));
    }
    return Promise.all(jobs).then((results) => {
      const failed = results.find((r) => r && r.error);
      if (failed) throw failed.error;
      lastError = '';
    }).catch((err) => {
      console.warn('[RallyCloud] No se pudo guardar en Supabase', err);
      lastError = (err && (err.code === '42501' ? 'sin permiso' : err.message)) || 'desconocido';
      base[k] = prev;
    }).finally(() => { inflight--; setStatus(); });
  }

  function flush() {
    const jobs = [];
    Object.keys(uploadTimers).forEach((k) => {
      clearTimeout(uploadTimers[k]);
      delete uploadTimers[k];
      jobs.push(upload(k));
    });
    return Promise.all(jobs);
  }

  // ---------- bajada ----------
  function remoteRowsFor(k) {
    const rows = {};
    Object.keys(remote).forEach((rk) => { if (keyForRow(rk) === k) rows[rk] = remote[rk]; });
    return rows;
  }

  function applyRemote(k, force) {
    const rows = remoteRowsFor(k);
    if (!Object.keys(rows).length) { base[k] = base[k] || {}; return; }
    const value = CODECS[k].implode(rows);
    if (value == null) return;
    const incoming = stableRows(rows);
    if (!force && sameRows(incoming, stableRows(localRows(k)))) {
      base[k] = incoming;
      pendingApply.delete(k);
      return;
    }
    const prevText = ls.getItem(k), prevBase = base[k];
    applying = true;
    try {
      rawSet.call(ls, k, JSON.stringify(value));
      base[k] = incoming;
      const hook = window.RallyCloudHooks && window.RallyCloudHooks[k];
      if (hook && hook(value) === false) {
        // La página no puede refrescarse ahora mismo: se deja como estaba y se reintenta
        if (prevText == null) ls.removeItem(k); else rawSet.call(ls, k, prevText);
        base[k] = prevBase;
        pendingApply.add(k);
        return;
      }
      pendingApply.delete(k);
    } catch (err) {
      console.warn('[RallyCloud] Error aplicando datos recibidos', err);
    } finally {
      applying = false;
    }
  }

  function scheduleApply(k) {
    clearTimeout(applyTimers[k]);
    applyTimers[k] = setTimeout(() => {
      // Si hay cambios propios esperando, se suben antes de pintar lo recibido
      if (uploadTimers[k]) { clearTimeout(uploadTimers[k]); delete uploadTimers[k]; upload(k); }
      applyRemote(k);
    }, 120);
  }

  function onChange(payload) {
    if (!ready) { buffered.push(payload); return; }
    const row = payload.eventType === 'DELETE' ? payload.old : payload.new;
    const rk = row && row.key;
    if (!rk) return;
    if (payload.eventType === 'DELETE') delete remote[rk]; else remote[rk] = payload.new.value;
    const k = keyForRow(rk);
    if (k) scheduleApply(k);
  }

  async function fetchAll() {
    const all = {};
    const PAGE = 1000;
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await client.from(TABLE).select('key,value').order('key').range(from, from + PAGE - 1);
      if (error) throw error;
      data.forEach((r) => { all[r.key] = r.value; });
      if (data.length < PAGE) break;
    }
    return all;
  }

  async function resync() {
    try {
      const all = await fetchAll();
      Object.keys(remote).forEach((rk) => delete remote[rk]);
      Object.assign(remote, all);
      KEYS.forEach((k) => applyRemote(k));
    } catch (err) {
      console.warn('[RallyCloud] No se pudo resincronizar', err);
    }
  }

  const domReady = new Promise((resolve) => {
    if (document.readyState !== 'loading') resolve();
    else document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });

  async function start() {
    await domReady;
    setStatus();
    if (!enabled) {
      if (configured) console.warn('[RallyCloud] No se pudo cargar supabase-js.');
      return;
    }
    client = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, storageKey: 'rally-online-auth' }
    });
    // Segundo cliente solo para escribir con el pase de editor firmado por vrc-login
    staffClient = window.supabase.createClient(cfg.url, cfg.anonKey, {
      accessToken: async () => (staffToken ? staffToken.access_token : cfg.anonKey)
    });
    if (vrcCfg.url && vrcCfg.anonKey) {
      vrcClient = window.supabase.createClient(vrcCfg.url, vrcCfg.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'rally-online-vrc-tmp' }
      });
    }
    clientReadyResolve();
    try { session = (await client.auth.getSession()).data.session; } catch (_) { session = null; }
    client.auth.onAuthStateChange((_event, s) => { if (staffToken) return; session = s; setStatus(); });

    let everConnected = false;
    client.channel('rally_store_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, onChange)
      .subscribe((status) => {
        const was = connected;
        connected = status === 'SUBSCRIBED';
        if (connected && everConnected && !was && ready) resync();
        if (connected) everConnected = true;
        setStatus();
      });

    try {
      Object.assign(remote, await fetchAll());
    } catch (err) {
      console.warn('[RallyCloud] No se pudieron descargar los datos', err);
      lastError = (err.code === '42P01' || err.code === 'PGRST205' || /schema cache/.test(err.message || ''))
        ? 'falta ejecutar supabase-setup.sql'
        : (err.message || 'descarga');
    }

    KEYS.forEach((k) => {
      const rows = remoteRowsFor(k);
      if (!Object.keys(rows).length) { base[k] = {}; return; }   // en la nube aún no hay nada
      const incoming = stableRows(rows);
      if (sameRows(incoming, bootSnapshot[k])) base[k] = incoming; // ya estaba al día
      else applyRemote(k, true);                                   // pintar lo de la nube
    });

    ready = true;
    buffered.splice(0).forEach(onChange);
    setStatus();

    setInterval(() => { pendingApply.forEach((k) => applyRemote(k)); }, 2000);
    document.addEventListener('focusout', () => {
      setTimeout(() => pendingApply.forEach((k) => applyRemote(k)), 60);
    });
    window.addEventListener('pagehide', () => { flush(); });
  }

  // ---------- API para las páginas ----------
  window.RallyCloud = {
    get enabled() { return enabled; },
    get loggedIn() { return !!session; },
    get userEmail() { return session && session.user ? session.user.email : ''; },
    login(email, password) {
      // Si ya hay un inicio de sesión en marcha (doble clic), se espera a ese
      if (!loginBusy) loginBusy = this._login(email, password).finally(() => { loginBusy = null; });
      return loginBusy;
    },
    // Piloto: comprueba la cuenta de la web VRC y devuelve su nombre (no da permiso de edición)
    async vrcProfile(email, password) {
      if (!enabled) return { ok: false, error: 'No se pudo conectar con Supabase.' };
      await clientReady;
      if (!vrcClient) return { ok: false, error: 'Falta la configuración de la web VRC (config.js).' };
      const vrcLogin = await vrcClient.auth.signInWithPassword({ email, password });
      if (vrcLogin.error || !vrcLogin.data.session) {
        const msg = (vrcLogin.error && vrcLogin.error.message) || '';
        return { ok: false, error: /confirm/i.test(msg) ? 'Confirma primero tu correo en la web VRC.' : 'Correo o contraseña incorrectos. Usa tu cuenta de la web VRC.' };
      }
      try {
        const user = vrcLogin.data.session.user;
        const { data: profile } = await vrcClient.from('profiles').select('nombre,apellido').eq('id', user.id).maybeSingle();
        const nombre = String((profile && profile.nombre) || '').trim(), apellido = String((profile && profile.apellido) || '').trim();
        return { ok: true, email: String(user.email || email).toLowerCase(), nombre, apellido, name: [nombre, apellido].filter(Boolean).join(' ') };
      } catch (err) {
        return { ok: false, error: 'No se pudo leer tu perfil de la web VRC.' };
      } finally {
        vrcClient.auth.signOut({ scope: 'local' }).catch(() => { /* nada */ });
      }
    },
    async _login(email, password) {
      if (!enabled) {
        return { ok: false, error: configured ? 'No se pudo conectar con Supabase.' : 'Supabase no está configurado (config.js).' };
      }
      await clientReady;
      if (!vrcClient) return { ok: false, error: 'Falta la configuración de la web VRC (config.js).' };

      // 1) Login con la cuenta de la web VRC (su propio Supabase)
      const vrcLogin = await vrcClient.auth.signInWithPassword({ email, password });
      if (vrcLogin.error || !vrcLogin.data.session) {
        const msg = (vrcLogin.error && vrcLogin.error.message) || '';
        return {
          ok: false,
          error: /confirm/i.test(msg)
            ? 'Confirma primero tu correo en la web VRC.'
            : 'Correo o contraseña incorrectos. Usa tu cuenta de la web VRC.'
        };
      }
      const vrcToken = vrcLogin.data.session.access_token;

      // 2) La función vrc-login comprueba el permiso y abre la sesión en el Supabase de los datos
      let exchange;
      try {
        exchange = await client.functions.invoke(vrcCfg.loginFunction || 'vrc-login', { body: { vrc_token: vrcToken } });
      } catch (err) {
        exchange = { error: err };
      }
      vrcClient.auth.signOut({ scope: 'local' }).catch(() => { /* nada */ });
      if (exchange.error || !exchange.data || !(exchange.data.token_hash || exchange.data.access_token)) {
        let msg = '';
        try { msg = (await exchange.error.context.json()).error; } catch (_) { /* sin cuerpo */ }
        if (!msg && exchange.error && /404|not found|Failed to send/i.test(String(exchange.error.message || exchange.error))) {
          msg = 'Falta desplegar la función vrc-login en Supabase.';
        }
        return { ok: false, error: msg || 'No se pudo iniciar sesión en el live timing.' };
      }
      let data;
      if (exchange.data.access_token) {
        // Pase de editor firmado por la función (sin el problema de reloj de Supabase)
        try { await client.auth.signOut({ scope: 'local' }); } catch (_) { /* no había sesión */ }
        clearStaff();
        staffToken = { access_token: exchange.data.access_token, expires_at: exchange.data.expires_at };
        data = { session: { access_token: staffToken.access_token, expires_at: staffToken.expires_at, user: { email: exchange.data.email } } };
      } else {
        clearStaff();
        let verify = await client.auth.verifyOtp({ token_hash: exchange.data.token_hash, type: 'email' });
        if (verify.error) verify = await client.auth.verifyOtp({ token_hash: exchange.data.token_hash, type: 'magiclink' });
        if (verify.error || !verify.data.session) return { ok: false, error: 'No se pudo abrir la sesión del live timing.' };
        data = verify.data;
      }

      // Solo el staff (tabla rally_staff) puede editar; cualquier otra cuenta se rechaza
      const perm = await retrySkew(() => db().rpc('rally_can_edit'));
      if (perm.error || perm.data !== true) {
        if (perm.error) console.warn('[RallyCloud] rally_can_edit', perm.error);
        else {
          // Diagnóstico solo en la consola: qué ve la base de datos de esta sesión
          try { console.warn('[RallyCloud] Sin permiso', (await db().rpc('rally_whoami')).data, 'rol VRC:', exchange.data.role); } catch (_) { /* nada */ }
        }
        clearStaff();
        try { await client.auth.signOut({ scope: 'local' }); } catch (_) { /* nada */ }
        session = null;
        setStatus();
        let msg = 'Esta cuenta no tiene permiso para editar el live timing.';
        if (perm.error) {
          const e = perm.error;
          msg = (e.code === 'PGRST202' || e.code === '42883')
            ? 'Falta ejecutar supabase-setup.sql (no existe rally_can_edit).'
            : isClockSkew(e)
              ? 'El reloj de Supabase va desfasado (' + e.message + '). Añade el secret LEGACY_JWT_SECRET a la función vrc-login.'
              : 'No se pudo comprobar el permiso: ' + (e.message || e.code || 'error desconocido');
        }
        return { ok: false, error: msg };
      }
      session = data.session;
      if (staffToken && staffToken.expires_at) {
        // Al caducar el pase, se vuelve a modo lectura (hay que iniciar sesión otra vez)
        const ms = staffToken.expires_at * 1000 - Date.now();
        staffTimer = setTimeout(() => { clearStaff(); session = null; setStatus(); }, Math.max(0, Math.min(ms, 2147483000)));
      }
      setStatus();
      return { ok: true };
    },
    async logout() {
      if (!enabled || !client) return;
      try { await flush(); } catch (_) { /* nada */ }
      if (staffToken) clearStaff();
      else await client.auth.signOut();
      session = null;
      setStatus();
    },
    flush,
    resync
  };

  start();
})();
