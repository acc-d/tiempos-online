/*
 * Datos de conexión a Supabase (el mismo proyecto que usaba el live timing anterior).
 * Están en Supabase → Project Settings → API.
 *
 * La "anon key" es PÚBLICA por diseño: se puede subir a GitHub.
 * Lo que protege los datos son las reglas de supabase-setup.sql (tabla rally_staff).
 * NUNCA pongas aquí la "service_role key" ni la "secret key".
 */
window.RALLY_SUPABASE = {
  url: 'https://hvneymozipjzcbskhdbg.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2bmV5bW96aXBqemNic2toZGJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM2ODM1MjUsImV4cCI6MjA5OTI1OTUyNX0.I7fa3U_L18x5HBLTkLgsr2GdB-0wdp3ElwS35oCqcLg'
};

/*
 * Login con las cuentas de la web VRC (https://acc-d.github.io/vrc/).
 * Se inicia sesión contra el Supabase de VRC y la Edge Function "vrc-login"
 * (supabase/functions/vrc-login) abre la sesión en el Supabase de arriba,
 * que es donde se guardan todos los datos. La anon key de VRC también es pública.
 */
window.RALLY_VRC = {
  url: 'https://qfjdwfwfkhefwrpmigev.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmamR3Zndma2hlZndycG1pZ2V2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3OTY1MDgsImV4cCI6MjA5MzM3MjUwOH0.pqnFfi5Q3VTc6QTcwiOum5kJigg8nGkqDVDj72zUHd0',
  loginFunction: 'vrc-login',
  web: 'https://acc-d.github.io/vrc/'
};
