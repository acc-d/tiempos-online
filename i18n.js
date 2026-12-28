/*
 * Rally Online · traducción Español / Inglés
 *
 * Traduce lo que aparece en pantalla (también lo que se genera después: tablas, avisos,
 * errores…) con un diccionario. Los datos que escribe el director (nombres de rallies,
 * pilotos, tramos) no están en el diccionario y se quedan como están.
 * Los datos guardados no cambian nunca: solo cambia lo que se muestra.
 *
 * Uso desde las páginas: RallyI18n.set('en' | 'es'), RallyI18n.lang, RallyI18n.t(texto).
 */
(function () {
  'use strict';

  var STORE_KEY = 'rallyLang';

  // ---------- diccionario (en minúsculas se busca igual: "COMPLETADO" usa "Completado") ----------
  var DICT = {
    // Cabecera, menú y portada
    'Rally Online | Tiempos y resultados': 'Rally Online | Live timing and results',
    'CRONOMETRAJE Y RESULTADOS': 'TIMING AND RESULTS',
    'RALLY ONLINE · CRONOMETRAJE Y RESULTADOS': 'RALLY ONLINE · TIMING AND RESULTS',
    'MADRID EN DIRECTO': 'MADRID LIVE',
    'Hora Real del Rally': 'Official rally time',
    'Oscuro': 'Dark',
    'Claro': 'Light',
    'MODO DIRECTOR': 'DIRECTOR MODE',
    'MODO DIRECTOR ACTIVO': 'DIRECTOR MODE ON',
    'Volver a la web': 'Back to website',
    'Volviendo a la web VRC…': 'Going back to the VRC website…',
    'Inicio': 'Home',
    'Itinerario': 'Itinerary',
    'Controles Horarios': 'Time Controls',
    'Equipos': 'Crews',
    'Resultados': 'Results',
    'Cambiar a modo oscuro': 'Switch to dark mode',
    'Cambiar a modo claro': 'Switch to light mode',
    'Estilo Claro / Oscuro': 'Light / Dark style',
    'Idioma': 'Language',
    'Idioma: Español': 'Language: Spanish',
    'Idioma: Inglés': 'Language: English',
    'Español': 'Spanish',
    'Inglés': 'English',
    'Abrir menú': 'Open menu',
    'Cerrar menú': 'Close menu',
    'Menú principal': 'Main menu',
    'Cerrar': 'Close',
    'Cambiar tema': 'Change theme',
    'Cambiar idioma': 'Change language',
    'Logo Rally Online': 'Rally Online logo',
    '← Todos los rallies': '← All rallies',
    'Todos los rallies': 'All rallies',
    'Archivo de rallies': 'Rally archive',
    'Todos los años': 'All years',
    'Buscar rally…': 'Search rally…',
    'Buscar rally': 'Search rally',
    'Buscar piloto o equipo…': 'Search driver or team…',
    'No se encontraron rallies.': 'No rallies found.',
    'Maqueta interactiva con datos de demostración. Los resultados, participantes y placas son ejemplos; se pueden reemplazar por los datos oficiales del rally.':
      'Interactive mock-up with demo data. Results, entrants and plates are examples; they can be replaced with the official rally data.',
    'Datos de ejemplo para demostración': 'Sample data for demonstration',
    'Patrocinadores': 'Sponsors',
    'Volver a la web VRC': 'Back to the VRC website',
    'En directo': 'Live',
    'EN DIRECTO': 'LIVE',

    // Acceso de dirección / controles
    'Acceso de dirección': 'Director access',
    'Acceso a controles': 'Time control access',
    'Entra con tu cuenta de la': 'Sign in with your',
    'web VRC': 'VRC website',
    '(el mismo correo y contraseña).': 'account (same email and password).',
    'para registrar horas reales y firmas.': 'account to record actual times and signatures.',
    'Inicia sesión para registrar horas reales y firmas.': 'Sign in to record actual times and signatures.',
    'Introduce tus credenciales para entrar en modo director.': 'Enter your credentials to enter director mode.',
    'Correo electrónico': 'Email',
    'Correo': 'Email',
    'Contraseña': 'Password',
    'Acceder': 'Sign in',
    'Iniciar sesión': 'Sign in',
    'Cerrar sesión': 'Sign out',
    'Cancelar': 'Cancel',
    'Modo director activo': 'Director mode on',
    'Has iniciado sesión correctamente.': 'You have signed in successfully.',
    'Correo o contraseña incorrectos.': 'Wrong email or password.',

    // Mensajes de conexión y login (cloud.js)
    'Modo local · falta config.js': 'Local mode · config.js missing',
    'Sin conexión con Supabase': 'No connection to Supabase',
    'Guardando…': 'Saving…',
    'Conectando…': 'Connecting…',
    'Reconectando…': 'Reconnecting…',
    'En directo · sesión iniciada': 'Live · signed in',
    'sin permiso': 'no permission',
    'desconocido': 'unknown',
    'falta ejecutar supabase-setup.sql': 'supabase-setup.sql has not been run',
    'No se pudo conectar con Supabase.': 'Could not connect to Supabase.',
    'Supabase no está configurado (config.js).': 'Supabase is not configured (config.js).',
    'Falta la configuración de la web VRC (config.js).': 'The VRC website configuration is missing (config.js).',
    'Confirma primero tu correo en la web VRC.': 'Confirm your email on the VRC website first.',
    'Correo o contraseña incorrectos. Usa tu cuenta de la web VRC.': 'Wrong email or password. Use your VRC website account.',
    'Falta desplegar la función vrc-login en Supabase.': 'The vrc-login function has not been deployed to Supabase.',
    'No se pudo iniciar sesión en el live timing.': 'Could not sign in to the live timing.',
    'No se pudo abrir la sesión del live timing.': 'Could not open the live timing session.',
    'Esta cuenta no tiene permiso para editar el live timing.': 'This account is not allowed to edit the live timing.',
    'Tu cuenta de la web VRC no tiene permiso para editar el live timing.': 'Your VRC website account is not allowed to edit the live timing.',
    'La sesión de la web VRC no es válida.': 'The VRC website session is not valid.',
    'Falta ejecutar supabase-setup.sql (no existe rally_can_edit).': 'supabase-setup.sql has not been run (rally_can_edit does not exist).',
    'error desconocido': 'unknown error',

    // Panel de dirección
    'Panel de dirección': 'Director panel',
    'Gestión de rallies y cronometraje': 'Rally and timing management',
    'Añadir rally': 'Add rally',
    'Guardar cambios': 'Save changes',
    'Cambios guardados': 'Changes saved',
    'Cambios sin guardar': 'Unsaved changes',
    'No se pudieron guardar los cambios.': 'The changes could not be saved.',
    'Rally seleccionado': 'Selected rally',
    'Rally': 'Rally',
    'Inscritos': 'Entries',
    'Penalizaciones': 'Penalties',
    'Tiempos': 'Times',
    'Datos del rally': 'Rally details',
    'Edita el título, la placa, las fechas y la información que aparece en la portada.': 'Edit the title, plate, dates and the information shown on the home page.',
    'Añadir tramo': 'Add stage',
    'Inscritos y abandonos': 'Entries and retirements',
    'Piloto': 'Driver',
    'Copiloto': 'Co-driver',
    'Marca': 'Make',
    'Coche': 'Car',
    'Registrar abandono': 'Record retirement',
    'Abandonos registrados': 'Recorded retirements',
    'Elige el piloto, el tramo y el motivo. Se guarda y se publica al momento; el piloto sale de la clasificación y aparece como AB.':
      'Choose the driver, the stage and the reason. It is saved and published immediately; the driver leaves the standings and is shown as AB.',
    'Selecciona piloto...': 'Select driver...',
    'Sin indicar': 'Not specified',
    'Ej.: avería, accidente…': 'E.g.: breakdown, accident…',
    'Desconexión': 'Disconnection',
    'Salida de pista': 'Off track',
    'No tomó la salida': 'Did not start',
    'Retirada voluntaria': 'Voluntary retirement',
    'Motivo abandono': 'Retirement reason',
    'Tramo abandono': 'Retirement stage',
    'Abandono': 'Retired',
    'Acción': 'Action',
    'Acciones': 'Actions',
    'Eliminar': 'Delete',
    'Borrar': 'Delete',
    'Quitar': 'Remove',
    'Añadir': 'Add',
    'Guardar': 'Save',
    'Editar': 'Edit',
    'Nuevo tramo': 'New stage',
    'Nuevo equipo': 'New team',
    'Nuevo piloto': 'New driver',
    'Nuevo copiloto': 'New co-driver',
    'Nuevo rally': 'New rally',
    'Título': 'Title',
    'Subtítulo': 'Subtitle',
    'Nombre': 'Name',
    'Tipo': 'Type',
    'Placa': 'Plate',
    'Fecha': 'Date',
    'Fechas': 'Dates',
    'Días': 'Days',
    'Mes': 'Month',
    'Año': 'Year',
    'Color': 'Colour',
    'Tono': 'Tone',
    'Motivo': 'Reason',
    'Sanción': 'Penalty',
    'Sanciones': 'Penalties',
    'Penalización': 'Penalty',
    'Día': 'Day',
    'Etapa': 'Leg',
    'Número': 'Number',
    'Importar Excel': 'Import Excel',
    'Cargar Excel': 'Load Excel',
    'Cargar inscritos desde Excel': 'Load entries from Excel',
    'Importar inscritos': 'Import entries',
    'Leyendo archivo…': 'Reading file…',
    'Carga cancelada.': 'Load cancelled.',
    'No se pudo iniciar el lector de Excel.': 'Could not start the Excel reader.',
    'No se pudo cargar el lector de Excel. Comprueba la conexión a Internet e inténtalo de nuevo.': 'Could not load the Excel reader. Check your Internet connection and try again.',
    'No se pudo cargar el lector de Excel. Comprueba la conexión a Internet.': 'Could not load the Excel reader. Check your Internet connection.',
    'No encontré inscritos en las hojas oficiales. Revisa que el Excel tenga columnas de número, piloto y vehículo.': 'No entries were found in the official sheets. Check that the Excel file has number, driver and vehicle columns.',
    'No se encontraron inscritos en las hojas oficiales del archivo.': 'No entries were found in the official sheets of the file.',

    // Vista de rally: itinerario, equipos, resultados
    'Tramo seleccionado': 'Selected stage',
    'Estado del rally': 'Rally status',
    'Líder provisional': 'Provisional leader',
    'Tramos, horarios y estado de la prueba': 'Stages, schedule and event status',
    'Todas las etapas': 'All legs',
    'Lunes': 'Monday',
    'Martes': 'Tuesday',
    'Miércoles': 'Wednesday',
    'Jueves': 'Thursday',
    'Viernes': 'Friday',
    'Sábado': 'Saturday',
    'Domingo': 'Sunday',
    'Tramo': 'Stage',
    'Tramos': 'Stages',
    'Nombre del tramo': 'Stage name',
    'Distancia': 'Distance',
    'Comienzo': 'Start',
    'Estado': 'Status',
    'Abandonos': 'Retirements',
    'Participantes del rally': 'Rally entrants',
    'Todas las categorías': 'All categories',
    'Horarios de salida y estado de cada tramo según el itinerario': 'Start times and status of each stage according to the itinerary',
    'Hora': 'Time',
    'Control': 'Control',
    'Completado': 'Completed',
    'Cancelado': 'Cancelled',
    'En proceso': 'In progress',
    'Pendiente': 'Pending',
    'Finalizado': 'Finished',
    'En carrera': 'Racing',
    'Retirado': 'Retired',
    'Avería': 'Mechanical failure',
    'Accidente': 'Accident',
    'Salida': 'Start',
    'Llegada': 'Finish',
    'Resultados por tramo': 'Results by stage',
    'Selecciona una especial para consultar sus tiempos': 'Select a stage to see its times',
    'Tiempo del tramo': 'Stage time',
    'Pos.': 'Pos.',
    'Equipo': 'Team',
    'Vehículo': 'Vehicle',
    'Cat.': 'Cat.',
    'Tiempo': 'Time',
    'Dif.': 'Gap',
    'General': 'Overall',
    'Clasificación acumulada': 'Overall standings',
    'Dif. al líder': 'Gap to leader',
    'Clasificación final': 'Final standings',
    'Clasificación acumulada de la prueba': 'Overall standings of the event',
    'Tiempos de la especial seleccionada': 'Times of the selected stage',
    'LÍDER': 'LEADER',
    'Líder': 'Leader',
    'N.º': 'No.',
    'Competidor': 'Competitor',
    'Categoría': 'Category',
    'Final': 'Final',
    'Sin datos': 'No data',
    'Sin tiempos': 'No times',
    'Sin inscritos': 'No entries',
    'Rally virtual': 'Virtual rally',
    'Rally Virtual': 'Virtual Rally',

    // Control Card (controles horarios)
    'Volver al rally': 'Back to the rally',
    'Seleccionar rally': 'Select rally',
    'Seleccionar piloto participante': 'Select entrant',
    'Seleccionar equipo: piloto y copiloto': 'Select crew: driver and co-driver',
    'EDITOR': 'EDITOR',
    'MODO EDITOR': 'EDITOR MODE',
    'Pruebas, participantes y controles horarios': 'Events, entrants and time controls',
    'Pruebas': 'Events',
    'Controles y horarios': 'Controls and times',
    'Carnet oficial de control horario': 'Official time card',
    'Piloto / copiloto': 'Driver / co-driver',
    'Coche / categoría': 'Car / category',
    'Tramos completados': 'Stages completed',
    'Horarios': 'Times',
    'Visibles': 'Visible',
    'Hora oficial · Europa/Madrid': 'Official time · Europe/Madrid',
    'Lugar': 'Location',
    'Hora control': 'Control time',
    'Hora salida': 'Start time',
    'Hora real': 'Actual time',
    'Hora ideal': 'Target time',
    'Hora de llegada': 'Arrival time',
    'Firma': 'Signature',
    'Firmado': 'Signed',
    'La ficha muestra los horarios del rally seleccionado.': 'The card shows the times of the selected rally.',
    'FICHA CONTROL CARD': 'CONTROL CARD SHEET',
    'Firma comisario': 'Marshal signature',
    'Firma piloto': 'Driver signature',
    'MARCAR FIRMA': 'SIGN',
    'Marcar firma': 'Sign',
    'No se pudo guardar el registro.': 'The record could not be saved.',
    'No se pudo guardar': 'Could not save',
    'No se pudo sincronizar con la página principal.': 'Could not sync with the main page.',
    'No se pudo añadir el control. Revisa los datos e inténtalo otra vez.': 'The control could not be added. Check the data and try again.',
    'Sesión de control activa. Las horas reales y firmas se guardan en la nube.': 'Control session active. Actual times and signatures are saved to the cloud.',
    'La hora ideal se toma del itinerario. Inicia sesión para registrar la hora real y las firmas.': 'The target time comes from the itinerary. Sign in to record the actual time and signatures.',
    'Administra las pruebas disponibles en esta ficha de controles horarios.': 'Manage the events available on this time card.',
    'Nombre de la prueba': 'Event name',
    'Código del control': 'Control code',
    'Distancia del control': 'Control distance',
    'Horarios vinculados a piloto y copiloto': 'Times linked to driver and co-driver',
    'Los inscritos pertenecen solo a la prueba seleccionada. Los controles se asignan al equipo completo: piloto y copiloto.':
      'Entries belong only to the selected event. Controls are assigned to the whole crew: driver and co-driver.',
    'Asignar control a piloto / copiloto': 'Assign control to driver / co-driver',
    'Añadir control': 'Add control',
    'Hora de salida': 'Start time',
    'Hora del control': 'Control time',
    'Equipo (piloto y copiloto)': 'Crew (driver and co-driver)',
    'Prueba': 'Event',
    'Ronda': 'Round',
    'Edita la información de la prueba y añade nuevas pruebas para administrar sus propios inscritos y controles.':
      'Edit the event details and add new events to manage their own entries and controls.',
    'Guardar prueba': 'Save event',
    'Añadir prueba': 'Add event',
    'Modo Editor activo. Las pruebas, inscritos y horarios se guardan en la nube.': 'Editor mode on. Events, entries and times are saved to the cloud.',
    'Añadir inscrito': 'Add entry',
    'Cargar archivo de inscritos': 'Load entry list file',
    'Elige el piloto y copiloto al crear un control, o asígnalo desde la tabla. Los controles asignados solo aparecerán en la ficha del equipo seleccionado.':
      'Choose the driver and co-driver when creating a control, or assign it from the table. Assigned controls only appear on the selected crew\'s card.',
    'Los inscritos pertenecen solo a la prueba seleccionada. El piloto elegido arriba determina qué ficha se muestra.':
      'Entries belong only to the selected event. The driver chosen above determines which card is shown.',
    'Selecciona arriba el equipo (piloto y copiloto) y configura sus horas de control, salida y llegada. Los cambios aparecen en la ficha central de ese equipo.':
      'Select the crew above (driver and co-driver) and set its control, start and arrival times. Changes appear on that crew\'s main card.',
    'Código de control': 'Control code',
    'Lugar / descripción': 'Location / description',
    'Hora de control': 'Control time',
    'Control / lugar': 'Control / location',
    'Todo el rally': 'Whole rally',
    'Todos': 'All',
    'Todas': 'All',

    // Panel de dirección: formularios
    'Nombre del rally': 'Rally name',
    'Fecha de ordenación': 'Sort date',
    'Mes en la placa': 'Month on plate',
    'Días disputados': 'Days of competition',
    'Número de inscritos': 'Number of entries',
    'Selecciona estado...': 'Select status...',
    'Selecciona estado…': 'Select status…',
    'Vista previa de la placa': 'Plate preview',
    'Imagen de la placa': 'Plate image',
    'URL de la placa': 'Plate URL',
    'Itinerario y estado de los tramos': 'Itinerary and stage status',
    'Actualiza el número, nombre, distancia, hora de salida y estado. Los cambios se reflejan también en la página pública.':
      'Update the number, name, distance, start time and status. Changes also appear on the public page.',
    'Añade pilotos/copilotos. Marca el abandono y escribe el motivo; las sanciones se gestionan desde la pestaña Penalizaciones.':
      'Add drivers/co-drivers. Mark retirements and write the reason; penalties are managed from the Penalties tab.',
    'Excel .xlsx/.xls o CSV. Detecta las hojas oficiales y omite las prelistas.': 'Excel .xlsx/.xls or CSV. Official sheets are detected and preliminary lists are skipped.',
    'Imponer penalización': 'Apply penalty',
    'Imponer y añadir penalización': 'Apply and add penalty',
    'Selecciona el participante y el tramo, escribe el motivo y la cantidad. Al imponerla aparecerá automáticamente en la pestaña Penalizaciones del rally.':
      'Select the entrant and the stage, write the reason and the amount. Once applied it will automatically appear in the rally\'s Penalties tab.',
    'Motivo de sanción': 'Penalty reason',
    'Participante': 'Entrant',
    'Participantes': 'Entrants',
    'Cantidad': 'Amount',
    'Segundos': 'Seconds',
    'Ej.: 10': 'E.g.: 10',
    'Ej.: salida anticipada, control horario…': 'E.g.: early start, time control…',
    'Tiempos por tramo': 'Times by stage',
    'Selecciona un tramo e introduce o corrige el tiempo de cada participante. Usa mm:ss.mmm; “—” deja el participante sin tiempo en ese tramo.':
      'Select a stage and enter or correct each entrant\'s time. Use mm:ss.mmm; “—” leaves the entrant without a time on that stage.',
    'salida anticipada': 'early start',
    'control horario': 'time control',

    // Listas vacías
    'Añade controles desde el Modo Editor.': 'Add controls from Editor mode.',
    'Añade inscritos primero': 'Add entries first',
    'No hay abandonos registrados.': 'No retirements recorded.',
    'No hay controles añadidos.': 'No controls added.',
    'No hay controles horarios configurados.': 'No time controls set up.',
    'No hay inscritos.': 'No entries.',
    'No hay penalizaciones registradas.': 'No penalties recorded.',
    'No hay tramos configurados para este rally.': 'No stages set up for this rally.',
    'No hay tramos en esta etapa.': 'No stages in this leg.',
    'Sin pruebas': 'No events',

    'URL Placa': 'Plate URL',
    'Unidad': 'Unit',
    'Minutos': 'Minutes',
    'Penalizaciones registradas': 'Recorded penalties',
    'Excel .xlsx/.xls o CSV · hojas oficiales': 'Excel .xlsx/.xls or CSV · official sheets',
    'Asignado a': 'Assigned to',
    'Sin asignar': 'Unassigned',
    'lunes': 'Monday',
    'martes': 'Tuesday',
    'miercoles': 'Wednesday',
    'jueves': 'Thursday',
    'viernes': 'Friday',
    'sabado': 'Saturday',
    'domingo': 'Sunday',

    // Botón de idioma (su etiqueta se deja en el idioma al que cambia)
    'Cambiar a español': 'Cambiar a español',

    // Carnet: acceso de pilotos, carnet general y carga de controles horarios
    'Este es el itinerario general.': 'This is the general itinerary.',
    'Pulsa «Iniciar sesión» arriba a la derecha con tu cuenta de la web VRC para ver tu carnet de control.': 'Press «Sign in» at the top right with your VRC website account to see your time card.',
    'Inicia sesión para ver tu equipo': 'Sign in to see your crew',
    'Itinerario general del rally. Inicia sesión con tu cuenta VRC para ver tus horas de control, de salida y tus firmas.': 'General rally itinerary. Sign in with your VRC account to see your control times, start times and signatures.',
    'Todavía no hay itinerario para este rally.': 'There is no itinerary for this rally yet.',
    'Los pilotos verán directamente su carnet; la organización podrá además registrar horas y firmas.': 'Drivers will see their own time card; organisers can also record times and signatures.',
    'Hola': 'Hi',
    'Este es tu carnet de control': 'This is your time card',
    'Elige tu equipo; lo recordaremos en este dispositivo.': 'Choose your crew; we will remember it on this device.',
    'Es mi equipo': 'This is my crew',
    'No es mi equipo': 'Not my crew',
    'Comprobando…': 'Checking…',
    'No se pudo iniciar sesión. Inténtalo de nuevo.': 'Could not sign in. Please try again.',
    'No se pudo leer tu perfil de la web VRC.': 'Could not read your VRC website profile.',
    'Campeonato / modalidad': 'Championship / format',
    'Cargar controles horarios': 'Load time controls',
    'Excel con columna PILOTO y columnas CH · se asigna a cada piloto inscrito': 'Excel with a DRIVER column and CH columns · assigned to each registered driver',
    'Reagrupamiento / asistencia': 'Regroup / service',
    'Control horario': 'Time control',
    'Selecciona una prueba.': 'Select an event.',
    'Carga primero los inscritos de la prueba: los controles se asignan buscando a cada piloto en la lista de inscritos.': 'Load the event entry list first: controls are assigned by finding each driver in the entry list.',
    'No se encontró ninguna hoja con columna PILOTO y columnas CH.': 'No sheet with a DRIVER column and CH columns was found.',
    'No se pudo leer el archivo.': 'The file could not be read.',
    'Controles horarios reasignados a la nueva lista': 'Time controls reassigned to the new list',
    'Ese código ya existe para este equipo.': 'That code already exists for this crew.',
    'El código no puede estar vacío.': 'The code cannot be empty.',
    'Control horario añadido y asignado al equipo': 'Time control added and assigned to the crew',
    'Control y salida asignados al equipo': 'Control and start time assigned to the crew',
    'Control asignado al participante': 'Control assigned to the entrant',
    'Completa el código y el lugar del control.': 'Fill in the control code and location.',
    'Completa el control y selecciona un equipo.': 'Fill in the control and select a crew.',
    'Selecciona un equipo inscrito antes de añadir el control.': 'Select a registered crew before adding the control.',
    'Ese código de control ya está asignado a este equipo.': 'That control code is already assigned to this crew.',
    'Ese control ya existe para el equipo seleccionado.': 'That control already exists for the selected crew.',
    'La hora ideal se toma del itinerario. La hora real y la firma aparecerán cuando estén registradas.': 'The target time comes from the itinerary. The actual time and signature will appear once recorded.',
    'Configura el control y la hora de salida de cada participante. Los cambios se reflejan en la ficha central.': 'Set the control and start time for each entrant. Changes appear on the main card.',
    'Todavía no hay tiempos para este tramo.': 'There are no times for this stage yet.',
    'Automática': 'Automatic',
    'No mostrar hora local': 'Hide local time',
    'Zona horaria local': 'Local time zone',
    'Tu hora local es la misma que la oficial': 'Your local time is the same as the official time',
    'Servidor': 'Server',
    'Tierra': 'Gravel',
    'Asfalto': 'Tarmac'
  };

  // Frases que llevan datos dentro (números, tramos, nombres)
  var MONTHS = { ENE: 'JAN', FEB: 'FEB', MAR: 'MAR', ABR: 'APR', MAY: 'MAY', JUN: 'JUN', JUL: 'JUL', AGO: 'AUG', SEP: 'SEP', SEPT: 'SEP', OCT: 'OCT', NOV: 'NOV', DIC: 'DEC' };
  var RULES = [
    [/^(Tierra|Asfalto): (.+)$/, function (m) { return (m[1] === 'Tierra' ? 'Gravel' : 'Tarmac') + ': ' + m[2]; }],
    [/^(?:(Tierra|Asfalto) · )?Servidor (.+)$/, function (m) { return (m[1] ? (m[1] === 'Tierra' ? 'Gravel' : 'Tarmac') + ' · ' : '') + 'Server ' + m[2]; }],
    [/^(\d{2}:\d{2})(?: \(([+−-])(\d+) día\))? tu hora$/, function (m) { return m[1] + (m[2] ? ' (' + m[2] + m[3] + (m[3] === '1' ? ' day' : ' days') + ')' : '') + ' your time'; }],
    [/^Tu hora local: (.+)$/, function (m) { return 'Your local time: ' + m[1]; }],
    [/^Automática \((.+)\)$/, function (m) { return 'Automatic (' + m[1] + ')'; }],
    [/^(\d+) sanci(?:ón|ones) impuestas? por dirección de carrera$/, function (m) { return m[1] + (m[1] === '1' ? ' penalty' : ' penalties') + ' imposed by race control'; }],
    [/^(\d{1,2}(?:, \d{1,2})*) y (\d{1,2})$/, function (m) { return m[1] + ' and ' + m[2]; }],
    [/^(.*?)(\d{1,2}(?:, \d{1,2})*) y (\d{1,2})( .*)?$/, function (m) { var head = m[1].replace(/ · $/, ''), t = head ? (translateCore(head) || head) + ' · ' : ''; return t + m[2] + ' and ' + m[3] + (m[4] ? m[4].replace(/\b(ENE|FEB|MAR|ABR|MAY|JUN|JUL|AGO|SEPT?|OCT|NOV|DIC)\b/g, function (mo) { return MONTHS[mo]; }) : ''); }],
    [/^No encontramos tu nombre en los inscritos de «(.+)»\. Elige tu equipo; lo recordaremos en este dispositivo\.$/, function (m) { return 'We could not find your name in the «' + m[1] + '» entry list. Choose your crew; we will remember it on this device.'; }],
    [/^Aún no hay inscritos en «(.+)»\. Tu carnet aparecerá cuando la organización cargue la lista\.$/, function (m) { return 'There are no entries in «' + m[1] + '» yet. Your time card will appear once the organisers load the list.'; }],
    [/^(.+) no tiene controles\. Cárgalos desde Excel o añádelos arriba\.$/, function (m) { return m[1] + ' has no controls. Load them from Excel or add them above.'; }],
    [/^(\d+) controles horarios cargados$/, function (m) { return m[1] + ' time controls loaded'; }],
    [/^(.+): (\d+) equipos · (\d+) controles nuevos, (\d+) actualizados\.(?: Sin coincidencia: (.+)\.)?$/, function (m) { return m[1] + ': ' + m[2] + ' crews · ' + m[3] + ' new controls, ' + m[4] + ' updated.' + (m[5] ? ' No match: ' + m[5] + '.' : ''); }],
    [/^Ningún piloto del archivo coincide con los inscritos de «(.+)»\. Revisa que la prueba seleccionada sea la correcta\.$/, function (m) { return 'No driver in the file matches the «' + m[1] + '» entry list. Check that the right event is selected.'; }],
    [/^Se asignarán (\d+) controles horarios a (\d+) equipos de «(.+?)»\.(?: No se encontraron en los inscritos \((\d+)\): (.+?))? Si un equipo ya tiene un control con el mismo código se actualizarán sus horas, conservando hora real y firma\. ¿Continuar\?$/,
      function (m) { return m[1] + ' time controls will be assigned to ' + m[2] + ' crews of «' + m[3] + '».' + (m[4] ? ' Not found in the entry list (' + m[4] + '): ' + m[5] : '') + ' If a crew already has a control with the same code, its times will be updated, keeping the actual time and signature. Continue?'; }],
    [/^Salida (TC ?\d+|SHD|TC ?[A-Z0-9]+)$/i, function (m) { return m[1] + ' start'; }],
    [/^Salida de tramo · (.*)$/, function (m) { return 'Stage start · ' + m[1]; }],
    [/^(\d+) participantes · piloto, copiloto, coche y categoría$/, function (m) { return m[1] + ' entrants · driver, co-driver, car and category'; }],
    [/^(\d+) participantes que abandonaron la prueba$/, function (m) { return m[1] + ' entrants who retired from the event'; }],
    [/^(\d+) (participantes|inscritos)$/, function (m) { return m[1] + ' entrants'; }],
    [/^Resultados · (.+)$/, function (m) { return 'Results · ' + m[1]; }],
    [/^Abandono · (.+)$/, function (m) { return 'Retired · ' + m[1]; }],
    [/^Penalización \+?(\d+) ?s$/, function (m) { return 'Penalty +' + m[1] + ' s'; }],
    [/^salida anticipada (.+)$/i, function (m) { return 'early start ' + m[1]; }],
    [/^control horario (.+)$/i, function (m) { return 'time control ' + m[1]; }],
    [/^(\d+) s · salida anticipada (.+)$/, function (m) { return m[1] + ' s · early start ' + m[2]; }],
    [/^(\d+) s · control horario (.+)$/, function (m) { return m[1] + ' s · time control ' + m[2]; }],
    [/^(\d+) s · (.+)$/, function (m) { return m[1] + ' s · ' + translateCore(m[2]); }],
    [/^Error al guardar · (.+)$/, function (m) { return 'Save error · ' + translateCore(m[1]); }],
    [/^El reloj de Supabase va desfasado \((.*)\)\. (.*)$/, function (m) { return 'The Supabase clock is out of sync (' + m[1] + '). ' + m[2]; }],
    [/^No se pudo comprobar el permiso: (.*)$/, function (m) { return 'Could not check the permission: ' + m[1]; }],
    [/^No se pudo preparar la cuenta: (.*)$/, function (m) { return 'Could not prepare the account: ' + m[1]; }],
    [/^No se pudo dar el permiso: (.*)$/, function (m) { return 'Could not grant the permission: ' + m[1]; }],
    [/^Se cargarán (\d+) participantes de «(.*)» en (.*)\. La lista actual se reemplazará; se conservarán los tiempos y sanciones de los participantes que coincidan por número y piloto\. ¿Continuar\?$/,
      function (m) { return m[1] + ' entrants will be loaded from «' + m[2] + '» into ' + m[3] + '. The current list will be replaced; times and penalties of entrants matching by number and driver will be kept. Continue?'; }],
    [/^Se cargarán (\d+) inscritos en «(.*)»\. La lista existente se sustituirá; se conservarán los horarios de los participantes que coincidan por número y piloto\. ¿Continuar\?$/,
      function (m) { return m[1] + ' entries will be loaded into «' + m[2] + '». The existing list will be replaced; times of entrants matching by number and driver will be kept. Continue?'; }],
    [/^Selecciona arriba el equipo \(piloto y copiloto\) y configura sus horas de control, salida y llegada\.(.*)$/,
      function (m) { return 'Select the crew above (driver and co-driver) and set its control, start and arrival times.' + (m[1] ? ' ' + translateCore(m[1].trim()) : ''); }],
    [/^Los cambios se guardan (.*)$/, function (m) { return 'Changes are saved ' + (m[1] === 'automáticamente.' ? 'automatically.' : m[1]); }],
    [/^Rally virtual · Ronda (\d+)(.*)$/, function (m) { return 'Virtual rally · Round ' + m[1] + m[2]; }],
    [/^Idioma: (.*)$/, function (m) { return 'Language: ' + translateCore(m[1]); }]
  ];

  // ---------- motor ----------
  var lower = {};
  Object.keys(DICT).forEach(function (k) { lower[norm(k).toLowerCase()] = DICT[k]; });
  var reverse = {};   // para el título y textos que la página vuelve a poner traducidos

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function applyCase(src, out) {
    var letters = src.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
    if (letters && letters === letters.toUpperCase() && letters.length > 1) return out.toUpperCase();
    return out;
  }
  function monthSwap(s) {
    return s.replace(/(\b\d{1,2}(?:[–-]\d{1,2})? )(ENE|FEB|MAR|ABR|MAY|JUN|JUL|AGO|SEPT?|OCT|NOV|DIC)\b/g, function (_, d, mo) { return d + MONTHS[mo]; });
  }

  function translateCore(text) {
    var key = norm(text);
    if (!key) return text;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    var lk = key.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(lower, lk)) return applyCase(key, lower[lk]);
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) return RULES[i][1](m);
    }
    // Mes suelto en las placas de fecha (OCT, SEPT, ABR…)
    if (MONTHS[key]) return MONTHS[key];
    var swapped = monthSwap(key);
    return swapped !== key ? swapped : null;
  }

  // Separa iconos y símbolos de los extremos ("＋ Añadir rally", "← Volver al rally", "☾ Oscuro")
  var EDGE = /^([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9¿¡«(]*)([\s\S]*?)([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9.…)?!»]*)$/;
  function translate(text) {
    if (text == null) return text;
    var s = String(text);
    if (!/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(s)) return s;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    var body = s.slice(lead.length, s.length - trail.length);
    var direct = translateCore(body);
    if (direct != null) return lead + direct + trail;
    var p = body.match(EDGE);
    if (p && (p[1] || p[3])) {
      var core = translateCore(p[2]);
      if (core != null) return lead + p[1] + core + p[3] + trail;
    }
    return s;
  }

  // ---------- aplicar a la página ----------
  var lang = 'es';
  var originals = new WeakMap();   // nodo de texto → texto original en español
  var shown = new WeakMap();       // nodo de texto → lo que pusimos nosotros
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var attrOriginals = new WeakMap();
  var SKIP = 'script,style,textarea,code,pre,[contenteditable="true"],[data-no-translate]';
  var busy = false;

  // force = true al cambiar de idioma: vuelve a calcular también lo que ya habíamos puesto
  function handleText(node, force) {
    var parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    var current = node.nodeValue;
    var mine = shown.has(node) && shown.get(node) === current;    // lo puso este script
    if (mine && !force) return;
    var original = mine ? originals.get(node) : current;           // si no, es texto nuevo de la página
    originals.set(node, original);
    var out = lang === 'en' ? translate(original) : original;
    if (out !== current) {
      // En los <option> sin value, el texto es el valor: se fija antes de traducir
      if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) parent.setAttribute('value', original.trim());
      node.nodeValue = out;
    }
    shown.set(node, out);
  }
  function handleAttrs(el, force) {
    if (!el.getAttribute || el.closest(SKIP)) return;
    var store = attrOriginals.get(el) || {};
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var v = el.getAttribute(a);
      var mine = store['__shown_' + a] !== undefined && store['__shown_' + a] === v;
      if (mine && !force) return;
      var original = mine ? store[a] : v;
      store[a] = original;
      var out = lang === 'en' ? translate(original) : original;
      if (out !== v) el.setAttribute(a, out);
      store['__shown_' + a] = out;
    });
    attrOriginals.set(el, store);
  }
  function walk(root, force) {
    if (!root) return;
    if (root.nodeType === 3) { handleText(root, force); return; }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) handleAttrs(root, force);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) handleText(n, force);
      else handleAttrs(n, force);
    }
  }

  // Título de la pestaña
  var titleOriginal = document.title;
  var titleShown = null;
  function applyTitle() {
    if (document.title !== titleShown) titleOriginal = document.title;
    titleShown = lang === 'en' ? monthSwap(translate(titleOriginal)) : titleOriginal;
    if (document.title !== titleShown) document.title = titleShown;
  }

  var observer = new MutationObserver(function (list) {
    if (busy) return;
    busy = true;
    try {
      list.forEach(function (m) {
        if (m.type === 'characterData') handleText(m.target);
        else if (m.type === 'attributes') handleAttrs(m.target);
        else m.addedNodes.forEach(function (n) { walk(n, false); });
      });
      applyTitle();
    } finally {
      busy = false;
    }
  });

  function start() {
    walk(document.body, false);
    applyTitle();
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    var titleEl = document.querySelector('title');
    if (titleEl) observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
  }

  function set(newLang) {
    newLang = newLang === 'en' ? 'en' : 'es';
    try { localStorage.setItem(STORE_KEY, newLang); } catch (_) { /* sin almacenamiento */ }
    if (newLang === lang) { syncUi(); return; }
    lang = newLang;
    document.documentElement.lang = lang;
    busy = true;
    try {
      walk(document.body, true);
      applyTitle();
    } finally {
      busy = false;
    }
    syncUi();
    try { document.dispatchEvent(new CustomEvent('rally:lang', { detail: lang })); } catch (_) { /* nada */ }
  }

  // Mensajes emergentes del navegador (avisos y confirmaciones)
  ['alert', 'confirm', 'prompt'].forEach(function (fn) {
    var orig = window[fn];
    if (typeof orig !== 'function') return;
    window[fn] = function (msg) {
      var args = Array.prototype.slice.call(arguments);
      if (lang === 'en' && typeof msg === 'string') args[0] = translate(msg);
      return orig.apply(window, args);
    };
  });

  // ---------- selector de idioma ----------
  function syncUi() {
    document.querySelectorAll('.language-choice').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    document.querySelectorAll('.lang-switch').forEach(function (b) {
      b.textContent = lang === 'en' ? 'ES' : 'EN';
      b.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
      b.title = lang === 'en' ? 'Español' : 'English';
    });
  }
  function setupUi() {
    // Opciones del menú lateral (página principal)
    document.querySelectorAll('.language-choice').forEach(function (b) {
      b.addEventListener('click', function () { set(b.dataset.lang); });
    });
    // Botón rápido EN / ES junto al de tema (las dos páginas)
    var theme = document.getElementById('themeSwitch');
    if (theme && !document.querySelector('.lang-switch')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = theme.className + ' lang-switch';
      btn.setAttribute('data-no-translate', '');
      btn.addEventListener('click', function () { set(lang === 'en' ? 'es' : 'en'); });
      theme.insertAdjacentElement('beforebegin', btn);
    }
    syncUi();
  }

  function initialLang() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) { /* nada */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return /^(es|ca|gl|eu|ast)\b/i.test(nav) ? 'es' : 'en';
  }

  window.RallyI18n = {
    get lang() { return lang; },
    set: set,
    t: function (s) { return lang === 'en' ? translate(s) : s; }
  };

  function boot() {
    setupUi();
    start();
    set(initialLang());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();

  // Otras pestañas abiertas: si cambias el idioma en una, cambia en todas
  window.addEventListener('storage', function (e) {
    if (e.key === STORE_KEY && (e.newValue === 'en' || e.newValue === 'es')) set(e.newValue);
  });
})();
