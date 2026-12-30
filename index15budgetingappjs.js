// BUILD MARKER: 2026-09-13 07:20 UTC (privacy policy link forced re-push)
// 1. Initialize Supabase Client
const SUPABASE_URL = 'https://icjhcoxjxpwohbnuejnr.supabase.co'; 
const SUPABASE_ANON_KEY = 'sb_publishable_aXiCqpts_u0Apyf7hbyHEg_ZYcwmoiy';

// Guards the one line in this whole file that runs before ANY of the
// app's own error handling exists yet (bootAppWithSession's try/catch,
// the boot-error-banner, all of it - none of that code has even been
// reached at this point in the file). If the Supabase SDK script itself
// failed to load from the CDN (slow connection, blocked by a firewall/
// ad-blocker, briefly offline, etc.), `supabase` is undefined here and
// the very next line would throw immediately - which used to silently
// kill the entire rest of the script, including everything that hides
// the loading overlay, leaving the page stuck on "Loading your data..."
// forever with zero explanation. This is exactly what a slow/blocked
// CDN load looks like, and it's a real, ordinary thing that happens on
// real networks - not a code bug, but the app should still say so
// clearly instead of hanging silently.
if (typeof supabase === 'undefined') {
    const overlay = document.getElementById('initial-load-overlay');
    if (overlay) {
        overlay.innerHTML = `
            <div style="max-width:320px; text-align:center; padding:20px; color:#f87171;">
                ⚠️ A required script didn't load (usually a slow or blocked connection).
                <br><br>
                <button onclick="location.reload()" style="padding:8px 20px; cursor:pointer; background:#2563eb; color:#fff; border:none; border-radius:6px; font-weight:600;">Refresh to try again</button>
            </div>`;
    }
    throw new Error('Supabase SDK failed to load from the CDN - required script missing.');
}

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- TRANSLATIONS (EN / ES) ---
// This is a first pass covering the app's main, highest-traffic
// surfaces: the header, both navs, every major section title, the
// unified Add Activity form (card + modal + Kanban's quick-add), the
// Chronometer, Backlog, Goals, Notes chrome, and the walkthrough tour.
// It intentionally does NOT yet cover every deeper modal (category
// manager, trash, session history, import/export details) - those
// still show English on this first pass. Adding a string anywhere else
// in the app is just adding one more key here, then either a
// data-i18n[-title/-placeholder] attribute in the HTML or a t('key')
// call in the JS wherever that text gets set.
const LANG_STRINGS = {
    en: {
        'header.home': 'Home',
        'header.save': 'Save',
        'header.saveTitle': 'Save now (Ctrl+S)',
        'header.account': 'Account',
        'header.theme': 'Theme',
        'header.themeTitle': 'Toggle theme',
        'header.help': 'Help',
        'header.update': 'Update app',
        'header.helpTitle': 'Show me around',
        'nav.timer': 'Timer',
        'nav.plan': 'Plan',
        'nav.log': 'Log',
        'nav.habits': 'Habits',
        'nav.stats': 'Stats',
        'nav.board': 'Kanban',
        'nav.notes': 'Notes',
        'section.chronometer': 'Chronometer',
        'section.today': 'Today',
        'section.planner': 'Visual Weekly Time-Block Planner',
        'section.backlog': 'Backlog',
        'section.filters': 'Filters & Categories',
        'section.dayActivities': 'Day Activities',
        'section.summary': 'Summary',
        'mw.title': 'My week', 'mw.sub': 'Your score, rank and badges, ready to share',
        'section.analytics': 'Category Analytics',
        'section.goals': 'Goal Tracking',
        'section.kanban': 'Kanban Board',
        'kanban.doing': 'Doing',
        'kanban.allProjects': 'All',
        'kanban.newProjectPlaceholder': 'New project name...',
        'kanban.noProject': 'No project',
        'kanban.projectLabel': 'Project',
        'kanban.manageProjects': 'Projects',
        'kanban.noProjectsYet': 'No projects yet - use the + button to create one.',
        'kanban.renameProject': 'Rename',
        'kanban.deleteProject': 'Delete',
        'kanban.deleteProjectConfirm': 'Delete the project "{name}"? Items inside it will stay, just untagged from any project.',
        'notes.imageMenuCopy': 'Copy',
        'notes.imageMenuCut': 'Cut',
        'notes.imageMenuWhatsApp': 'Send to WhatsApp',
        'notes.imageMenuMoveUp': 'Move up',
        'notes.imageMenuMoveDown': 'Move down',
        'notes.imageMenuDelete': 'Delete',
        'kanban.done': 'Done',
        'kanban.emptyTodo': 'Nothing here yet.',
        'kanban.emptyOther': 'Drag a card here.',
        'common.clickToExpand': 'Click to expand / collapse',
        'activity.planned': '🌫️ Planned',
        'activity.completed': '🎯 Completed',
        'activity.note': '📝 Note',
        'activity.countOn': '⏱ Count hours: On',
        'activity.countOff': '⏱ Count hours: Off',
        'activity.hoursMode': 'Hours',
        'activity.exactTimes': 'Exact Times',
        'activity.startTime': 'Start Time',
        'activity.hoursLabel': 'Hours',
        'activity.endTime': 'End Time',
        'activity.categoryPlaceholder': 'Category',
        'activity.notesPlaceholder': 'Notes / topic (optional)',
        'activity.categoryFullPlaceholder': 'Category (e.g. coding)',
        'activity.dateLabel': 'Date',
        'activity.dateHint': '(optional — leave blank to send to Backlog)',
        'activity.addTitle': 'Add Activity',
        'activity.editTitle': 'Edit Activity',
        'activity.editBacklogTitle': 'Edit Backlog Item',
        'activity.addTimeBlockTitle': 'Add Activity - {date}',
        'timer.descPlaceholder': 'Description (optional)',
        'timer.start': '▶ Start',
        'timer.independent': 'Independent',
        'timer.linked': 'Linked',
        'timer.startBtn': 'Start',
        'timer.splitBtn': 'Split',
        'timer.stopBtn': 'Stop',
        'timer.resetBtn': 'Reset',
        'timer.splitNum': 'Split #',
        'timer.splitTime': 'Split Time',
        'timer.totalTime': 'Total Time',
        'backlog.add': '+ Add to Backlog',
        'goals.weeklyPlaceholder': 'Weekly target (hrs)',
        'goals.monthlyPlaceholder': 'Monthly target (hrs)',
        'goals.setGoal': 'Set Goal',
        'notes.newTitle': 'New note',
        'notes.new': '+ New',
        'notes.notebooksLabel': 'Notebooks',
        'notes.newNotebookPlaceholder': 'New notebook name...',
        'notes.trash': 'Trash',
        'notes.deleteNotebook': 'Delete this notebook',
        'header.unlinkDropbox': 'Unlink',
        'export.everythingShort': 'Export all',
        'export.importShort': 'Import',
        'header.downloadNotesTitle': 'Just the notes, not the calendar/backlog/goals data',
        'notes.downloadShort': 'Download all notes',
        'notes.downloadThisNote': 'Download this note',
        'notes.copyNote': 'Copy note',
        'notes.duplicateNote': 'Duplicate note',
        'notes.deleteNote': 'Delete note',
        'notes.shareWhatsApp': 'WhatsApp',
        'notes.shareEmail': 'Email',
        'notes.shareNoNoteOpen': 'Open a note first to share it.',
        'notes.sortAlphaShort': 'A-Z',
        'notes.sortCustomShort': 'Custom',
        'notes.showNotes': 'Show Notes',
        'notes.viewNotebooks': '📁 Notebooks',
        'notes.backToNotes': '📄 All Notes',
        'notes.emptyNoNotebooks': 'No notebooks yet - create one from the Notebooks list.',
        'notes.noteCountLabel': '{count} notes',
        'notes.hideNotes': 'Hide Notes',
        'notes.searchPlaceholder': 'Notes',
        'notes.searchNotesPlaceholder': 'Search notes…',
        'notes.newNotebookHint': 'New notebook',
        'notes.sortCustom': 'My order (drag to reorder)',
        'notes.sortAlpha': 'Alphabetical (A–Z)',
        'notes.untitled': 'Untitled note', 'notes.viewList': 'List', 'notes.viewCards': 'Cards',
        'notes.notebookPlaceholder': 'Notebook',
        'notes.writeHere': 'Write here...',
        'notes.emptyNoNotes': 'No notes yet. Click "+ New note" to start writing.',
        'notes.selectPrompt': 'Select a note, or create a new one',
        'notes.sortTitle': 'Sort notes',
        'notes.notesInLabel': 'Notes in {name}',
        'notes.emptySearch': 'No notes match your search.',
        'notes.emptyNotebook': 'No notes in this notebook yet.',
        'sync.saveFailed': '⚠️ Could not save - check your connection',
        'sync.voiceSavedCloud': 'Voice note saved - available on all your devices.',
        'sync.voiceSavedLocalOnly': '⚠️ Saved on this device only - {reason}',
        'sync.voiceSavedGuest': 'Voice note saved on this device.',
        'sync.photoSavedCloud': 'Photo added - available on all your devices.',
        'sync.photosSavedCloud': 'Photos added - available on all your devices.',
        'sync.photoSavedLocalOnly': '⚠️ Saved on this device only - {reason}',
        'sync.photoSavedGuest': 'Photo saved on this device.',
        'sync.photosSavedGuest': 'Photos saved on this device.',
        'log.filterPlaceholder': 'Filter by category...',
        'log.loggedToday': 'Logged Today: {hours} hrs',
        'stats.day': 'Day', 'stats.year': 'Year', 'stats.all': 'All', 'stats.hours': 'Hours', 'stats.times': 'Times', 'stats.searchPh': 'Search category or word (e.g. exam)',
        'stats.week': 'Week',
        'stats.month': 'Month',
        'stats.allTime': 'All Time',
        'stats.logged': 'logged',
        'stats.total': 'total',
        'stats.nothingLogged': 'Nothing logged {period} yet.',
        'stats.periodToday': 'today',
        'stats.periodWeek': 'this week',
        'stats.periodMonth': 'this month',
        'section.export': 'All Sessions & Export',
        'export.filterPlaceholder': '🔍 Filter category (e.g. coding)',
        'export.clickRowHint': 'Click any row to edit or delete that entry.',
        'export.colDate': 'Date',
        'export.colCategory': 'Category',
        'export.colDescription': 'Description',
        'export.colPlane': 'Plane',
        'export.colHrs': 'Hrs',
        'export.totalHours': 'Total Hours:',
        'notes.sectionTitle': 'Notes',
        'notes.allNotesOption': 'All Notes',
        'plane.viewPlane': 'View Plane:',
        'plane.all': '🌐 All',
        'categories.manageTrigger': 'Categories',
        'categories.addPlaceholder': 'Add a category...',
        'header.dropboxTitle': 'Link Dropbox for automatic backups',
        'header.privacyPolicy': 'Privacy Policy',
        'walkthrough.step1Title': 'Welcome to Nabu',
        'walkthrough.step1Text': "This is a quick tour of the main things you can do here. Skip it anytime - you can always come back to it from the Help button up top.",
        'walkthrough.step2Title': 'Start a timer',
        'walkthrough.step2Text': 'Working on something right now? Type what it is and hit Start. The time gets saved automatically while you work.',
        'walkthrough.step3Title': "Today's activities",
        'walkthrough.step3Text': "This is the strip for today's activities. For example, the activity you just started with the timer will show up here. From this summary you can see everything you've already done and what you have planned for today.",
        'walkthrough.step4Title': 'Your whole week',
        'walkthrough.step4Text': "Everything you log in Today also shows up here, across your whole week - so you can see what you've been doing, and also plan activities you haven't done yet. To add one, double-click anywhere on the calendar and type the category and name of that activity. That category gets saved, so you won't have to type it again next time.",
        'walkthrough.step5Title': 'Another way to add an activity',
        'walkthrough.step5Text': "If you'd rather not do it directly on the calendar, you can use this form instead: type how many hours it took, or an exact start and end time, and mark it Planned or Completed.",
        'walkthrough.step6Title': 'Kanban: for organizing tasks',
        'walkthrough.step6Text': "Kanban is a method a lot of companies use to organize tasks. It's split into three columns: Backlog, for what you want to do; Doing, for what you're working on right now; and Done, for what you've finished. Unlike calendar activities, tasks here don't have a fixed time - you move them from column to column as you go. One tip: keep no more than three tasks in Doing at a time, so you stay focused and actually finish things instead of piling up a bunch of unfinished tasks.",
        'walkthrough.step7Title': 'Notes',
        'walkthrough.step7Text': 'Write notes, attach photos or voice memos, and organize them into notebooks.',
        'walkthrough.step8Title': 'Goals & stats',
        'walkthrough.step8Text': 'Set a weekly goal per category and track your progress here, plus a breakdown of where your time actually goes.',
        'walkthrough.step9Title': "That's it",
        'walkthrough.step9Text': 'You can watch this tour again anytime from the Help button up top.',
        'walkthrough.skip': 'Skip',
        'walkthrough.back': 'Back',
        'walkthrough.next': 'Next',
        'walkthrough.done': 'Done',
        'walkthrough.stepOf': 'Step {current} of {total}',
        'months.0': 'January', 'months.1': 'February', 'months.2': 'March', 'months.3': 'April',
        'months.4': 'May', 'months.5': 'June', 'months.6': 'July', 'months.7': 'August',
        'months.8': 'September', 'months.9': 'October', 'months.10': 'November', 'months.11': 'December',
        'weekdays.0': 'Sun', 'weekdays.1': 'Mon', 'weekdays.2': 'Tue', 'weekdays.3': 'Wed',
        'weekdays.4': 'Thu', 'weekdays.5': 'Fri', 'weekdays.6': 'Sat'
    },
    es: {
        'header.home': 'Inicio',
        'header.save': 'Guardar',
        'header.saveTitle': 'Guardar ahora (Ctrl+S)',
        'header.account': 'Cuenta',
        'header.theme': 'Tema',
        'header.themeTitle': 'Cambiar tema',
        'header.help': 'Ayuda',
        'header.update': 'Actualizar app',
        'header.helpTitle': 'Mostrarme cómo funciona',
        'nav.timer': 'Cronómetro',
        'nav.plan': 'Plan',
        'nav.log': 'Registro',
        'nav.habits': 'Hábitos',
        'nav.stats': 'Estadísticas',
        'nav.board': 'Kanban',
        'nav.notes': 'Notas',
        'section.chronometer': 'Cronómetro',
        'section.today': 'Hoy',
        'section.planner': 'Planificador Visual Semanal',
        'section.backlog': 'Pendientes',
        'section.filters': 'Filtros y categorías',
        'section.dayActivities': 'Actividades del día',
        'section.summary': 'Resumen',
        'mw.title': 'Mi semana', 'mw.sub': 'Tu puntaje, rango e insignias, listos para compartir',
        'section.analytics': 'Análisis por categoría',
        'section.goals': 'Seguimiento de metas',
        'section.kanban': 'Tablero Kanban',
        'kanban.doing': 'En curso',
        'kanban.allProjects': 'Todo',
        'kanban.newProjectPlaceholder': 'Nombre del nuevo proyecto...',
        'kanban.noProject': 'Sin proyecto',
        'kanban.projectLabel': 'Proyecto',
        'kanban.manageProjects': 'Proyectos',
        'kanban.noProjectsYet': 'Aún no hay proyectos - usa el botón + para crear uno.',
        'kanban.renameProject': 'Renombrar',
        'kanban.deleteProject': 'Eliminar',
        'kanban.deleteProjectConfirm': '¿Eliminar el proyecto "{name}"? Las tarjetas que tenía se quedan, solo quedan sin proyecto.',
        'notes.imageMenuCopy': 'Copiar',
        'notes.imageMenuCut': 'Cortar',
        'notes.imageMenuWhatsApp': 'Enviar a WhatsApp',
        'notes.imageMenuMoveUp': 'Mover arriba',
        'notes.imageMenuMoveDown': 'Mover abajo',
        'notes.imageMenuDelete': 'Eliminar',
        'kanban.done': 'Hecho',
        'kanban.emptyTodo': 'Nada por aquí todavía.',
        'kanban.emptyOther': 'Arrastra una tarjeta aquí.',
        'common.clickToExpand': 'Toca para expandir / colapsar',
        'activity.planned': '🌫️ Planeado',
        'activity.completed': '🎯 Completado',
        'activity.note': '📝 Nota',
        'activity.countOn': '⏱ Contar horas: Sí',
        'activity.countOff': '⏱ Contar horas: No',
        'activity.hoursMode': 'Horas',
        'activity.exactTimes': 'Horas exactas',
        'activity.startTime': 'Hora de inicio',
        'activity.hoursLabel': 'Horas',
        'activity.endTime': 'Hora de fin',
        'activity.categoryPlaceholder': 'Categoría',
        'activity.notesPlaceholder': 'Notas / tema (opcional)',
        'activity.categoryFullPlaceholder': 'Categoría (ej. programación)',
        'activity.dateLabel': 'Fecha',
        'activity.dateHint': '(opcional — déjalo en blanco para enviarlo a Pendientes)',
        'activity.addTitle': 'Agregar actividad',
        'activity.editTitle': 'Editar actividad',
        'activity.editBacklogTitle': 'Editar pendiente',
        'activity.addTimeBlockTitle': 'Agregar actividad - {date}',
        'timer.descPlaceholder': 'Descripción (opcional)',
        'timer.start': '▶ Iniciar',
        'timer.independent': 'Independiente',
        'timer.linked': 'Vinculado',
        'timer.startBtn': 'Iniciar',
        'timer.splitBtn': 'Vuelta',
        'timer.stopBtn': 'Detener',
        'timer.resetBtn': 'Reiniciar',
        'timer.splitNum': 'Vuelta #',
        'timer.splitTime': 'Tiempo de vuelta',
        'timer.totalTime': 'Tiempo total',
        'backlog.add': '+ Agregar a Pendientes',
        'goals.weeklyPlaceholder': 'Meta semanal (hrs)',
        'goals.monthlyPlaceholder': 'Meta mensual (hrs)',
        'goals.setGoal': 'Establecer meta',
        'notes.newTitle': 'Nota nueva',
        'notes.new': '+ Nueva',
        'notes.notebooksLabel': 'Cuadernos',
        'notes.newNotebookPlaceholder': 'Nombre del nuevo cuaderno...',
        'notes.trash': 'Papelera',
        'notes.deleteNotebook': 'Eliminar este cuaderno',
        'header.unlinkDropbox': 'Desvincular',
        'export.everythingShort': 'Exportar todo',
        'export.importShort': 'Importar',
        'header.downloadNotesTitle': 'Solo las notas, sin los datos del calendario/pendientes/metas',
        'notes.downloadShort': 'Descargar todas las notas',
        'notes.downloadThisNote': 'Descargar esta nota',
        'notes.copyNote': 'Copiar nota',
        'notes.duplicateNote': 'Duplicar nota',
        'notes.deleteNote': 'Eliminar nota',
        'notes.shareWhatsApp': 'WhatsApp',
        'notes.shareEmail': 'Correo',
        'notes.shareNoNoteOpen': 'Abre una nota primero para compartirla.',
        'notes.sortAlphaShort': 'A-Z',
        'notes.sortCustomShort': 'Personalizado',
        'notes.showNotes': 'Mostrar notas',
        'notes.viewNotebooks': '📁 Cuadernos',
        'notes.backToNotes': '📄 Todas las notas',
        'notes.emptyNoNotebooks': 'Aún no hay cuadernos - crea uno desde la lista de Cuadernos.',
        'notes.noteCountLabel': '{count} notas',
        'notes.hideNotes': 'Ocultar notas',
        'notes.searchPlaceholder': 'Notas',
        'notes.searchNotesPlaceholder': 'Buscar notas…',
        'notes.newNotebookHint': 'Nuevo cuaderno',
        'notes.sortCustom': 'Mi orden (arrastra para reordenar)',
        'notes.sortAlpha': 'Alfabético (A–Z)',
        'notes.untitled': 'Nota sin título', 'notes.viewList': 'Lista', 'notes.viewCards': 'Tarjetas',
        'notes.notebookPlaceholder': 'Cuaderno',
        'notes.writeHere': 'Escribe aquí...',
        'notes.emptyNoNotes': 'Aún no hay notas. Toca "+ Nota nueva" para empezar a escribir.',
        'notes.selectPrompt': 'Selecciona una nota o crea una nueva',
        'notes.sortTitle': 'Ordenar notas',
        'notes.notesInLabel': 'Notas en {name}',
        'notes.emptySearch': 'Ninguna nota coincide con tu búsqueda.',
        'notes.emptyNotebook': 'Aún no hay notas en este cuaderno.',
        'sync.saveFailed': '⚠️ No se pudo guardar - revisa tu conexión',
        'sync.voiceSavedCloud': 'Nota de voz guardada - disponible en todos tus dispositivos.',
        'sync.voiceSavedLocalOnly': '⚠️ Guardada solo en este dispositivo - {reason}',
        'sync.voiceSavedGuest': 'Nota de voz guardada en este dispositivo.',
        'sync.photoSavedCloud': 'Foto agregada - disponible en todos tus dispositivos.',
        'sync.photosSavedCloud': 'Fotos agregadas - disponibles en todos tus dispositivos.',
        'sync.photoSavedLocalOnly': '⚠️ Guardada solo en este dispositivo - {reason}',
        'sync.photoSavedGuest': 'Foto guardada en este dispositivo.',
        'sync.photosSavedGuest': 'Fotos guardadas en este dispositivo.',
        'log.filterPlaceholder': 'Filtrar por categoría...',
        'log.loggedToday': 'Registrado hoy: {hours} hrs',
        'stats.day': 'Día', 'stats.year': 'Año', 'stats.all': 'Todo', 'stats.hours': 'Horas', 'stats.times': 'Veces', 'stats.searchPh': 'Buscar categoría o palabra (ej. examen)',
        'stats.week': 'Semana',
        'stats.month': 'Mes',
        'stats.allTime': 'Todo',
        'stats.logged': 'registrado',
        'stats.total': 'total',
        'stats.nothingLogged': 'Nada registrado {period} todavía.',
        'stats.periodToday': 'hoy',
        'stats.periodWeek': 'esta semana',
        'stats.periodMonth': 'este mes',
        'section.export': 'Sesiones y exportación',
        'export.filterPlaceholder': '🔍 Filtrar por categoría (ej. programación)',
        'export.clickRowHint': 'Toca cualquier fila para editar o eliminar esa entrada.',
        'export.colDate': 'Fecha',
        'export.colCategory': 'Categoría',
        'export.colDescription': 'Descripción',
        'export.colPlane': 'Tipo',
        'export.colHrs': 'Hrs',
        'export.totalHours': 'Total de horas:',
        'notes.sectionTitle': 'Notas',
        'notes.allNotesOption': 'Todas las notas',
        'plane.viewPlane': 'Ver:',
        'plane.all': '🌐 Todo',
        'categories.manageTrigger': 'Categorías',
        'categories.addPlaceholder': 'Agregar una categoría...',
        'header.dropboxTitle': 'Vincular Dropbox para respaldo automático',
        'header.privacyPolicy': 'Política de privacidad',
        'walkthrough.step1Title': 'Bienvenido a Nabu',
        'walkthrough.step1Text': 'Este es un recorrido rápido por lo principal que puedes hacer aquí. Puedes saltarlo en cualquier momento - siempre puedes volver a verlo desde el botón Ayuda, arriba.',
        'walkthrough.step2Title': 'Inicia un cronómetro',
        'walkthrough.step2Text': '¿Estás haciendo algo ahora mismo? Escribe qué es y presiona Iniciar. El tiempo se va guardando solo, mientras trabajas.',
        'walkthrough.step3Title': 'Las actividades de hoy',
        'walkthrough.step3Text': 'Esta es la franja de actividades de hoy. Por ejemplo, la actividad que acabas de iniciar con el cronómetro va a aparecer aquí. Desde este resumen ves todo lo que ya hiciste y lo que tienes planeado para hoy.',
        'walkthrough.step4Title': 'Tu semana completa',
        'walkthrough.step4Text': 'Todo lo que registras en Hoy también aparece aquí, en tu semana completa - así puedes ver qué has estado haciendo, y también planificar actividades que todavía no has hecho. Para agregar una, haz doble clic en cualquier parte del calendario y escribe la categoría y el nombre de esa actividad. Esa categoría queda guardada, así no tienes que volver a escribirla la próxima vez.',
        'walkthrough.step5Title': 'Otra forma de agregar una actividad',
        'walkthrough.step5Text': 'Si prefieres no hacerlo directamente sobre el calendario, puedes usar este formulario: escribe cuántas horas tomó, o una hora exacta de inicio y fin, y márcala como Planeada o Completada.',
        'walkthrough.step6Title': 'Kanban: para organizar tareas',
        'walkthrough.step6Text': 'Kanban es un método que usan muchas empresas para organizar tareas. Se divide en tres columnas: Pendientes, con lo que quieres hacer; En curso, con lo que estás haciendo ahora; y Hecho, con lo que ya terminaste. A diferencia de las actividades del calendario, las tareas de aquí no tienen una hora fija - las vas moviendo de una columna a otra a medida que avanzas. Un consejo: mantén como máximo tres tareas en En curso a la vez, así te mantienes enfocado y terminas lo que empiezas, en lugar de acumular tareas sin terminar.',
        'walkthrough.step7Title': 'Notas',
        'walkthrough.step7Text': 'Escribe notas, adjunta fotos o notas de voz, y organízalas en cuadernos.',
        'walkthrough.step8Title': 'Metas y estadísticas',
        'walkthrough.step8Text': 'Establece una meta semanal por categoría y sigue tu progreso aquí, además de un desglose de en qué se te va el tiempo.',
        'walkthrough.step9Title': 'Eso es todo',
        'walkthrough.step9Text': 'Puedes volver a ver este recorrido cuando quieras desde el botón Ayuda, arriba.',
        'walkthrough.skip': 'Saltar',
        'walkthrough.back': 'Atrás',
        'walkthrough.next': 'Siguiente',
        'walkthrough.done': 'Listo',
        'walkthrough.stepOf': 'Paso {current} de {total}',
        'months.0': 'enero', 'months.1': 'febrero', 'months.2': 'marzo', 'months.3': 'abril',
        'months.4': 'mayo', 'months.5': 'junio', 'months.6': 'julio', 'months.7': 'agosto',
        'months.8': 'septiembre', 'months.9': 'octubre', 'months.10': 'noviembre', 'months.11': 'diciembre',
        'weekdays.0': 'dom', 'weekdays.1': 'lun', 'weekdays.2': 'mar', 'weekdays.3': 'mié',
        'weekdays.4': 'jue', 'weekdays.5': 'vie', 'weekdays.6': 'sáb'
    }
};

// Defaults to Spanish if the browser itself is set to Spanish and
// nothing's been chosen yet - just a starting guess, and only on a
// person's very first visit; their own choice (once made) always wins
// from then on via localStorage.
let currentLang = localStorage.getItem('appLang')
    || (navigator.language && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en');

// Looks up `key` in the current language, falling back to English if
// it's missing there (covers the first-pass gap honestly instead of
// showing a blank string), and finally to the key itself as a last
// resort so a typo'd key is at least visible/debuggable rather than
// silently empty. `vars` fills in {placeholders} like {date} or {hours}.
function t(key, vars) {
    let str = (LANG_STRINGS[currentLang] && LANG_STRINGS[currentLang][key])
        || LANG_STRINGS.en[key]
        || key;
    if (vars) {
        Object.keys(vars).forEach(k => {
            str = str.replace(`{${k}}`, vars[k]);
        });
    }
    return str;
}

// Walks every element carrying a data-i18n[-title/-placeholder]
// attribute and fills it in from the current language - this is what
// actually re-paints the static parts of the page instantly when the
// language is switched, with no reload. Called once on boot and again
// every time toggleLanguage() runs.
function applyTranslations() {
    try { updateCountHoursBtn('type-count-hours', defaultEntryUntimed); updateCountHoursBtn('modal-count-hours', modalEntryUntimed); } catch (_) {}
    // Re-render dynamic content FIRST - several things (the calendar
    // grid, Today strip, Notes list, Kanban) are rebuilt from scratch
    // with English text baked in at creation time, including this
    // button's title attribute. Doing this before the data-i18n-title
    // pass below means freshly-created elements get corrected in the
    // same pass instead of showing English until the next toggle.
    if (typeof renderCalendar === 'function') renderCalendar();
    if (typeof renderVisualMatrix === 'function') renderVisualMatrix();
    if (typeof renderTodayStrip === 'function') renderTodayStrip();
    if (typeof renderDayScheduleStack === 'function') renderDayScheduleStack();
    if (typeof renderBoardSection === 'function') renderBoardSection();
    if (typeof renderCategoryStats === 'function') renderCategoryStats();
    if (typeof renderNotebookSelector === 'function') renderNotebookSelector();
    if (typeof renderNotesList === 'function') renderNotesList();
    if (typeof renderNoteBlocks === 'function') {
        const openNote = (typeof notesData !== 'undefined') ? notesData.find(n => n.id === currentNoteId) : null;
        if (openNote) renderNoteBlocks(openNote);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const langLabel = document.getElementById('lang-toggle-label');
    if (langLabel) langLabel.innerText = currentLang === 'es' ? 'EN' : 'ES';
    document.documentElement.lang = currentLang;

    // If the walkthrough is open when the language changes, re-run its
    // own render too - otherwise the data-i18n pass above would reset
    // its Next/Done button back to the generic label even on the last
    // step, where it should say "Done" instead.
    const walkthroughPop = document.getElementById('walkthrough-popover');
    if (walkthroughPop && walkthroughPop.style.display !== 'none' && typeof showWalkthroughStep === 'function') {
        showWalkthroughStep(walkthroughIndex);
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem('appLang', currentLang);
    applyTranslations();
    if (typeof groupMenuLabels === 'function') groupMenuLabels(); // #160
    if (typeof updateBetaRailLabels === 'function') updateBetaRailLabels(); // #165
    document.body.classList.toggle('lang-flip'); document.body.classList.toggle('lang-flip'); // #176 refresh the Locked labels
    if (typeof updateChronoLabels === 'function') updateChronoLabels(); // #162
}

// --- ALWAYS START BLANK ---
// The app used to hydrate itself from whatever was left in localStorage
// from a previous visit, so a guest device kept showing old time blocks,
// backlog items and notes forever. Now every fresh load/reload starts
// completely empty - no time blocks, no backlog, no notes - regardless of
// what was here before. The ONLY way old data comes back is by logging
// into an account that has it in the cloud: supabaseClient.auth.onAuthStateChange
// below fires with the restored session, handleAuthSession() loads the
// cloud copy, and applyCloudSnapshot() populates the (currently empty)
// state from that. Clearing these specific keys also keeps a first-time
// "upload this device's data?" prompt (see handleAuthSession) from ever
// firing off of leftover data that was never actually shown to the user.
['flexibleTimeData', 'backlogItems', 'categoryGoals', 'customCategoryColors',
 'manualCategories', 'notesData', 'notesNotebooks', 'activeNotebookFilter']
    .forEach(key => localStorage.removeItem(key));


// --- DATA STATE & INITIALIZATION ---
let timeData = {};

let currentDate = new Date();
let selectedDateStr = formatDateKey(new Date());
let inputMode = 'simple';
let defaultEntryType = 'actual'; // Default to Actual when adding block
let modalEntryType = 'actual';
// #74 importance state (declared early: lists render before the end of this file)
let modalPriority = 0;
let backlogSortByPriority = false;
let boardSortByPriority = true; // Kanban sorts by importance unless turned off
try {
    backlogSortByPriority = localStorage.getItem('nabuBacklogSortPrio') === '1';
    boardSortByPriority = localStorage.getItem('nabuBoardSortPrio') !== '0';
} catch (_) {}
// #67 "Count hours" switch: an activity can be Planned or Completed and
// still not count as time (sick, a mood, a reminder...). Stored as
// block.untimed = true. Replaces the old third type 'note'.
let defaultEntryUntimed = false;
let modalEntryUntimed = false;
// #138 "Compromiso 🎯": only planned activities you mark as a real
// commitment are checked against what you did (% kept, gold seal,
// celebration). Every other plan is just a plan / reminder.
let modalEntryCommit = false;
function updateModalCommitBtn() {
    const b = document.getElementById('modal-commit-btn'); if (!b) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    b.style.display = modalEntryType === 'projected' ? '' : 'none';
    b.classList.toggle('on', modalEntryCommit);
    b.textContent = modalEntryCommit ? (es ? '🎯 Compromiso: Sí — revisaré si lo cumplo' : "🎯 Commitment: Yes — I'll check if I did it")
                                     : (es ? '🎯 Compromiso: No (solo plan / recordatorio)' : '🎯 Commitment: No (just a plan / reminder)');
}
function setModalCommit(v) { modalEntryCommit = !!v; updateModalCommitBtn(); }
function toggleModalCommit() { setModalCommit(!modalEntryCommit); }
function isUntimed(b) { return !!(b && (b.untimed || b.type === 'note')); }
function countedHours(b) { return isUntimed(b) ? 0 : (parseFloat(b && b.hours) || 0); }
function migrateNoteType() {
    // Old 'note' type -> Completed + no time (nothing is lost)
    const fix = (b) => { if (b && b.type === 'note') { b.type = 'actual'; b.untimed = true; } };
    Object.keys(timeData || {}).forEach(k => (timeData[k] || []).forEach(fix));
    if (typeof backlogItems !== 'undefined' && Array.isArray(backlogItems)) backlogItems.forEach(fix);
}
function updateCountHoursBtn(id, untimed) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('off', !!untimed);
    btn.innerText = t(untimed ? 'activity.countOff' : 'activity.countOn');
}
function toggleEntryUntimed() { defaultEntryUntimed = !defaultEntryUntimed; updateCountHoursBtn('type-count-hours', defaultEntryUntimed); }
function toggleModalUntimed() { modalEntryUntimed = !modalEntryUntimed; updateCountHoursBtn('modal-count-hours', modalEntryUntimed); }
function setModalUntimed(v) { modalEntryUntimed = !!v; updateCountHoursBtn('modal-count-hours', modalEntryUntimed); }
let currentRangeFilter = 'day';
// This table's own Day/Week/Month reference point - deliberately
// separate from selectedDateStr (the mini calendar's selection), which
// is what forced picking a day/week/month for this table to be done by
// going and changing the calendar elsewhere on the page. Defaults to
// today, but each is independently pickable right here.
let tableSelectedDate = formatDateKey(new Date());
let tableSelectedWeekAnchor = formatDateKey(new Date());
let tableSelectedMonth = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; })();
let activeCategoryFilter = '';
// Set when a goal history bar is clicked: { start: Date, end: Date }. Lets
// isDateInRange() filter the sessions table to that exact period instead of
// only the fixed Day/Week/Month/All Time options.
let customRangeFilter = null;
let activePlaneFilter = 'all'; // 'all', 'projected', or 'actual'
let quickAddSlotInfo = null;

// Track active selected time block for single click / Supr key deletion
let selectedBlockReference = null; // { dateKey: 'YYYY-MM-DD', index: 0 }

// --- TOUCH: two-tap move (double-tap to arm, tap a destination to move) ---
// A continuous press-and-drag gesture is genuinely hard to execute
// reliably with one finger on a phone - easy to trigger a scroll by
// accident, or lose the block mid-drag. This replaces that, for touch
// specifically, with a more forgiving two-step version: double-tap a
// block to arm it (see the pulse this adds via .move-armed), then tap
// anywhere in a day's column to move it there - no continuous drag
// required. Double-tapping the SAME armed block again cancels the move
// without picking a destination. Long-press still opens the existing
// context menu (color/delete/edit) exactly as before - only the
// double-tap and move mechanics changed.
let armedMoveBlockRef = null; // { dateKey, index } - which block (if any) is currently armed to move
let armedIsCopy = false; // true when the armed block was armed via "Copy" - dropping it places a duplicate and leaves the original where it is

function toggleArmedMoveBlock(dateKey, index, asCopy = false) {
    if (armedMoveBlockRef && armedMoveBlockRef.dateKey === dateKey && armedMoveBlockRef.index === index) {
        armedMoveBlockRef = null; // tapped the same armed block again - cancel
        armedIsCopy = false;
        hideDragGhost();
    } else {
        armedMoveBlockRef = { dateKey, index };
        armedIsCopy = asCopy;
        if (navigator.vibrate) navigator.vibrate(30);
    }
    renderVisualMatrix();
}

// --- LIVE DRAG GHOST (touch) ---
// Once a block is armed (see toggleArmedMoveBlock), dragging a finger
// anywhere over the calendar shows a live preview of exactly where it
// would land if released right now - snapped to the same 15-minute
// grid the drop itself uses. This replaced an earlier version where
// you had to arm, then make a completely separate blind tap elsewhere
// with no visual feedback about where you were about to drop it.
let dragGhostEl = null;
let dragGhostTarget = null; // { dateKey, hour, mins } - wherever the ghost currently sits

function ensureDragGhost() {
    if (dragGhostEl) return dragGhostEl;
    dragGhostEl = document.createElement('div');
    dragGhostEl.className = 'touch-drag-ghost';
    document.body.appendChild(dragGhostEl);
    return dragGhostEl;
}

function hideDragGhost() {
    dragGhostTarget = null;
    if (dragGhostEl) dragGhostEl.style.display = 'none';
}

function updateDragGhost(clientX, clientY) {
    const el = document.elementFromPoint(clientX, clientY);
    const dayCol = el ? el.closest('.matrix-day-col') : null;
    if (!dayCol) { hideDragGhost(); return false; }

    const rect = dayCol.getBoundingClientRect();
    const relY = clientY - rect.top;
    const rawMinutes = (relY / 40) * 60;
    const snappedMinutes = Math.max(0, Math.min(23 * 60 + 45, Math.round(rawMinutes / 15) * 15));
    const hour = Math.floor(snappedMinutes / 60);
    const mins = snappedMinutes % 60;
    dragGhostTarget = { dateKey: dayCol.dataset.date, hour, mins };

    const block = armedMoveBlockRef && timeData[armedMoveBlockRef.dateKey] && timeData[armedMoveBlockRef.dateKey][armedMoveBlockRef.index];
    const durationHrs = block ? (block.hours || 1) : 1;

    const ghost = ensureDragGhost();
    ghost.style.display = 'flex';
    ghost.style.left = `${rect.left}px`;
    ghost.style.width = `${rect.width}px`;
    ghost.style.top = `${rect.top + (snappedMinutes / 60) * 40}px`;
    ghost.style.height = `${Math.max(durationHrs * 40, 18)}px`;
    ghost.textContent = `${String(hour).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    return true;
}

let dragStartPoint = null; // { x, y } - where the touch was when the block was armed, used to detect a genuine drag vs a stray tap
let hasDraggedPastThreshold = false;

document.addEventListener('touchstart', (e) => {
    if (!armedMoveBlockRef) return;
    const touch = e.touches[0];
    if (touch) dragStartPoint = { x: touch.clientX, y: touch.clientY };
    hasDraggedPastThreshold = false;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
    if (!armedMoveBlockRef) return;
    const touch = e.touches[0];
    if (!touch) return;

    // Claim this gesture immediately, from the very first touchmove -
    // mobile browsers generally decide whether a touch sequence will be
    // handled as native scroll or as a custom gesture based on whether
    // preventDefault() was called on that first event. Only calling it
    // later (once a drag was confirmed past the threshold, or only when
    // directly over a valid drop target) let the browser already commit
    // to scrolling during the first few pixels of movement, which is
    // exactly what was making the background calendar move along with
    // the finger instead of staying still.
    e.preventDefault();

    if (dragStartPoint) {
        const dx = touch.clientX - dragStartPoint.x, dy = touch.clientY - dragStartPoint.y;
        if (Math.sqrt(dx * dx + dy * dy) > 12) hasDraggedPastThreshold = true; // ~12px of real movement before this counts as a drag, not just finger tremor on a tap
    }
    if (!hasDraggedPastThreshold) return; // not a real drag yet - don't show the ghost for what might just be a tap, but scroll is already suppressed above

    updateDragGhost(touch.clientX, touch.clientY);
}, { passive: false });

document.addEventListener('touchend', (e) => {
    if (!armedMoveBlockRef) return;
    // No genuine drag happened - this touchend is just a tap (possibly
    // the first half of double-tapping the same armed block again to
    // cancel it). Completing a move here would be exactly the bug this
    // replaced: a tap with no visible feedback silently moving the
    // block to wherever it happened to land. Leave the block armed and
    // let the block's own double-tap handler decide what a second tap
    // on it means instead.
    if (!hasDraggedPastThreshold) { hideDragGhost(); return; }

    const touch = e.changedTouches[0];
    if (touch) updateDragGhost(touch.clientX, touch.clientY);

    if (!dragGhostTarget) { armedMoveBlockRef = null; armedIsCopy = false; hideDragGhost(); renderVisualMatrix(); return; } // dragged off to somewhere invalid and released - cancels rather than guessing
    const { dateKey: fromDate, index: fromIndex } = armedMoveBlockRef;
    const { dateKey: toDate, hour, mins } = dragGhostTarget;
    const wasCopy = armedIsCopy;
    armedMoveBlockRef = null;
    armedIsCopy = false;
    hideDragGhost();
    if (navigator.vibrate) navigator.vibrate(30);
    if (wasCopy) {
        // Copy: drop a duplicate at the target, original stays put
        const src = timeData[fromDate] && timeData[fromDate][fromIndex];
        if (src) {
            clipboardBlockData = { category: src.category, name: src.name, hours: getBlockDurationHours(src), type: src.type || 'actual' };
            pasteBlockToCalendar(toDate, hour, mins);
        } else {
            renderVisualMatrix();
        }
    } else {
        moveTimeBlockAbsolute(fromDate, fromIndex, toDate, hour, mins);
    }
});

// Same "double-tap to arm, tap a destination to complete" pattern as
// the calendar's touch-move (see toggleArmedMoveBlock above) - reused
// here for Kanban cards, since native HTML5 drag-and-drop (what the
// mouse path uses) doesn't fire on touch at all, and this keeps the
// touch interaction language consistent with how moving already works
// everywhere else in the app rather than inventing a different gesture.
let armedMoveBoardCardId = null;

function toggleArmedMoveBoardCard(itemId) {
    armedMoveBoardCardId = (armedMoveBoardCardId === itemId) ? null : itemId;
    if (armedMoveBoardCardId && navigator.vibrate) navigator.vibrate(30);
    renderBoardSection();
}

// Track active selected backlog item (same idea, for the backlog strip)
let selectedBacklogId = null;

// Clipboard for Ctrl+C / Ctrl+V copy-paste of activities (calendar <-> backlog)
let clipboardBlockData = null; // { category, name, hours, type }

// Track the mouse position at all times so Ctrl+V can figure out where to paste
let lastMouseX = 0;
let lastMouseY = 0;
document.addEventListener('mousemove', (e) => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
});

// --- GOAL TRACKING STATE ---
// Per-category weekly/monthly target hours: { [categoryLower]: { weekly: number|null, monthly: number|null } }
let categoryGoals = {};

// --- CATEGORY PALETTE & CUSTOM COLOR LOGIC ---
const colorPalette = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];
const categoryColorMap = {};
let customCategoryColors = {};

// Categories currently hidden from the big calendar (see
// buildDayColumnEl) - a view-only filter, never touches the
// underlying block data, so hiding is always safely reversible. This
// is genuinely new (no pre-existing equivalent) - unlike the "add a
// category" side of things below, which turned out to already exist.
let hiddenCategories = [];

// Escapes user-typed text (category names, notes) before it's dropped into
// innerHTML, so someone typing something like "<img src=x onerror=...>" as
// a category name can't inject a script tag into the page. Cheap to add now
// while the only strings involved are your own category/note fields; gets
// more important the moment real users' data is involved.
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// --- CUSTOM CONFIRM DIALOG ---
// Replaces native browser confirm() popups, which look and feel jarringly
// out of place next to the rest of the app's own styling (different font,
// different colors, a browser-chrome-styled OK/Cancel that can't be
// restyled at all). This renders the app's own modal instead and
// resolves a Promise<boolean> the same way confirm() would return
// true/false, so call sites just change `if (!confirm(x))` to
// `if (!(await showConfirmDialog(x)))` (and the enclosing function needs
// to be async, since a custom modal can't block synchronously the way
// the native dialog did).
let confirmDialogResolver = null;
function showConfirmDialog(message, options) {
    options = options || {};
    const overlay = document.getElementById('confirm-dialog-overlay');
    const messageEl = document.getElementById('confirm-dialog-message');
    const confirmBtn = document.getElementById('confirm-dialog-confirm-btn');
    const cancelBtn = document.getElementById('confirm-dialog-cancel-btn');
    if (!overlay || !messageEl || !confirmBtn || !cancelBtn) {
        // Markup missing for some reason - fail safe to native confirm
        // rather than silently always returning true/false.
        return Promise.resolve(confirm(message));
    }

    messageEl.textContent = message;
    confirmBtn.textContent = options.confirmLabel || 'Delete';
    cancelBtn.textContent = options.cancelLabel || 'Cancel';
    confirmBtn.classList.toggle('danger', options.danger !== false);

    overlay.classList.add('visible');

    return new Promise((resolve) => {
        confirmDialogResolver = resolve;
    });
}

function resolveConfirmDialog(result) {
    const overlay = document.getElementById('confirm-dialog-overlay');
    if (overlay) overlay.classList.remove('visible');
    if (confirmDialogResolver) {
        confirmDialogResolver(result);
        confirmDialogResolver = null;
    }
}

// #150 Mac-style palette (look B): 12 balanced system colors, and each
// category always gets the SAME one, picked from its name - so a color
// never changes between days or devices. Colors chosen by hand win.
const MAC_PALETTE = ['#FF3B30', '#FF9500', '#E8A600', '#34C759', '#00C7BE', '#30B0C7', '#32ADE6', '#007AFF', '#5856D6', '#AF52DE', '#FF2D55', '#A2845E'];
function macHash(key) {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) % MAC_PALETTE.length;
}
// Spread colors so categories share one as little as possible: in A–Z order,
// each takes its own preferred color unless it's already used more than
// another one, then the next least-used color.
let macColorCache = null, macColorCounts = null;
function macPick(key) {
    const start = macHash(key), min = Math.min(...macColorCounts);
    for (let s = 0; s < MAC_PALETTE.length; s++) {
        const i = (start + s) % MAC_PALETTE.length;
        if (macColorCounts[i] === min) { macColorCounts[i]++; return MAC_PALETTE[i]; }
    }
    return MAC_PALETTE[start];
}
function macCategoryColor(key) {
    if (!macColorCache) {
        macColorCache = {}; macColorCounts = MAC_PALETTE.map(() => 0);
        let cats = []; try { cats = getAllKnownCategories(); } catch (_) {}
        cats.filter(c => !customCategoryColors[c]).forEach(c => { macColorCache[c] = macPick(c); });
    }
    return macColorCache[key] || (macColorCache[key] = macPick(key));
}
function getCategoryColor(cat) {
    const key = (cat || 'general').toLowerCase();
    if (customCategoryColors[key]) return customCategoryColors[key];
    if (document.documentElement.classList.contains('beta-rail')) return macCategoryColor(key);
    if (!categoryColorMap[key]) {
        const index = Object.keys(categoryColorMap).length % colorPalette.length;
        categoryColorMap[key] = colorPalette[index];
    }
    return categoryColorMap[key];
}

// --- CATEGORY MANAGER (dropdown replacing the old always-on legend row) ---
// This shares the exact same underlying category list
// (manualCategories/getAllKnownCategories, defined further down) that
// the Add Activity modal's autocomplete already reads from - so a
// category added here shows up there immediately, and vice versa.
function getAllManagedCategories() {
    return getAllKnownCategories();
}

function addKnownCategory(name) {
    const trimmed = name.trim();
    if (!trimmed) return false;
    const key = trimmed.toLowerCase();
    if (getAllKnownCategories().includes(key)) return false; // already exists, nothing to add
    manualCategories.push(key);
    saveManualCategories();
    refreshAllCategoryDropdowns();
    return true;
}

// Renames a category everywhere it's actually used - every block
// across every date, plus its custom color and goal entries - so the
// calendar, analytics, and everything else stay consistent under the
// new name rather than splitting into two separate categories.
function renameCategoryEverywhere(oldName, newName) {
    const oldKey = oldName.trim().toLowerCase();
    const newTrimmed = newName.trim();
    const newKey = newTrimmed.toLowerCase();
    if (!newTrimmed || oldKey === newKey) return false;

    Object.values(timeData).flat().forEach(b => {
        if (b.category && b.category.toLowerCase() === oldKey) b.category = newTrimmed;
    });
    backlogItems.forEach(item => {
        if (item.category && item.category.toLowerCase() === oldKey) item.category = newTrimmed;
    });
    if (customCategoryColors[oldKey]) {
        customCategoryColors[newKey] = customCategoryColors[oldKey];
        delete customCategoryColors[oldKey];
    }
    if (categoryGoals[oldKey]) {
        categoryGoals[newKey] = categoryGoals[oldKey];
        delete categoryGoals[oldKey];
    }
    manualCategories = manualCategories.filter(c => c !== oldKey);
    if (!getAllKnownCategories().includes(newKey)) manualCategories.push(newKey);
    hiddenCategories = hiddenCategories.map(c => c.toLowerCase() === oldKey ? newTrimmed : c);

    localStorage.setItem('customCategoryColors', JSON.stringify(customCategoryColors));
    localStorage.setItem('categoryGoals', JSON.stringify(categoryGoals));
    saveManualCategories();
    saveHiddenCategories();
    saveData();
    refreshAllCategoryDropdowns();
    refreshApp();
    return true;
}

// Follows the same safety rule as the existing category-manage modal:
// a category that's actually in use (a block, backlog item, or goal
// references it) can't be deleted outright, since that would silently
// orphan that data - only genuinely unused categories can be removed
// from the list. Hiding (see toggleCategoryVisibility) is the
// reversible alternative for a category that's in use but you don't
// want cluttering the calendar right now.
function deleteKnownCategory(name) {
    const key = name.trim().toLowerCase();
    if (isCategoryInUse(key)) return false;
    manualCategories = manualCategories.filter(c => c !== key);
    hiddenCategories = hiddenCategories.filter(c => c.toLowerCase() !== key);
    saveManualCategories();
    saveHiddenCategories();
    refreshAllCategoryDropdowns();
    renderCategoryManagerDropdown();
    return true;
}

function saveHiddenCategories() {
    localStorage.setItem('hiddenCategories', JSON.stringify(hiddenCategories));
    queueCloudSync();
}

function toggleCategoryVisibility(name) {
    const key = name.trim().toLowerCase();
    const idx = hiddenCategories.findIndex(c => c.toLowerCase() === key);
    if (idx === -1) hiddenCategories.push(name);
    else hiddenCategories.splice(idx, 1);
    saveHiddenCategories();
    renderVisualMatrix();
    renderTodayStrip();
}

function toggleCategoryManagerDropdown() {
    const panel = document.getElementById('category-manager-panel');
    const trigger = document.querySelector('.category-manager-trigger');
    if (!panel) return;
    const opening = !panel.classList.contains('open');
    panel.classList.toggle('open', opening);
    if (trigger) trigger.classList.toggle('open', opening);
    if (opening) { renderCategoryManagerDropdown(); placeCategoryManagerPanel(); }
}
// #134 The panel floats above everything (fixed), and opens UPWARD when
// there isn't room below - it used to get cut off at the bottom of the page.
function placeCategoryManagerPanel() {
    const panel = document.getElementById('category-manager-panel');
    const trigger = document.querySelector('.category-manager-trigger');
    if (!panel || !trigger || !panel.classList.contains('open')) return;
    const r = trigger.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - 12, above = r.top - 12;
    panel.style.position = 'fixed';
    panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 268)) + 'px';
    if (below >= 260 || below >= above) {
        panel.style.top = (r.bottom + 6) + 'px'; panel.style.bottom = 'auto';
        panel.style.maxHeight = Math.min(400, below) + 'px';
    } else {
        panel.style.top = 'auto'; panel.style.bottom = (window.innerHeight - r.top + 6) + 'px';
        panel.style.maxHeight = Math.min(400, above) + 'px';
    }
}
window.addEventListener('resize', placeCategoryManagerPanel);
window.addEventListener('scroll', placeCategoryManagerPanel, true);
document.addEventListener('click', (e) => {
    const manager = document.getElementById('category-manager');
    const panel = document.getElementById('category-manager-panel');
    if (!manager || !panel || !panel.classList.contains('open')) return;
    if (!manager.contains(e.target)) {
        panel.classList.remove('open');
        document.querySelector('.category-manager-trigger')?.classList.remove('open');
    }
});

function submitAddKnownCategory() {
    const input = document.getElementById('category-manager-add-input');
    if (!input) return;
    if (addKnownCategory(input.value)) {
        input.value = '';
        renderCategoryManagerDropdown();
    } else {
        input.value = '';
        input.placeholder = 'Already exists or empty';
        setTimeout(() => { input.placeholder = 'Add a category...'; }, 1500);
    }
}

function startRenameCategoryInline(name, rowEl) {
    const nameEl = rowEl.querySelector('.category-manager-name');
    if (!nameEl) return;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'category-manager-rename-input';
    input.value = name;
    const commit = () => {
        const newName = input.value.trim();
        if (newName && newName.toLowerCase() !== name.toLowerCase()) {
            renameCategoryEverywhere(name, newName);
        }
        renderCategoryManagerDropdown();
    };
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') commit();
        if (e.key === 'Escape') renderCategoryManagerDropdown();
    });
    input.addEventListener('blur', commit);
    nameEl.replaceWith(input);
    input.focus();
    input.select();
}

// Renders the full category list inside the dropdown panel - each row:
// a visibility checkbox (checked = shown on the big calendar), the
// color swatch, the name (click to rename inline), and a delete
// button. Rebuilt fresh each time the panel opens or the underlying
// category list changes.
function renderCategoryManagerDropdown() {
    const list = document.getElementById('category-manager-list');
    if (!list) return;
    const categories = getAllManagedCategories();

    if (categories.length === 0) {
        list.innerHTML = '<div class="category-manager-empty">No categories yet - add one above.</div>';
        return;
    }

    list.innerHTML = '';
    categories.forEach(cat => {
        const isHidden = hiddenCategories.some(c => c.toLowerCase() === cat);
        const color = getCategoryColor(cat);
        const row = document.createElement('div');
        row.className = 'category-manager-row';
        row.innerHTML = `
            <input type="checkbox" class="category-manager-visibility-cb" ${isHidden ? '' : 'checked'} title="Show on big calendar">
            <span class="category-manager-swatch" style="background:${color};"></span>
            <span class="category-manager-name">${escapeHtml(cat)}</span>
            <button type="button" class="category-manager-del-btn" title="Delete">🗑</button>
        `;
        row.querySelector('.category-manager-visibility-cb').addEventListener('change', () => toggleCategoryVisibility(cat));
        row.querySelector('.category-manager-name').addEventListener('click', () => startRenameCategoryInline(cat, row));
        row.querySelector('.category-manager-del-btn').addEventListener('click', () => deleteKnownCategory(cat));
        list.appendChild(row);
    });
}

function refreshApp() {
    macColorCache = null; // #150 recompute the color spread with the current categories
    if (typeof migrateNoteType === 'function') migrateNoteType(); // #67
    if (typeof mpRefreshIfShown === 'function') setTimeout(mpRefreshIfShown, 0); // #214
    // remove duplicate copies of a chronometer session before drawing anything
    const copiesRemoved = typeof dedupeOverlappingCopies === 'function' && dedupeOverlappingCopies();
    const idsChanged = typeof ensureBlockIds === 'function' && ensureBlockIds();
    const dupesRemoved = typeof dedupeLiveTimers === 'function' && dedupeLiveTimers();
    if (idsChanged || dupesRemoved || copiesRemoved) {
        try { localStorage.setItem('flexibleTimeData', JSON.stringify(timeData)); } catch (_) {}
        // send the cleanup and the activity ids to the cloud, so every
        // device (and older copies of the app) sees each activity once
        if (currentUser && !isLoadingCloudData) queueCloudSync();
    }
    renderCalendar();
    renderDayScheduleStack();
    renderAnalytics();
    renderVisualMatrix();
    renderTodayStrip();
    renderBacklogList();
    renderGoals();
    if (typeof renderHabits === 'function') renderHabits(); // #164
    if (typeof renderTimerHead === 'function') renderTimerHead(); // #171
    renderMobileCategoryOptions();
    renderCategoryStats();
    if (typeof renderActivityInsights === 'function') renderActivityInsights();
    if (typeof renderPlanVsDone === 'function') renderPlanVsDone(); // #117
    renderNotesList();
    refreshAllCategoryDropdowns();
    activeLiveTimerRef = findActiveLiveTimer();
    renderLiveTimerWidget();
    // Same rule as the modal's own chronometer button - hide it while a
    // timer's already running (only one can run at a time).
    const cardChronoBtn = document.getElementById('card-start-chronometer-btn');
    if (cardChronoBtn) cardChronoBtn.style.display = activeLiveTimerRef ? 'none' : 'flex';

    // If a session survived a page reload (e.g. the tab was refreshed
    // while it was running), re-flip the toggle too - otherwise the
    // underlying data would keep working correctly, but the visual
    // sync/connection to the original Start/Stop buttons would silently
    // be lost on every refresh.
    if (activeLiveTimerRef && !stopwatchLinkedToToday) {
        stopwatchLinkedToToday = true;
        const toggle = document.getElementById('stopwatch-link-toggle');
        if (toggle) toggle.checked = true;
    }
    if (typeof syncStopwatchWithLiveTimer === 'function') syncStopwatchWithLiveTimer();
}

// --- BIG CALENDAR WEEK/MONTH NAV BAR ---
// The big weekly planner's visible week is driven entirely by
// selectedDateStr (see renderVisualMatrix), so shifting it by 7 days moves
// the planner one week, and shifting the month moves it faster for long
// jumps. Keeps currentDate (the small calendar's month) in sync too, so
// both calendars always agree on where you're looking.
function shiftPlannerWeek(direction) {
    const pv = plannerViewMode(); // #113 in Month / Year view the arrows move by month / year
    if (pv === 'month') return shiftPlannerMonth(direction);
    if (pv === 'year') return shiftPlannerMonth(direction * 12);
    const parts = selectedDateStr.split('-');
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + (direction * 7));
    selectedDateStr = formatDateKey(d);
    currentDate = new Date(d);
    refreshApp();
}

function shiftPlannerMonth(direction) {
    const parts = selectedDateStr.split('-');
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (plannerViewMode() === 'year' && Math.abs(direction) < 12) direction *= 12; // #113 Ctrl+arrow in Year view = year
    const want = d.getMonth() + direction;
    d.setDate(1); d.setMonth(want);
    d.setDate(Math.min(Number(parts[2]), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); // #113 no skipping months on the 31st
    selectedDateStr = formatDateKey(d);
    currentDate = new Date(d);
    refreshApp();
}

function jumpPlannerToToday() {
    const today = new Date();
    selectedDateStr = formatDateKey(today);
    currentDate = new Date(today);
    refreshApp();
}

// Collapsible filters + category legend block above the big calendar -
// closed by default so the planner doesn't feel crowded; remembered across
// visits via localStorage.
function togglePlannerHeader() {
    const panel = document.getElementById('planner-header-collapsible');
    const btn = document.getElementById('planner-header-toggle-btn');
    if (!panel) return;
    const isOpen = panel.classList.toggle('expanded');
    if (btn) btn.classList.toggle('open', isOpen);
    localStorage.setItem('plannerHeaderExpanded', isOpen ? '1' : '0');
}

// Sums logged "actual" hours per category within the current week/month —
// powers the Category Stats donut + legend.
let statsSelectedDate = formatDateKey(new Date()); // which day "Day" mode shows - defaults to today, but pickable
let statsSelectedMonth = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; })(); // which month "Month" mode shows, "YYYY-MM"
let statsSelectedWeekAnchor = formatDateKey(new Date()); // any date within the week "Week" mode shows - the week itself is derived from this (Sun-Sat), same as getWeekRangeOffset

// Same Sunday-start week convention as getWeekRangeOffset, just
// anchored to whatever date was picked instead of always today -
// picking ANY day within a week shows that whole week, exactly like
// clicking a day on a real calendar would. Pulled out on its own since
// both the actual totals AND the "Sep 1 - Sep 7" label need the same
// range.
function getCategoryStatsWeekRange() {
    const [y, m, d] = statsSelectedWeekAnchor.split('-').map(Number);
    const anchor = new Date(y, m - 1, d);
    const start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - anchor.getDay());
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
    return { start, end };
}

function getCategoryTotalsForPeriod(rangeType) {
    let start, end;
    if (rangeType === 'day') {
        const [y, m, d] = statsSelectedDate.split('-').map(Number);
        start = new Date(y, m - 1, d);
        end = new Date(y, m - 1, d, 23, 59, 59, 999);
    } else if (rangeType === 'month') {
        const [y, m] = statsSelectedMonth.split('-').map(Number);
        start = new Date(y, m - 1, 1);
        end = new Date(y, m, 0, 23, 59, 59, 999);
    } else if (rangeType === 'year') {
        start = new Date(statsSelectedYear, 0, 1);
        end = new Date(statsSelectedYear, 11, 31, 23, 59, 59, 999);
    } else if (rangeType === 'all') {
        start = new Date(1970, 0, 1); end = new Date(9999, 0, 1);
    } else {
        ({ start, end } = getCategoryStatsWeekRange());
    }
    const totals = {}, days = {};
    const beta = document.documentElement.classList.contains('beta-rail');
    const q = beta ? statsQuery : '';

    Object.keys(timeData).forEach(dateStr => {
        const parts = dateStr.split('-');
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        if (d < start || d > end) return;

        (timeData[dateStr] || []).forEach(item => {
            const type = item.type || 'actual';
            if (type !== 'actual') return;
            const cat = (item.category || 'general').toLowerCase();
            if (q && !cat.includes(q) && !(item.name || '').toLowerCase().includes(q)) return;
            totals[cat] = (totals[cat] || 0) + countedHours(item);
            (days[cat] = days[cat] || new Set()).add(dateStr);
        });
    });
    if (beta && statsMetric === 'times') {
        return Object.entries(days).map(([category, set]) => ({ category, hours: set.size, isCount: true })).sort((a, b) => b.hours - a.hours);
    }

    return Object.entries(totals)
        .map(([category, hours]) => ({ category, hours }))
        .sort((a, b) => b.hours - a.hours);
}

let statsPeriod = 'week';
// #152 look B: one Stats view - also Year / All time, a search box (category or
// words in the description) and Hours | Times (days it happened)
let statsSelectedYear = new Date().getFullYear(), statsQuery = '', statsMetric = 'hours';
function setStatsMetric(m) { statsMetric = m; renderCategoryStats(); }
function setStatsQuery(v) { statsQuery = (v || '').trim().toLowerCase(); renderCategoryStats(); }
function statsPickCategory(c) { const i = document.getElementById('stats-search'); const v = statsQuery === c.toLowerCase() ? '' : c; if (i) i.value = v; setStatsQuery(v); }

function setStatsPeriod(period) {
    statsPeriod = period;
    document.getElementById('stats-period-day')?.classList.toggle('active', period === 'day');
    document.getElementById('stats-period-week')?.classList.toggle('active', period === 'week');
    document.getElementById('stats-period-month')?.classList.toggle('active', period === 'month');
    document.getElementById('stats-period-year')?.classList.toggle('active', period === 'year');
    document.getElementById('stats-period-all')?.classList.toggle('active', period === 'all');
    renderCategoryStats();
}

function handleStatsDayPicked(value) {
    if (!value) return;
    statsSelectedDate = value;
    renderCategoryStats();
}

function handleStatsWeekPicked(value) {
    if (!value) return;
    statsSelectedWeekAnchor = value;
    renderCategoryStats();
}

function handleStatsMonthPicked(value) {
    if (!value) return;
    statsSelectedMonth = value;
    renderCategoryStats();
}

// #135 ‹ › (and ← / → keys) move Day / Week / Month back and forth
function shiftStatsPeriod(dir) {
    if (statsPeriod === 'all') return;
    if (statsPeriod === 'year') { statsSelectedYear += dir; renderCategoryStats(); return; }
    if (statsPeriod === 'month') {
        const [y, m] = statsSelectedMonth.split('-').map(Number);
        const d = new Date(y, m - 1 + dir, 1);
        statsSelectedMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    } else {
        const key = statsPeriod === 'day' ? statsSelectedDate : statsSelectedWeekAnchor;
        const [y, m, dd] = key.split('-').map(Number);
        const d = new Date(y, m - 1, dd + dir * (statsPeriod === 'day' ? 1 : 7));
        if (statsPeriod === 'day') statsSelectedDate = formatDateKey(d); else statsSelectedWeekAnchor = formatDateKey(d);
    }
    renderCategoryStats();
}
function renderCategoryStats() {
    const donut = document.getElementById('category-stats-donut');
    const legend = document.getElementById('category-stats-legend');
    if (!donut || !legend) return;

    // Shows/syncs whichever picker matches the active mode - Day, Week,
    // and Month each get an actual picker now, letting you land on any
    // specific one instead of always today/this week/this month. Week
    // uses a plain date input too (rather than the native <input
    // type="week">, which Safari doesn't support at all) - picking ANY
    // day within a week shows that whole week, same as clicking a day
    // on a real calendar would.
    const dayPicker = document.getElementById('stats-day-picker');
    const weekPicker = document.getElementById('stats-week-picker');
    const monthPicker = document.getElementById('stats-month-picker');
    if (dayPicker) {
        dayPicker.style.display = statsPeriod === 'day' ? '' : 'none';
        dayPicker.value = statsSelectedDate;
    }
    if (weekPicker) {
        weekPicker.style.display = statsPeriod === 'week' ? '' : 'none';
        weekPicker.value = statsSelectedWeekAnchor;
    }
    if (monthPicker) {
        monthPicker.style.display = statsPeriod === 'month' ? '' : 'none';
        monthPicker.value = statsSelectedMonth;
    }
    const yLab = document.getElementById('stats-year-label');
    if (yLab) { yLab.style.display = statsPeriod === 'year' || statsPeriod === 'all' ? '' : 'none'; yLab.textContent = statsPeriod === 'all' ? (currentLang === 'es' ? 'Todo el tiempo' : 'All time') : String(statsSelectedYear); }
    ['stats-prev-btn', 'stats-next-btn'].forEach(id => { const b = document.getElementById(id); if (b) b.style.visibility = statsPeriod === 'all' ? 'hidden' : ''; });
    document.querySelectorAll('#stats-metric-seg button').forEach(b => b.classList.toggle('active', b.dataset.m === statsMetric));

    const data = getCategoryTotalsForPeriod(statsPeriod);
    const totalHours = data.reduce((sum, d) => sum + d.hours, 0);
    const periodLabel = statsPeriod === 'day'
        ? new Date(statsSelectedDate + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
        : statsPeriod === 'year' ? String(statsSelectedYear)
        : statsPeriod === 'all' ? (currentLang === 'es' ? 'todo el tiempo' : 'all time')
        : statsPeriod === 'week'
        ? (() => {
            const { start, end } = getCategoryStatsWeekRange();
            return `${start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
        })()
        : (() => {
            const [y, m] = statsSelectedMonth.split('-').map(Number);
            return new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
        })();

    if (totalHours === 0) {
        donut.style.background = 'var(--input-bg)';
        donut.innerHTML = `<div class="category-stats-donut-center">0h<br><small>${t('stats.logged')}</small></div>`;
        legend.innerHTML = `<div style="color:var(--text-muted); font-size:0.85rem; padding:8px 4px;">${t('stats.nothingLogged', { period: periodLabel })}</div>`;
        return;
    }

    let cumulativePct = 0;
    const gradientStops = data.map(d => {
        const pct = (d.hours / totalHours) * 100;
        const color = getCategoryColor(d.category);
        const stop = `${color} ${cumulativePct}% ${cumulativePct + pct}%`;
        cumulativePct += pct;
        return stop;
    });

    donut.style.background = `conic-gradient(${gradientStops.join(', ')})`;
    const isCount = data[0] && data[0].isCount, es = currentLang === 'es';
    const fmtV = v => isCount ? `${v} ${es ? (v === 1 ? 'día' : 'días') : (v === 1 ? 'day' : 'days')}` : (document.documentElement.classList.contains('beta-rail') && typeof glFmt === 'function' ? glFmt(v) : `${v.toFixed(1)}h`);
    donut.innerHTML = isCount ? `<div class="category-stats-donut-center">${totalHours}<br><small>${es ? 'días' : 'days'}</small></div>` : `<div class="category-stats-donut-center">${totalHours.toFixed(1)}h<br><small>${t('stats.total')}</small></div>`;
    const maxV = data[0] ? data[0].hours : 1;

    legend.innerHTML = data.map(d => {
        const pct = ((d.hours / totalHours) * 100).toFixed(1);
        const color = getCategoryColor(d.category);
        const on = statsQuery && statsQuery === d.category.toLowerCase();
        return `
            <div class="category-stats-row${on ? ' on' : ''}" data-cat="${escapeHtml(d.category)}" style="--c:${color}; --w:${Math.max(2, Math.round(d.hours / maxV * 100))}%;" onclick="if(document.documentElement.classList.contains('beta-rail')) statsPickCategory(this.dataset.cat)">
                <div class="category-stats-pct" style="background:${color};">${pct}%</div>
                <div class="category-stats-name">${d.category}</div>
                <div class="category-stats-bar"><i></i></div>
                <div class="category-stats-hrs">${fmtV(d.hours)}</div>
            </div>
        `;
    }).join('');
}

// Collects every category name that's ever been used anywhere in the app
// (logged activities, backlog, goals, custom colors) so the mobile
// quick-pick dropdown always has the full up-to-date list.
function getAllKnownCategories() {
    const cats = new Set();
    Object.values(timeData).flat().forEach(b => {
        if (b.category) cats.add(b.category.trim().toLowerCase());
    });
    (backlogItems || []).forEach(b => {
        if (b.category) cats.add(b.category.trim().toLowerCase());
    });
    Object.keys(categoryGoals).forEach(c => cats.add(c));
    Object.keys(customCategoryColors).forEach(c => cats.add(c));
    (manualCategories || []).forEach(c => cats.add(c));
    return Array.from(cats).filter(Boolean).sort();
}

// --- CATEGORY MANAGEMENT (add / delete unused categories) ---
// manualCategories are categories the user explicitly created via the
// "+ New category…" option or the Manage Categories modal. They show up in
// every category dropdown even before they've been used anywhere, and are
// the only categories that can be deleted (deleting a category that's
// actively used by a logged block, backlog item, or goal would silently
// orphan that data, so those stay list-only with delete disabled).
let manualCategories = [];

function saveManualCategories() {
    localStorage.setItem('manualCategories', JSON.stringify(manualCategories));
}

// True if a category is referenced anywhere outside manualCategories itself.
function isCategoryInUse(catLower) {
    if (Object.values(timeData).flat().some(b => (b.category || '').trim().toLowerCase() === catLower)) return true;
    if ((backlogItems || []).some(b => (b.category || '').trim().toLowerCase() === catLower)) return true;
    if (Object.prototype.hasOwnProperty.call(categoryGoals, catLower)) return true;
    return false;
}

// Re-syncs category-driven UI after categories change anywhere (added,
// deleted, or typed fresh into any combobox). The comboboxes themselves
// (category-name, backlog-category, modal-category-name) just read
// getAllKnownCategories() fresh every time they're opened, so there's
// nothing to pre-populate for them - this just keeps the shared <datalist>
// (used by the goal/notes category fields) and the mobile picker current.
function refreshAllCategoryDropdowns() {
    const datalist = document.getElementById('category-list');
    if (datalist) {
        datalist.innerHTML = getAllKnownCategories().map(c => `<option value="${escapeHtml(c)}"></option>`).join('');
    }
}

function openCategoryManageModal() {
    const modal = document.getElementById('category-manage-modal');
    const input = document.getElementById('new-category-input');
    if (input) input.value = '';
    renderCategoryManageList();
    if (modal) modal.style.display = 'block';
}

function closeCategoryManageModal() {
    const modal = document.getElementById('category-manage-modal');
    if (modal) modal.style.display = 'none';
}

function addNewCategoryFromManageModal() {
    const input = document.getElementById('new-category-input');
    const name = (input?.value || '').trim().toLowerCase();
    if (!name) return;
    if (!manualCategories.includes(name)) {
        manualCategories.push(name);
        saveManualCategories();
    }
    if (input) input.value = '';
    renderCategoryManageList();
    refreshAllCategoryDropdowns();
}

function deleteManualCategory(name) {
    const catLower = name.trim().toLowerCase();
    if (isCategoryInUse(catLower)) return; // safety net - UI already disables this
    manualCategories = manualCategories.filter(c => c !== catLower);
    saveManualCategories();
    renderCategoryManageList();
    refreshAllCategoryDropdowns();
}

function renderCategoryManageList() {
    const list = document.getElementById('category-manage-list');
    if (!list) return;
    const categories = getAllKnownCategories();

    if (categories.length === 0) {
        list.innerHTML = '<div class="category-manage-empty">No categories yet. Add one above.</div>';
        return;
    }

    list.innerHTML = categories.map(c => {
        const inUse = isCategoryInUse(c);
        const color = getCategoryColor(c);
        return `
            <div class="category-manage-row">
                <span class="category-manage-dot" style="background:${color};"></span>
                <span class="category-manage-name">${escapeHtml(c)}</span>
                ${inUse
                    ? '<span class="category-manage-inuse">In use</span>'
                    : `<button class="category-manage-del" onclick="deleteManualCategory('${c.replace(/'/g, "\\'")}')">Delete</button>`
                }
            </div>
        `;
    }).join('');
}

document.getElementById('category-manage-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'category-manage-modal') closeCategoryManageModal();
});

// Rebuilds the mobile "quick-pick category" dropdown so it's never stale.
function renderMobileCategoryOptions() {
    const select = document.getElementById('mobile-category-select');
    if (!select) return;

    const categories = getAllKnownCategories();
    const currentVal = select.value;

    select.innerHTML = '<option value="">Select category…</option>' +
        categories.map(c => `<option value="${c}">${c}</option>`).join('') +
        '<option value="__new__">+ New category…</option>';

    if (categories.includes(currentVal)) select.value = currentVal;
}

// Wires the mobile dropdown into the real category text input (the same
// one the desktop form uses) so picking from the list is the same as typing.
function handleMobileCategorySelect(value) {
    const catInput = document.getElementById('category-name');
    if (!catInput) return;

    if (value === '__new__') {
        catInput.value = '';
        catInput.focus();
    } else if (value) {
        catInput.value = value;
    }
}

// #129 Nabu's own category picker (replaces the browser's plain list):
// colored squares, type to filter, ↑/↓ + Enter, "+ Create", delete or hide
// a category with the trash icon, and "Manage categories" at the bottom.
const CAT_PICKER_SEL = '.live-timer-category-input-el, #pcp-cat, #pci-cat, #goal-category, .category-combo-input';
const catPick = { input: null, el: null, idx: -1, items: [] };
function hiddenPickerCats() { try { return JSON.parse(localStorage.getItem('nabuHiddenCats') || '[]'); } catch (_) { return []; } }
function setHiddenPickerCats(a) { try { localStorage.setItem('nabuHiddenCats', JSON.stringify(a)); } catch (_) {} }
function closeCatPicker() { if (catPick.el) catPick.el.style.display = 'none'; catPick.input = null; catPick.idx = -1; }
function openCatPicker(input, showAll) {
    if (!input) return;
    if (!catPick.el) {
        const el = document.createElement('div');
        el.id = 'cat-picker'; el.className = 'cat-picker';
        el.addEventListener('mousedown', e => e.preventDefault()); // keep typing focus in the field
        el.addEventListener('pointerdown', e => { if (e.target.closest('.cp-head')) { e.preventDefault(); const inp = catPick.input; closeCatPicker(); if (inp) inp.blur(); } }); // #204 tap the header to close (phone)
        el.addEventListener('click', e => {
            const del = e.target.closest('.cp-del');
            if (del) { e.stopPropagation(); catPickerDelete(del.dataset.c); return; }
            if (e.target.closest('.cp-manage')) { closeCatPicker(); if (typeof openCategoryManageModal === 'function') openCategoryManageModal(); return; }
            const row = e.target.closest('.cp-row');
            if (row) pickCatPicker(+row.dataset.i);
        });
        document.body.appendChild(el);
        catPick.el = el;
    }
    catPick.input = input;
    catPick.idx = -1;
    renderCatPicker(showAll);
}
function renderCatPicker(showAll) {
    const input = catPick.input, el = catPick.el;
    if (!input || !el) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const q = showAll ? '' : (input.value || '').trim().toLowerCase();
    const hidden = hiddenPickerCats();
    const cats = getAllKnownCategories().filter(c => !hidden.includes(c) || c === q);
    const matches = q ? cats.filter(c => c.includes(q)).sort((a, b) => (b.startsWith(q) - a.startsWith(q)) || a.localeCompare(b)) : cats;
    catPick.items = [];
    matches.forEach(c => catPick.items.push({ c }));
    if (q && !getAllKnownCategories().includes(q)) catPick.items.push({ c: q, isNew: true });
    const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const hl = c => { if (!q) return esc(c); const i = c.indexOf(q); return i < 0 ? esc(c) : esc(c.slice(0, i)) + '<b>' + esc(c.slice(i, i + q.length)) + '</b>' + esc(c.slice(i + q.length)); };
    const trash = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
    el.innerHTML = `<div class="cp-head">${q ? (es ? 'Resultados' : 'Results') : (es ? 'Categorías' : 'Categories')}<span>${matches.length}</span></div><div class="cp-list">`
        + (catPick.items.length ? catPick.items.map((it, i) => it.isNew
            ? `<div class="cp-row cp-new${i === catPick.idx ? ' active' : ''}" data-i="${i}"><span class="cp-plus">+</span>${es ? 'Crear' : 'Create'} “${esc(it.c)}”</div>`
            : `<div class="cp-row${i === catPick.idx ? ' active' : ''}" data-i="${i}"><span class="cp-sq" style="background:${getCategoryColor(it.c)}"></span><span class="cp-name">${hl(it.c)}</span><button type="button" class="cp-del" data-c="${esc(it.c)}" title="${es ? 'Eliminar de la lista' : 'Remove from the list'}">${trash}</button></div>`).join('')
            : `<div class="cp-empty">${es ? 'Escribe un nombre para crear una categoría' : 'Type a name to create a category'}</div>`)
        + `</div><button type="button" class="cp-manage">${es ? 'Administrar categorías…' : 'Manage categories…'}${hidden.length ? ` <span>· ${hidden.length} ${es ? 'ocultas' : 'hidden'}</span>` : ''}</button>`;
    el.style.display = 'flex';
    positionCatPicker();
    const act = el.querySelector('.cp-row.active'); if (act) act.scrollIntoView({ block: 'nearest' });
}
function positionCatPicker() {
    const input = catPick.input, el = catPick.el;
    if (!input || !el) return;
    const r = input.getBoundingClientRect();
    const w = Math.max(r.width, 180);
    el.style.width = w + 'px';
    el.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    const below = window.innerHeight - r.bottom - 12, above = r.top - 12;
    const h = Math.min(360, el.scrollHeight);
    if (below >= Math.min(h, 220) || below >= above) { el.style.top = (r.bottom + 4) + 'px'; el.style.bottom = 'auto'; el.style.maxHeight = Math.min(340, Math.max(160, below)) + 'px'; }
    else { el.style.top = 'auto'; el.style.bottom = (window.innerHeight - r.top + 4) + 'px'; el.style.maxHeight = Math.min(340, Math.max(160, above)) + 'px'; }
}
function pickCatPicker(i) {
    const it = catPick.items[i], input = catPick.input;
    if (!it || !input) return;
    input.value = it.c;
    if (!manualCategories.includes(it.c) && !getAllKnownCategories().includes(it.c)) { manualCategories.push(it.c); saveManualCategories(); refreshAllCategoryDropdowns(); }
    const hidden = hiddenPickerCats(); if (hidden.includes(it.c)) setHiddenPickerCats(hidden.filter(x => x !== it.c));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    closeCatPicker();
    if (input.id === 'board-add-category') { const n = document.getElementById('board-add-name'); if (n) n.focus(); } // #204
}
function catPickerDelete(c) {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    if (isCategoryInUse(c)) {
        if (!confirm(es ? `"${c}" tiene actividades guardadas.\n\n¿Ocultarla de esta lista? Tus actividades NO se borran y puedes volver a usarla escribiéndola.` : `"${c}" has saved activities.\n\nHide it from this list? Your activities are NOT deleted and you can use it again by typing it.`)) return;
        const h = hiddenPickerCats(); if (!h.includes(c)) { h.push(c); setHiddenPickerCats(h); }
    } else {
        if (!confirm(es ? `¿Eliminar la categoría "${c}"?` : `Delete the category "${c}"?`)) return;
        manualCategories = manualCategories.filter(x => x !== c); saveManualCategories();
        if (customCategoryColors[c]) { delete customCategoryColors[c]; saveCustomCategoryColors(); }
        refreshAllCategoryDropdowns();
    }
    const keep = catPick.input;
    if (keep) { catPick.input = keep; renderCatPicker(!keep.value); keep.focus(); }
}
document.addEventListener('focusin', e => { const t = e.target; if (t && t.matches && t.matches(CAT_PICKER_SEL)) { t.setAttribute('autocomplete', 'off'); openCatPicker(t, !t.value); } });
document.addEventListener('input', e => { const t = e.target; if (t && t.matches && t.matches(CAT_PICKER_SEL)) { catPick.input = t; catPick.idx = -1; if (!catPick.el) openCatPicker(t); else renderCatPicker(false); } });
document.addEventListener('focusout', e => { if (catPick.input && e.target === catPick.input) setTimeout(() => { if (document.activeElement !== catPick.input) closeCatPicker(); }, 120); });
document.addEventListener('keydown', e => {
    if (!catPick.input || e.target !== catPick.input || !catPick.el || catPick.el.style.display === 'none') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const n = catPick.items.length; if (!n) return;
        catPick.idx = e.key === 'ArrowDown' ? (catPick.idx + 1) % n : (catPick.idx <= 0 ? n - 1 : catPick.idx - 1);
        const keep = catPick.idx; renderCatPicker(!catPick.input.value); catPick.idx = keep;
        catPick.el.querySelectorAll('.cp-row').forEach(r => r.classList.toggle('active', +r.dataset.i === keep));
        const act = catPick.el.querySelector('.cp-row.active'); if (act) act.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && catPick.idx >= 0) {
        e.preventDefault(); e.stopImmediatePropagation(); pickCatPicker(catPick.idx);
    } else if (e.key === 'Escape') { closeCatPicker(); }
    else if (e.key === 'Enter') closeCatPicker();
}, true);
window.addEventListener('resize', () => { if (catPick.input) positionCatPicker(); });
window.addEventListener('scroll', () => { if (catPick.input) positionCatPicker(); }, true);

// --- CATEGORY COMBOBOX (shared by every "Category" field) ---
// Type a letter and matching categories show up live; leaving it empty (or
// clicking the ▾ arrow) lists every known category so you never have to type
// at all. Works identically for the desktop log form (category-name), the
// Backlog add form (backlog-category), and the calendar quick-add/edit
// modal (modal-category-name) - each just needs a matching
// "<inputId>-combo-list" div next to it in the HTML.
function getCategoryComboEls(inputId) {
    return {
        input: document.getElementById(inputId),
        list: document.getElementById(inputId + '-combo-list')
    };
}

function showCategoryCombo(inputId, forceShowAll) {
    const { input, list } = getCategoryComboEls(inputId);
    if (input) { openCatPicker(input, forceShowAll || !input.value); return; } // #129
    if (!input || !list) return;

    const query = forceShowAll ? '' : input.value.trim().toLowerCase();
    const categories = getAllKnownCategories();
    const matches = query ? categories.filter(c => c.includes(query)) : categories;

    if (matches.length === 0) {
        list.innerHTML = query
            ? `<div class="category-combo-item category-combo-item-new" onmousedown="selectCategoryCombo('${inputId}', '${query.replace(/'/g, "\\'")}')">➕ Use "${escapeHtml(query)}"</div>`
            : `<div class="category-combo-empty">No categories yet - just type a name to create one.</div>`;
        list.classList.add('open');
        return;
    }

    list.innerHTML = matches.map(c =>
        `<div class="category-combo-item" onmousedown="selectCategoryCombo('${inputId}', '${c.replace(/'/g, "\\'")}')">${escapeHtml(c)}</div>`
    ).join('');
    list.classList.add('open');
}

function selectCategoryCombo(inputId, value) {
    const { input, list } = getCategoryComboEls(inputId);
    if (input) input.value = value;
    if (list) {
        list.classList.remove('open');
        list.innerHTML = '';
    }
    if (!manualCategories.includes(value) && !getAllKnownCategories().includes(value)) {
        manualCategories.push(value);
        saveManualCategories();
    }
}

// Arrow-button click: toggles the dropdown, always showing every category
// (ignoring whatever's currently typed) so clicking the arrow is a reliable
// "show me everything" action even if you'd typed a filter first.
function toggleCategoryCombo(inputId) {
    const ci = document.getElementById(inputId); // #129
    if (ci) { if (catPick.input === ci && catPick.el && catPick.el.style.display !== 'none') closeCatPicker(); else { ci.focus(); openCatPicker(ci, true); } return; }
    const { list } = getCategoryComboEls(inputId);
    if (!list) return;

    if (list.classList.contains('open')) {
        list.classList.remove('open');
        list.innerHTML = '';
    } else {
        showCategoryCombo(inputId, true);
    }
}

document.addEventListener('click', (e) => {
    document.querySelectorAll('.category-combo-list.open').forEach(list => {
        const wrap = list.closest('.category-combo-wrap');
        if (wrap && !wrap.contains(e.target)) {
            list.classList.remove('open');
            list.innerHTML = '';
        }
    });
});

// --- FORM MODES & PLANNED / ACTUAL TOGGLES ---
function setMode(mode) {
    inputMode = mode;
    document.getElementById('mode-simple')?.classList.toggle('active', mode === 'simple');
    document.getElementById('mode-exact')?.classList.toggle('active', mode === 'exact');
    document.getElementById('hours-field-group').style.display = mode === 'simple' ? 'flex' : 'none';
    document.getElementById('end-time-field-group').style.display = mode === 'exact' ? 'flex' : 'none';
    // Hours mode has no separate "which time slot" step - re-suggest the
    // next open slot as Start Time so it's ready to go, still editable
    // if that's not actually the one wanted.
    if (mode === 'simple') refreshCardStartTimeSuggestion();
}

// Suggests the next open slot today as a starting point for Start Time
// (Hours mode on the card) - called on load and whenever Hours mode is
// switched into, so the field is never stale, but never touched again
// after that so it doesn't fight with something already typed in.
function refreshCardStartTimeSuggestion() {
    const startInput = document.getElementById('start-time');
    if (!startInput) return;
    const h = getNextAvailableHour(selectedDateStr);
    startInput.value = `${String(h).padStart(2, '0')}:00`;
}

function setEntryType(type) {
    if (type === 'note') { type = 'actual'; defaultEntryUntimed = true; updateCountHoursBtn('type-count-hours', true); }
    defaultEntryType = type;
    document.getElementById('type-projected')?.classList.toggle('active', type === 'projected');
    document.getElementById('type-actual')?.classList.toggle('active', type === 'actual');
    document.getElementById('type-note')?.classList.toggle('active', type === 'note');
}

function setModalType(type) {
    if (type === 'note') { type = 'actual'; setModalUntimed(true); }
    modalEntryType = type;
    document.getElementById('modal-type-projected')?.classList.toggle('active', type === 'projected');
    document.getElementById('modal-type-actual')?.classList.toggle('active', type === 'actual');
    document.getElementById('modal-type-note')?.classList.toggle('active', type === 'note');
    if (typeof updateModalCommitBtn === 'function') updateModalCommitBtn();
}

// Mirrors setMode() for the main Log Time card, but for the popup
// modal: Hours mode swaps the End Time field for a plain "how many
// hours" field (Start Time stays put as the anchor either way) so you
// can type "3" instead of picking an exact end clock time - see
// submitQuickAddModal() for where that gets turned back into an end
// time right before saving.
let modalTimeMode = 'exact';
function setModalTimeMode(mode) {
    modalTimeMode = mode;
    document.getElementById('modal-mode-hours')?.classList.toggle('active', mode === 'hours');
    document.getElementById('modal-mode-exact')?.classList.toggle('active', mode === 'exact');
    const endGroup = document.getElementById('modal-end-time-group');
    const hoursGroup = document.getElementById('modal-hours-group');
    if (endGroup) endGroup.style.display = mode === 'exact' ? 'flex' : 'none';
    if (hoursGroup) hoursGroup.style.display = mode === 'hours' ? 'flex' : 'none';
}

function addTimeBlock() {
    const catInput = document.getElementById('category-name');
    const actInput = document.getElementById('activity-name');
    const category = catInput.value.trim() || 'General';
    const name = actInput.value.trim();

    const startVal = document.getElementById('start-time').value || '09:00';
    let endVal;

    if (inputMode === 'simple') {
        const durHours = parseFloat(document.getElementById('duration-hours').value) || 1;
        const [sH, sM] = startVal.split(':').map(Number);
        const totalMins = Math.min(24 * 60 - 1, (sH * 60 + sM) + Math.round(durHours * 60));
        endVal = `${String(Math.floor(totalMins / 60)).padStart(2, '0')}:${String(totalMins % 60).padStart(2, '0')}`;
    } else {
        endVal = document.getElementById('end-time').value || '11:00';
    }

    const [sH, sM] = startVal.split(':').map(Number);
    const [eH, eM] = endVal.split(':').map(Number);
    const hours = Math.max(0.25, (eH + eM / 60) - (sH + sM / 60));
    const timeRange = `${startVal} to ${endVal}`;

    if (!timeData[selectedDateStr]) timeData[selectedDateStr] = [];
    timeData[selectedDateStr].push({
        category,
        name,
        hours,
        timeRange,
        type: defaultEntryType,
        ...(defaultEntryUntimed ? { untimed: true } : {})
    });

    saveData();
    catInput.value = '';
    actInput.value = '';
    const mobileSelect = document.getElementById('mobile-category-select');
    if (mobileSelect) mobileSelect.value = '';
    refreshApp();
    if (inputMode === 'simple') refreshCardStartTimeSuggestion();
}

// --- PLANE FILTER CONTROL ---
function setPlaneFilter(plane) {
    activePlaneFilter = plane;
    document.querySelectorAll('.plane-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`plane-${plane}`)?.classList.add('active');
    renderVisualMatrix();
}

// --- THEME SWITCHER LOGIC ---
const THEME_ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>';
const THEME_ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';

// --- HEADER HAMBURGER MENU (mobile) ---
// On phones, the row of action buttons (Home/Save/Account/Theme/
// Dropbox) collapses behind a single hamburger button instead of
// always taking up its own strip of vertical space - freeing that
// space up for the Chronometer and Today strip below it. Desktop is
// unaffected (the button itself is hidden there via CSS, and the row
// stays visible as it always has).
function toggleHeaderMenu() {
    const wrap = document.getElementById('header-actions-wrap');
    const backdrop = document.getElementById('header-menu-backdrop');
    const btn = document.getElementById('header-menu-btn');
    if (!wrap) return;
    const opening = !wrap.classList.contains('open');
    wrap.classList.toggle('open', opening);
    if (backdrop) backdrop.classList.toggle('visible', opening);
    if (btn) btn.classList.toggle('open', opening);
}

function closeHeaderMenu() {
    const wrap = document.getElementById('header-actions-wrap');
    const backdrop = document.getElementById('header-menu-backdrop');
    const btn = document.getElementById('header-menu-btn');
    if (wrap) wrap.classList.remove('open');
    if (backdrop) backdrop.classList.remove('visible');
    if (btn) btn.classList.remove('open');
}
(function setupHeaderMenuAutoClose() {
    const wrap = document.getElementById('header-actions-wrap');
    if (!wrap) return;
    wrap.addEventListener('click', (e) => {
        if (e.target.closest('.theme-toggle-btn')) {
            setTimeout(closeHeaderMenu, 150); // small delay so the actual click (e.g. theme swap) visibly registers first
        }
    });
})();

function toggleTheme() {
    document.documentElement.classList.toggle('light-theme');
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    // Inverted from what the class name suggests - see the CSS comment
    // on body.light-theme for why. isLight here actually means "the
    // dark view is showing", so the icon shown is what you'd get by
    // clicking again: sun (go light) while dark is showing, moon (go
    // dark) while light is showing.
    document.getElementById('theme-icon').innerHTML = isLight ? THEME_ICON_SUN : THEME_ICON_MOON;
    document.getElementById('theme-text').innerText = 'Theme';
    localStorage.setItem('themePreference', isLight ? 'light' : 'dark');
}

if (localStorage.getItem('themePreference') === 'light') {
    toggleTheme();
}

// --- STOPWATCH <-> LIVE TIMER SYNC ---
// The original Chronometer (Start/Split/Stop/Reset) used to be
// completely disconnected from the rest of the app - pressing Start
// counted time with nothing to show for it once you stopped. The
// toggle switch above it links it to the same real activity-logging
// system the Live Timer bars (see the two copies of .live-timer-bar -
// one here, one above the Today strip) already use. Every one of these
// three controls just reflects the one shared activeLiveTimerRef - not
// three independent counters that happen to look similar - so starting
// any of them starts all of them, pausing any pauses all of them.
let stopwatchLinkedToToday = false;

function setStopwatchLinkedToToday(isChecked) {
    stopwatchLinkedToToday = isChecked;
    setTimeout(() => { if (typeof updateChronoLabels === 'function') updateChronoLabels(); }, 0); // #162
    renderLiveTimerWidget();
    if (typeof layoutTimerPageForMobile === 'function') layoutTimerPageForMobile();
}

// Called from beginLiveTimer()/pauseResumeLiveTimer()/finishLiveTimer()
// - this is what makes the sync bidirectional: regardless of whether a
// session was started/paused/finished via the original chronometer's
// own buttons or either Live Timer bar's own buttons, all three of
// those functions call this afterward, so the original chronometer's
// display and button states always end up matching reality.
function syncStopwatchWithLiveTimer() {
    if (!startBtn || !stopBtn || !splitBtn) return;
    setTimeout(updateChronoLabels, 0); // #162

    if (!activeLiveTimerRef) {
        // No active session. If the toggle is on, reset back to a
        // clean idle state. If it's off, leave the display completely
        // alone - this function has no business touching a plain
        // stopwatch someone's using on its own with the toggle off.
        if (stopwatchLinkedToToday) {
            clearInterval(timerInterval);
            elapsedTime = 0;
            if (stopwatchDisplay) stopwatchDisplay.innerHTML = swDisplayHTML(0);
            startBtn.disabled = false; stopBtn.disabled = true; splitBtn.disabled = true;
        }
        return;
    }

    const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    if (!block || !block.liveTimer) return;

    const isRunning = !!block.liveTimer.runningSince;
    startBtn.disabled = isRunning;
    stopBtn.disabled = !isRunning;
    splitBtn.disabled = !isRunning;

    // Keep the numeric display exact - driven by the live timer's own
    // elapsed calculation every tick (see the shared setInterval below),
    // not the stopwatch's own independent counter, so the two can never
    // drift apart even by a fraction of a second.
    elapsedTime = block.liveTimer.accumulatedMs + (block.liveTimer.runningSince ? Date.now() - block.liveTimer.runningSince : 0);
    if (stopwatchDisplay) stopwatchDisplay.innerHTML = swDisplayHTML(elapsedTime);
    updateChronoLabels();
}

// --- STOPWATCH LOGIC ---
let startTime = 0, elapsedTime = 0, timerInterval;
let lastSplitTime = 0, splitCount = 0;

const stopwatchDisplay = document.getElementById('stopwatch-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const splitBtn = document.getElementById('split-btn');
const splitContainer = document.getElementById('split-container');
const splitLog = document.getElementById('split-log');

// #168 the chronometer display: hours and hundredths in their own spans, so
// look B can show it big and calm (31:46) while the classic look stays 00:31:46.93
function swDisplayHTML(time) {
    const full = timeToString(time), hh = Math.floor(time / 3600000);
    return `<span class="sw-h${hh ? '' : ' sw-zero'}">${full.slice(0, 3)}</span>${full.slice(3, 8)}<span class="sw-cs">${full.slice(8)}</span>`;
}
function timeToString(time) {
    let hh = Math.floor(time / 3600000), mm = Math.floor((time % 3600000) / 60000), ss = Math.floor((time % 60000) / 1000), ms = Math.floor((time % 1000) / 10);
    return `${hh.toString().padStart(2,"0")}:${mm.toString().padStart(2,"0")}:${ss.toString().padStart(2,"0")}.${ms.toString().padStart(2,"0")}`;
}

if (startBtn) {
    startBtn.addEventListener('click', () => {
        // Toggle is on and nothing's already running - this press
        // creates a real logged activity, not just a plain count.
        // Category/notes come from whichever Live Timer bar has
        // something typed in it (there are two, one here and one above
        // the Today strip) - "General" if neither does, so this is
        // never blocked on filling in a field first. beginLiveTimer()
        // itself calls syncStopwatchWithLiveTimer() once the session
        // exists, which sets elapsedTime/display/button-state correctly
        // - no need to also start the plain internal interval below in
        // this path.
        if (stopwatchLinkedToToday && !activeLiveTimerRef) {
            const catInput = [...document.querySelectorAll('.live-timer-category-input-el')].find(el => el.value.trim());
            const notesInput = [...document.querySelectorAll('.live-timer-notes-input-el')].find(el => el.value.trim());
            const category = (catInput && catInput.value.trim()) || 'General';
            const name = (notesInput && notesInput.value.trim()) || '';
            const now = new Date();
            beginLiveTimer(formatDateKey(now), now.getHours(), now.getMinutes(), category, name);
            document.querySelectorAll('.live-timer-category-input-el, .live-timer-notes-input-el').forEach(el => el.value = '');
            return;
        }
        // Toggle is on and a session is already running (e.g. started
        // from one of the Live Timer bars) - resume it rather than
        // starting a second, competing count.
        if (stopwatchLinkedToToday && activeLiveTimerRef) {
            const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
            if (block && block.liveTimer && !block.liveTimer.runningSince) pauseResumeLiveTimer();
            return;
        }

        // Toggle is off - behaves exactly like the original plain
        // stopwatch always did, no activity logging involved.
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => { 
            elapsedTime = Date.now() - startTime; 
            if (stopwatchDisplay) stopwatchDisplay.innerHTML = swDisplayHTML(elapsedTime); 
        }, 10);
        startBtn.disabled = true; stopBtn.disabled = false; splitBtn.disabled = false;
    });
}

if (stopBtn) {
    stopBtn.addEventListener('click', () => { 
        clearInterval(timerInterval); 
        startBtn.disabled = false; stopBtn.disabled = true; splitBtn.disabled = true;

        // Linked and a session is actively running - Stop pauses it
        // (not finishes it), same as the Live Timer bar's own Pause
        // button, so it can still be resumed later rather than closed
        // out for good.
        if (stopwatchLinkedToToday && activeLiveTimerRef) {
            const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
            if (block && block.liveTimer && block.liveTimer.runningSince) pauseResumeLiveTimer();
        }
    });
}

if (splitBtn) {
    splitBtn.addEventListener('click', () => {
        splitCount++;
        if (splitContainer) splitContainer.style.display = 'block';
        let currentTotal = elapsedTime;
        let currentSplit = currentTotal - lastSplitTime;
        lastSplitTime = currentTotal;

        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${splitCount}</td>
            <td style="color: var(--accent);">${timeToString(currentSplit)}</td>
            <td>${timeToString(currentTotal)}</td>
        `;
        if (splitLog) splitLog.insertBefore(tr, splitLog.firstChild); 
        if (splitContainer) splitContainer.scrollTop = 0; // newest split is on top - keep it in view
        const timerWrap = document.getElementById('timer-page-flex-wrap');
        if (timerWrap) {
            timerWrap.classList.add('has-splits');
            layoutTimerPageForMobile(); // grows the Chronometer by one row (up to 10)
        }
    });
}

const resetBtn = document.getElementById('reset-btn');
if (resetBtn) {
    resetBtn.addEventListener('click', () => { 
        clearInterval(timerInterval); 
        if (stopwatchDisplay) stopwatchDisplay.innerHTML = swDisplayHTML(0); 
        elapsedTime = 0; lastSplitTime = 0; splitCount = 0;
        if (splitLog) splitLog.innerHTML = '';
        if (splitContainer) splitContainer.style.display = 'none';
        const timerWrapReset = document.getElementById('timer-page-flex-wrap');
        if (timerWrapReset && timerWrapReset.classList.contains('has-splits')) {
            timerWrapReset.classList.remove('has-splits');
            layoutTimerPageForMobile();
        }
        startBtn.disabled = false; stopBtn.disabled = true; splitBtn.disabled = true;

        // Linked and there's an active session (running or paused) -
        // Reset means "I'm actually done", so this finalizes and logs
        // the activity for real, same as pressing Finish on the Live
        // Timer bar would.
        if (stopwatchLinkedToToday && activeLiveTimerRef) {
            // #127 Reset on a session started from a planned block (or one
            // that ran under a minute) cancels it: nothing is logged and the
            // plan goes back to 0%.
            const lb = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
            const ms = lb && lb.liveTimer ? (lb.liveTimer.accumulatedMs || 0) + (lb.liveTimer.runningSince ? Date.now() - lb.liveTimer.runningSince : 0) : 0;
            if (lb && (lb.planId || ms < 60000)) cancelLiveTimer();
            else finishLiveTimer();
        }
    });
}

// --- UTILITIES ---
function formatDateKey(date) { 
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; 
}

// --- UNDO / REDO (Ctrl+Z / Ctrl+Shift+Z) ---
// Snapshots the on-disk state of timeData + backlogItems right before it
// gets overwritten, so any add/delete/move/paste on the calendar can be
// undone. Captured inside saveData()/saveBacklogItems() themselves so every
// existing call site gets undo support automatically.
let undoStack = [];
let redoStack = [];
const MAX_UNDO_STEPS = 50;

function pushUndoSnapshot() {
    undoStack.push({
        timeData: localStorage.getItem('flexibleTimeData'),
        backlogItems: localStorage.getItem('backlogItems')
    });
    if (undoStack.length > MAX_UNDO_STEPS) undoStack.shift();
    redoStack = [];
    updateGlobalUndoBtn();
}

function applySnapshot(snapshot) {
    if (snapshot.timeData !== null) {
        timeData = JSON.parse(snapshot.timeData);
        localStorage.setItem('flexibleTimeData', snapshot.timeData);
    } else {
        timeData = {};
        localStorage.removeItem('flexibleTimeData');
    }

    if (snapshot.backlogItems !== null) {
        backlogItems = JSON.parse(snapshot.backlogItems);
        localStorage.setItem('backlogItems', snapshot.backlogItems);
    } else {
        backlogItems = [];
        localStorage.removeItem('backlogItems');
    }

    selectedBlockReference = null;
    selectedBacklogId = null;
    refreshApp();
}

function undoLastAction() {
    if (undoStack.length === 0) return;
    const prevSnapshot = undoStack.pop();
    redoStack.push({
        timeData: localStorage.getItem('flexibleTimeData'),
        backlogItems: localStorage.getItem('backlogItems')
    });
    applySnapshot(prevSnapshot);
    updateGlobalUndoBtn();
}

function redoLastAction() {
    if (redoStack.length === 0) return;
    const nextSnapshot = redoStack.pop();
    undoStack.push({
        timeData: localStorage.getItem('flexibleTimeData'),
        backlogItems: localStorage.getItem('backlogItems')
    });
    applySnapshot(nextSnapshot);
    updateGlobalUndoBtn();
}

// One floating save/undo/redo group everywhere - including Notes now,
// which used to have its own separate, always-visible undo/redo pair
// in its own toolbar instead. This button now routes to whichever
// undo/redo actually applies: the Notes-specific stack (notesUndoStack/
// notesRedoStack) whenever a note is open, or the calendar/backlog
// stack (undoStack/redoStack, same as desktop Ctrl+Z) otherwise - see
// isNotesUndoContextActive()/handleGlobalUndoClick()/
// handleGlobalRedoClick() below. Called after every snapshot push/undo/
// redo (either kind), and once on load/tab-switch from
// setMobileSection() so it's correct as soon as the page opens.
function isNotesUndoContextActive() {
    return !!currentNoteId;
}
function handleGlobalUndoClick() {
    if (isNotesUndoContextActive()) undoNoteAction();
    else undoLastAction();
}
function handleGlobalRedoClick() {
    if (isNotesUndoContextActive()) redoNoteAction();
    else redoLastAction();
}
function updateGlobalUndoBtn() {
    const wrap = document.getElementById('mobile-global-undo');
    if (!wrap) return;
    // On phone, a note's own toolbar floats at the same bottom corner as
    // this group - raised out of the way there so the two don't overlap
    // (see .raised-for-notes). Harmless on desktop, where that toolbar
    // isn't fixed-positioned in the first place.
    wrap.classList.toggle('raised-for-notes', currentMobileSection === 'notes');
    const undoBtn = document.getElementById('mobile-global-undo-btn');
    const redoBtn = document.getElementById('mobile-global-redo-btn');
    if (isNotesUndoContextActive()) {
        if (undoBtn) undoBtn.disabled = notesUndoStack.length === 0;
        if (redoBtn) redoBtn.disabled = notesRedoStack.length === 0;
    } else {
        if (undoBtn) undoBtn.disabled = undoStack.length === 0;
        if (redoBtn) redoBtn.disabled = redoStack.length === 0;
    }
}

function saveData() {
    pushUndoSnapshot();
    localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
    queueCloudSync();
}

function getNextAvailableHour(dateStr) {
    const existing = timeData[dateStr] || [];
    let maxHour = 9;

    existing.forEach(item => {
        if (item.timeRange) {
            const parts = item.timeRange.split(' to ');
            if (parts.length === 2) {
                const endH = parseInt(parts[1].split(':')[0], 10);
                if (endH > maxHour) maxHour = endH;
            }
        }
    });

    return Math.min(23, maxHour);
}

// --- MINI CALENDAR RENDER ---
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const title = document.getElementById('month-year-title');
    if (!grid || !title) return;

    grid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthName = t(`months.${month}`);
    title.innerText = `${monthName.charAt(0).toUpperCase()}${monthName.slice(1)} ${year}`;

    for (let d = 0; d < 7; d++) {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'weekday';
        dayHeader.innerText = t(`weekdays.${d}`);
        grid.appendChild(dayHeader);
    }

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDayIndex; i++) {
        grid.appendChild(document.createElement('div'));
    }

    for (let day = 1; day <= totalDays; day++) {
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEl = document.createElement('div');
        dayEl.className = 'day';

        const dayNumEl = document.createElement('div');
        dayNumEl.className = 'day-number';
        dayNumEl.innerText = day;
        dayEl.appendChild(dayNumEl);

        if (dateKey === selectedDateStr) dayEl.classList.add('selected');

        const dayBlocks = timeData[dateKey] || [];
        const actualHrs = dayBlocks
            .filter(b => (b.type || 'actual') === 'actual')
            .reduce((sum, b) => sum + countedHours(b), 0);

        if (dayBlocks.length > 0) dayEl.classList.add('has-data');

        if (actualHrs > 0) {
            const totalEl = document.createElement('div');
            totalEl.className = 'day-total';
            totalEl.innerText = `${Number(actualHrs.toFixed(1))}h`;
            dayEl.appendChild(totalEl);
        }

        dayEl.onclick = () => {
            selectedDateStr = dateKey;
            refreshApp();
            
            // On mobile devices, open the full-screen daily drawer
            // #161 look B on the phone shows the day panel right under the calendar (like the laptop) instead of the pop-up
            if (window.innerWidth < 900 && !(document.documentElement.classList.contains('beta-rail') && window.innerWidth <= 768)) {
                openMobileDailyModal(dateKey);
            }
        };

        grid.appendChild(dayEl);
    }
    if (typeof renderRailCal === 'function') renderRailCal(); // #209
}

document.getElementById('prev-month')?.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById('next-month')?.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Builds a single "Example" card shown whenever a day has nothing logged
// yet. It's styled and shaped exactly like a real time-block card so it
// teaches the format at a glance, but it's dashed, muted, tagged "Example",
// and has no click/delete handlers wired up - it's not real data and can
// never be mistaken for or accidentally interacted with as if it were.
function buildExampleActivityCard() {
    const card = document.createElement('div');
    card.className = 'time-block example-block';
    card.innerHTML = `
        <div class="time-block-pill">2h</div>
        <div class="time-block-info">
            <div class="time-block-top">
                <strong class="time-block-cat">Coding</strong>
                <span class="example-badge">Example</span>
            </div>
            <div class="time-block-desc">Worked on the website homepage</div>
        </div>
        <div class="time-block-side">
            <span class="time-block-time">09:00 to 11:00</span>
        </div>
    `;
    return card;
}

// --- DAY SCHEDULE STACK ---
// #120/#121 Summary page (look B): what you did inside your activities, for a
// day, week, month or year. Descriptions are optional - an empty session
// keeps the last topic you wrote for that category, so "By topic" can show
// e.g. "Chapter 1: 12 sessions, 14h, Dec 1-9" even if you wrote it once.
function sumPeriod() { try { const v = localStorage.getItem('nabuSumPeriod'); return ['day', 'week', 'month', 'year'].includes(v) ? v : 'day'; } catch (_) { return 'day'; } }
function sumMode() { try { const v = localStorage.getItem('nabuSumMode'); return ['all', 'text', 'topic'].includes(v) ? v : 'all'; } catch (_) { return 'all'; } }
function setSumPeriod(v) { try { localStorage.setItem('nabuSumPeriod', v); } catch (_) {} renderDayJournal(); }
function setSumMode(v) { try { localStorage.setItem('nabuSumMode', v); } catch (_) {} renderDayJournal(); }
function shiftSumPeriod(dir) {
    const p = selectedDateStr.split('-'); const d = new Date(p[0], p[1] - 1, p[2]);
    const per = sumPeriod();
    if (per === 'day') d.setDate(d.getDate() + dir);
    else if (per === 'week') d.setDate(d.getDate() + 7 * dir);
    else { d.setDate(1); d.setMonth(d.getMonth() + (per === 'year' ? 12 : 1) * dir); }
    selectedDateStr = formatDateKey(d); currentDate = new Date(d);
    refreshApp();
}
// #147 summary categories: fold the tile panel, and search to see only what you need
let djPillQuery = '';
function djPillsFolded() { try { return localStorage.getItem('nabuSumPillsFolded') === '1'; } catch (_) { return false; } }
function toggleDjPillsFold() { try { localStorage.setItem('nabuSumPillsFolded', djPillsFolded() ? '0' : '1'); } catch (_) {} renderDayJournal(); }
function filterDjPills(v, root) {
    djPillQuery = v || '';
    const box = root || document.getElementById('day-journal-head'); if (!box) return;
    const q = djPillQuery.trim().toLowerCase(); let n = 0;
    box.querySelectorAll('.dj-pill').forEach(b => { const ok = !q || b.dataset.n.includes(q); b.style.display = ok ? '' : 'none'; if (ok) n++; });
    const none = box.querySelector('.dj-pills-none'); if (none) none.style.display = n ? 'none' : '';
    const wrap = box.querySelector('.dj-pills-wrap');
    if (q && wrap && wrap.classList.contains('folded')) wrap.classList.remove('folded'); // typing opens the panel
}
function setSumSort(v) { try { localStorage.setItem('nabuSumSort', v); } catch (_) {} renderDayJournal(); }
function setSumCategory(cat) {
    const f = document.getElementById('day-category-filter');
    if (!f) return;
    f.value = f.value.trim().toLowerCase() === cat.toLowerCase() ? '' : cat;
    renderDayScheduleStack();
}
function renderDayJournal() {
    const box = document.getElementById('day-journal');
    if (!box) return;
    const headOld = document.getElementById('day-journal-head');
    if (!document.documentElement.classList.contains('beta-rail')) { box.innerHTML = ''; if (headOld) headOld.innerHTML = ''; return; }
    if (box.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA') return; // never redraw while you type
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const per = sumPeriod(), mode = sumMode();
    const p = selectedDateStr.split('-'); const sel = new Date(p[0], p[1] - 1, p[2]);
    const loc = es ? 'es-ES' : 'en-US';
    // Days in the period
    let from, to;
    if (per === 'day') { from = new Date(sel); to = new Date(sel); }
    else if (per === 'week') { from = new Date(sel); from.setDate(sel.getDate() - sel.getDay()); to = new Date(from); to.setDate(from.getDate() + 6); }
    else if (per === 'month') { from = new Date(sel.getFullYear(), sel.getMonth(), 1); to = new Date(sel.getFullYear(), sel.getMonth() + 1, 0); }
    else { from = new Date(sel.getFullYear(), 0, 1); to = new Date(sel.getFullYear(), 11, 31); }
    const keys = []; for (const d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) keys.push(formatDateKey(d));
    const fromKey = keys[0], toKey = keys[keys.length - 1];
    const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    const fmtD = (d, o) => d.toLocaleDateString(loc, o);
    let title;
    if (per === 'day') title = cap(fmtD(sel, { weekday: 'long', day: 'numeric', month: 'long' }));
    else if (per === 'week') title = `${fmtD(from, { day: 'numeric', month: 'short' })} – ${fmtD(to, { day: 'numeric', month: 'short' })} · ${weekOfMonthLabel(sel)}`;
    else if (per === 'month') title = cap(fmtD(sel, { month: 'long', year: 'numeric' }));
    else title = String(sel.getFullYear());
    const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const q = ((document.getElementById('day-category-filter') || {}).value || '').trim().toLowerCase();
    const startOf = b => { const t = blockMinutes(b); return t ? t[0] : 9999; };
    const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
    const dayLabel = k => { const x = k.split('-'); return cap(fmtD(new Date(x[0], x[1] - 1, x[2]), per === 'year' ? { day: 'numeric', month: 'short' } : { weekday: 'short', day: 'numeric', month: 'short' })); };

    // Sessions in the period (planned ones only in Day view)
    const all = [];
    keys.forEach(k => (timeData[k] || []).forEach((b, i) => {
        if (!b) return;
        const kind = isUntimed(b) ? 'other' : (b.type === 'projected' ? 'plan' : 'done');
        all.push({ k, i, b, kind, cat: b.category || 'General' });
    }));
    all.sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : startOf(a.b) - startOf(b.b));
    const totals = {};
    all.forEach(x => { const c = x.cat.toLowerCase(); const t = (totals[c] = totals[c] || { c: x.cat, h: 0, ph: 0 }); if (x.kind === 'done') t.h += daySumHours(x.b); else if (x.kind === 'plan') t.ph += daySumHours(x.b); });
    let sortMode = 'az'; try { sortMode = localStorage.getItem('nabuSumSort') === 'hours' ? 'hours' : 'az'; } catch (_) {}
    const shown = all.filter(x => !q || x.cat.toLowerCase().includes(q));
    const total = shown.reduce((s, x) => x.kind === 'done' ? s + daySumHours(x.b) : s, 0);

    // Header: title, arrows, period + view switches, category pills
    let head = headOld;
    if (!head) { head = document.createElement('div'); head.id = 'day-journal-head'; head.className = 'day-journal dj-headwrap'; const card = document.getElementById('day-schedule-card'); card && card.insertBefore(head, card.firstChild); }
    const P = es ? { day: 'Día', week: 'Semana', month: 'Mes', year: 'Año' } : { day: 'Day', week: 'Week', month: 'Month', year: 'Year' };
    const M = es ? { all: 'Todo', text: 'Con descripción', topic: 'Por tema' } : { all: 'All', text: 'With description', topic: 'By topic' };
    const seg = (obj, cur, fn) => `<div class="dj-seg">${Object.keys(obj).map(v => `<button type="button" class="${v === cur ? 'active' : ''}" onclick="${fn}('${v}')">${obj[v]}</button>`).join('')}</div>`;
    const pillList = Object.values(totals).sort((a, b) => sortMode === 'hours' ? (b.h - a.h) || (b.ph - a.ph) : a.c.localeCompare(b.c, loc, { sensitivity: 'base' }));
    const pills = pillList.map(t => `<button type="button" data-n="${esc(t.c.toLowerCase())}" class="dj-pill${q && t.c.toLowerCase() === q ? ' on' : ''}${!t.h && t.ph ? ' dj-pill-plan' : ''}" onclick="setSumCategory(${esc(JSON.stringify(t.c))})"><span class="pm-sq" style="--pc:${getCategoryColor(t.c)}"></span><span class="dj-pill-name" title="${esc(t.c)}">${esc(t.c)}</span><span class="dj-pill-nums">${t.h ? `<b>${fmtSumHours(t.h)}</b>` : ''}${t.ph ? `<i>${fmtSumHours(t.ph)} plan</i>` : ''}${!t.h && !t.ph ? '<b>–</b>' : ''}</span></button>`).join('');
    const sortBtns = `<div class="dj-sort"><span>${es ? 'Ordenar' : 'Sort'}</span><button type="button" class="${sortMode === 'az' ? 'active' : ''}" onclick="setSumSort('az')">A–Z</button><button type="button" class="${sortMode === 'hours' ? 'active' : ''}" onclick="setSumSort('hours')">${es ? 'Horas' : 'Hours'}</button></div>`;
    head.innerHTML = `<div class="dj-bar">${seg(P, per, 'setSumPeriod')}${seg(M, mode, 'setSumMode')}</div>
        <div class="dj-head"><div class="dj-title"><button type="button" class="dj-arrow" onclick="shiftSumPeriod(-1)">‹</button><span class="dj-day">${esc(title)}</span><button type="button" class="dj-arrow" onclick="shiftSumPeriod(1)">›</button></div>
        <div class="dj-total">${total ? fmtSumHours(total) : '0h'} <span>${q ? esc(q) : (es ? 'registradas' : 'logged')}</span></div></div>
        ${pills ? `<div class="dj-pills-wrap${djPillsFolded() ? ' folded' : ''}"><div class="dj-pills-head">
            <button type="button" class="dj-pills-fold" onclick="toggleDjPillsFold()" aria-expanded="${!djPillsFolded()}"><span class="dj-pills-title">${es ? 'Categorías' : 'Categories'}</span><span class="dj-pills-n">${pillList.length}</span><span class="dj-pills-arrow">▾</span></button>
            <label class="dj-pills-search"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" placeholder="${es ? 'Buscar categoría' : 'Search category'}" value="${esc(djPillQuery)}" oninput="filterDjPills(this.value)"></label>
            ${sortBtns}</div><div class="dj-pills">${pills}</div><div class="dj-pills-none">${es ? 'Ninguna categoría coincide.' : 'No category matches.'}</div></div>` : ''}`;
    filterDjPills(djPillQuery, head);

    const editBtn = x => `<button type="button" class="dj-edit" title="${es ? 'Editar o eliminar' : 'Edit or delete'}" data-k="${x.k}" data-i="${x.i}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button>`;
    const linkCache = {}; const linksFor = k => linkCache[k] || (linkCache[k] = planLinksForDay(k));
    const row = x => {
        const b = x.b, t = blockMinutes(b), live = b.liveTimer && !b.liveTimer.finished;
        const time = t ? `${hm(t[0])}–${live ? (es ? 'ahora' : 'now') : hm(t[1])}` : '';
        const h = x.kind === 'other' ? '' : fmtSumHours(daySumHours(b));
        let extra = '';
        if (x.kind === 'plan') { const a = linksFor(x.k).plans.get(x.i); const r = a && a.length ? planReport(b, a) : null; extra = r ? `<span class="dj-pct">${r.pct}% ${es ? 'hecho' : 'done'}</span>` : `<span class="dj-pct dj-pct-none">${es ? 'sin empezar' : 'not started'}</span>`; }
        return `<div class="dj-item dj-${x.kind}">
            <div class="dj-top"><span class="dj-cat"><span class="pm-sq" style="--pc:${getCategoryColor(x.cat)}"></span>${esc(x.cat)}</span>
            <span class="dj-meta">${time}${h ? ` · <b>${h}</b>` : ''}${live ? ` <span class="dj-live">${es ? 'en curso' : 'running'}</span>` : ''}${extra}</span>
            <button type="button" class="dj-desc-btn" title="${es ? 'Editar descripción' : 'Edit description'}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg></button>${editBtn(x)}</div>
            <textarea class="dj-text${(b.name || '').trim() ? '' : ' dj-text-empty'}" rows="1" readonly data-k="${x.k}" data-i="${x.i}">${esc(b.name || '')}</textarea></div>`;
    };
    let html = '';
    if (!shown.length) html = `<div class="dj-empty">${es ? 'Nada registrado en este periodo.' : 'Nothing logged in this period.'}</div>`;
    else if (mode === 'topic') {
        // Topic stretches per category: an empty session continues the last topic
        const lastTopic = {};
        Object.keys(timeData).filter(k => k < fromKey).sort().forEach(k => (timeData[k] || []).forEach(b => { if (b && b.type !== 'projected' && b.name && b.name.trim()) lastTopic[(b.category || 'General').toLowerCase()] = b.name.trim(); }));
        const byCat = {};
        shown.filter(x => x.kind === 'done').forEach(x => {
            const c = x.cat.toLowerCase();
            const g = byCat[c] = byCat[c] || { c: x.cat, h: 0, stretches: [], cur: null };
            const named = (x.b.name || '').trim();
            const topic = named || g.cur?.topic || lastTopic[c] || '';
            if (!g.cur || g.cur.topic !== topic) { g.cur = { topic, sessions: 0, h: 0, from: x.k, to: x.k, written: 0, carried: !named && !!topic && !g.stretches.length }; g.stretches.push(g.cur); }
            g.cur.sessions++; g.cur.h += daySumHours(x.b); g.cur.to = x.k; if (named) g.cur.written++;
            g.h += daySumHours(x.b);
        });
        const groups = Object.values(byCat).sort((a, b) => b.h - a.h);
        html = groups.map(g => `<div class="dj-group"><div class="dj-topic-cat"><span class="pm-sq" style="--pc:${getCategoryColor(g.c)}"></span>${esc(g.c)}<b>${fmtSumHours(g.h)}</b></div>
            ${g.stretches.map(st => { const share = g.h ? Math.round(st.h / g.h * 100) : 0; return `<div class="dj-topic">
                <div class="dj-topic-name${st.topic ? '' : ' dj-none'}">${st.topic ? esc(st.topic) : (es ? 'Sin descripción' : 'No description')}${st.carried ? `<span class="dj-carry">${es ? 'desde antes' : 'from before'}</span>` : ''}</div>
                <div class="dj-topic-meta">${st.from === st.to ? dayLabel(st.from) : `${dayLabel(st.from)} – ${dayLabel(st.to)}`} · ${st.sessions} ${es ? (st.sessions === 1 ? 'sesión' : 'sesiones') : (st.sessions === 1 ? 'session' : 'sessions')} · <b>${fmtSumHours(st.h)}</b>${st.sessions - st.written > 0 && st.topic ? ` · ${st.sessions - st.written} ${es ? 'sin escribir' : 'unwritten'}` : ''}</div>
                <div class="dj-topic-bar"><span style="width:${share}%;background:${getCategoryColor(g.c)}"></span></div></div>`; }).join('')}</div>`).join('')
            || `<div class="dj-empty">${es ? 'Nada registrado en este periodo.' : 'Nothing logged in this period.'}</div>`;
    } else {
        const list = mode === 'text' ? shown.filter(x => (x.b.name || '').trim()) : shown;
        if (!list.length) html = `<div class="dj-empty">${es ? 'Ninguna actividad tiene descripción en este periodo.' : 'No activity has a description in this period.'}</div>`;
        else if (mode === 'text') {
            html = `<div class="dj-textlist">${list.map(x => `<div class="dj-line"><span class="dj-line-date">${dayLabel(x.k)}</span><span class="dj-cat"><span class="pm-sq" style="--pc:${getCategoryColor(x.cat)}"></span>${esc(x.cat)}</span><textarea class="dj-text dj-line-text" rows="1" readonly title="${es ? 'Toca para editar' : 'Click to edit'}" data-k="${x.k}" data-i="${x.i}">${esc(x.b.name)}</textarea><span class="dj-line-h">${x.kind === 'other' ? '' : fmtSumHours(daySumHours(x.b))}</span></div>`).join('')}</div>`;
        } else if (per === 'day') {
            const grp = (label, kind) => { const a = list.filter(x => x.kind === kind); return a.length ? `<div class="dj-group"><div class="dj-group-h">${label}<span>${a.length}</span></div>${a.map(row).join('')}</div>` : ''; };
            html = grp(es ? 'Hecho' : 'Done', 'done') + grp(es ? 'Planeado' : 'Planned', 'plan') + grp(es ? 'Sin horas' : 'No time', 'other');
        } else {
            const byDay = {}; list.forEach(x => (byDay[x.k] = byDay[x.k] || []).push(x));
            html = Object.keys(byDay).sort().map(k => { const h = byDay[k].reduce((s, x) => x.kind === 'done' ? s + daySumHours(x.b) : s, 0); return `<div class="dj-group"><div class="dj-group-h">${dayLabel(k)}<span>${h ? fmtSumHours(h) : ''}</span></div>${byDay[k].map(row).join('')}</div>`; }).join('');
        }
    }
    box.innerHTML = html;
    const grow = ta => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; };
    box.querySelectorAll('.dj-desc-btn').forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        const ta = btn.closest('.dj-item').querySelector('.dj-text');
        ta.readOnly = false; ta.classList.remove('dj-text-empty'); ta.classList.add('dj-editing'); grow(ta); ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
    }));
    box.querySelectorAll('.dj-text').forEach(ta => {
        grow(ta);
        ta.addEventListener('blur', () => { ta.readOnly = true; ta.classList.remove('dj-editing'); if (!ta.value.trim()) ta.classList.add('dj-text-empty'); });
        ta.addEventListener('input', () => grow(ta));
        ta.addEventListener('click', () => { if (!ta.readOnly) return; ta.readOnly = false; ta.classList.remove('dj-text-empty'); ta.classList.add('dj-editing'); grow(ta); ta.focus(); }); // #183 click the text to edit it
        // #223 phones (iPhone): unlock the box as the finger touches it, BEFORE the tap focuses it -
        // a box that is still locked when it gets focus never brings up the keyboard.
        ta.addEventListener('pointerdown', e => {
            if (!ta.readOnly || e.pointerType === 'mouse') return;
            ta.readOnly = false;
            setTimeout(() => { if (document.activeElement !== ta) ta.readOnly = true; }, 800); // it was a scroll, not a tap: lock again
        });
        ta.addEventListener('focus', () => { if (ta.readOnly) return; ta.classList.remove('dj-text-empty'); ta.classList.add('dj-editing'); grow(ta); });
        ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ta.blur(); } });
        ta.addEventListener('change', () => {
            const b = (timeData[ta.dataset.k] || [])[+ta.dataset.i];
            if (!b) return;
            b.name = ta.value.trim();
            saveData();
            if (typeof renderVisualMatrix === 'function') renderVisualMatrix();
            if (typeof renderAnalytics === 'function') renderAnalytics();
        });
    });
    box.querySelectorAll('.dj-edit').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); openEditModal(btn.dataset.k, +btn.dataset.i, e); }));
}

function renderDayScheduleStack() {
    const desktopContainer = document.getElementById('timeline-container');
    const desktopSummary = document.getElementById('hours-summary');
    const desktopTitle = document.getElementById('selected-date-title');
    const desktopFilterInput = document.getElementById('day-category-filter');

    const mobileContainer = document.getElementById('mobile-timeline-container');
    const mobileSummary = document.getElementById('mobile-hours-summary');
    const mobileFilterInput = document.getElementById('mobile-day-category-filter');

    if (desktopTitle) desktopTitle.innerText = t('activity.addTimeBlockTitle', { date: selectedDateStr });
    
    if (desktopContainer) desktopContainer.innerHTML = '';
    if (mobileContainer) mobileContainer.innerHTML = '';

    const blocks = timeData[selectedDateStr] || [];

    // Renders one surface (desktop or mobile) against its own filter -
    // desktop and mobile are separate views (you're generally using one
    // or the other, not both at once), so each gets its own independent
    // filter text rather than being forced to match.
    function renderSurface(container, summaryEl, totalsEl, filterInput) {
        if (!container) return;
        const filterText = (filterInput && filterInput.value.trim().toLowerCase()) || '';
        // Keep each block's ORIGINAL index into timeData[selectedDateStr]
        // even after filtering, so edit/delete still target the right
        // underlying entry regardless of how the filtered list re-orders
        // or shortens things.
        const filtered = blocks
            .map((block, index) => ({ block, index }))
            .filter(({ block }) => !filterText || (block.category || 'General').toLowerCase().includes(filterText));

        // Two groups: what you actually did (Completed) and what is only
        // planned / reminders / achievements (Planned), each by start time.
        // "Logged today" counts only Completed.
        const startOf = (b) => { const m = String(b.timeRange || '').match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : 9999; };
        filtered.sort((a, b) => startOf(a.block) - startOf(b.block));
        const doneItems = filtered.filter(({ block }) => (block.type || 'actual') === 'actual' && !isUntimed(block));
        const plannedItems = filtered.filter(({ block }) => block.type === 'projected' && !isUntimed(block));
        // #59 Notes: on the calendar, but they never count as time
        const noteItems = filtered.filter(({ block }) => isUntimed(block));
        const sumHrs = (arr) => arr.reduce((t, { block }) => t + countedHours(block), 0);
        const addGroupHeader = (label, hrs, count, kind) => {
            const h = document.createElement('div');
            h.className = 'day-group-header day-group-' + kind;
            h.innerHTML = `<span>${label}</span><span class="day-group-total">${count} · ${hrs.toFixed(hrs % 1 === 0 ? 0 : 1)}h</span>`;
            container.appendChild(h);
        };

        let filteredTotalHrs = sumHrs(doneItems);
        const ordered = [];
        if (doneItems.length) ordered.push({ header: ['✅ Completed', sumHrs(doneItems), doneItems.length, 'done'] }, ...doneItems);
        if (plannedItems.length) ordered.push({ header: ['🌫️ Planned', sumHrs(plannedItems), plannedItems.length, 'planned'] }, ...plannedItems);
        if (noteItems.length) ordered.push({ header: [currentLang === 'es' ? '⏱ Sin horas' : '⏱ No time', 0, noteItems.length, 'notes'] }, ...noteItems);
        ordered.forEach((entry) => {
            if (entry.header) { addGroupHeader(...entry.header); return; }
            const { block, index } = entry;
            const color = getCategoryColor(block.category);
            const isProjected = block.type === 'projected';

            const card = document.createElement('div');
            card.className = 'time-block';
            if (selectedBlockReference && selectedBlockReference.dateKey === selectedDateStr && selectedBlockReference.index === index) {
                card.classList.add('selected-block');
            }
            card.style.borderLeftColor = color;
            if (isProjected) card.style.opacity = '0.65';

            card.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditModal(selectedDateStr, index, e);
            });

            const hoursLabel = Number(block.hours || 0).toFixed(Number(block.hours || 0) % 1 === 0 ? 0 : 1);
            card.innerHTML = `
                <div class="time-block-pill" style="background:${color};">${hoursLabel}h</div>
                <div class="time-block-info">
                    <div class="time-block-top">
                        <strong class="time-block-cat" style="color:${color}">${escapeHtml(block.category || 'General')}</strong>
                        ${isProjected ? '<span title="Planned">🌫️</span>' : ''}
                    </div>
                    <div class="time-block-desc">${escapeHtml(block.name || 'No description')}</div>
                </div>
                <div class="time-block-side">
                    <span class="time-block-time">${block.timeRange || ''}</span>
                    <span class="time-block-edit-hint" title="Tap to edit">✎</span>
                    <div class="block-actions">
                        ${isProjected ? `<button class="done-btn" onclick="event.stopPropagation(); toggleBlockPlane('${selectedDateStr}', ${index})" title="Mark as Done">✅</button>` : ''}
                        <button class="del-btn" onclick="event.stopPropagation(); deleteBlock('${selectedDateStr}', ${index})" title="Delete">✕</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        if (filtered.length === 0) {
            if (filterText) {
                container.innerHTML = `<div class="mobile-day-empty">No "${escapeHtml(filterText)}" activities today.</div>`;
            } else {
                if (container === desktopContainer) container.appendChild(buildExampleActivityCard());
                else {
                    container.innerHTML = '<div class="mobile-day-empty">No activities logged yet.</div>';
                    container.appendChild(buildExampleActivityCard());
                }
            }
        }

        if (summaryEl) {
            summaryEl.innerText = filterText
                ? `${filterInput.value.trim()}: ${filteredTotalHrs.toFixed(2)} hrs`
                : t('log.loggedToday', { hours: filteredTotalHrs.toFixed(2) });
        }

        // Category pills only make sense for the unfiltered ("show
        // everything") view - once you've filtered down to one
        // category, the single summary line above already says
        // everything the pills would.
        if (totalsEl) {
            if (filterText) {
                totalsEl.innerHTML = '';
            } else {
                const categoryTotals = {};
                blocks.forEach(block => {
                    if ((block.type || 'actual') !== 'actual') return;
                    const cat = block.category || 'General';
                    categoryTotals[cat] = (categoryTotals[cat] || 0) + countedHours(block);
                });
                const sortedTotals = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
                totalsEl.innerHTML = sortedTotals.map(([cat, hrs]) => {
                    const color = getCategoryColor(cat);
                    const hoursLabel = hrs.toFixed(hrs % 1 === 0 ? 0 : 1);
                    return `<div class="category-day-total-pill" style="border-color:${color};"><span style="color:${color};">${escapeHtml(cat)}</span> · ${hoursLabel}h</div>`;
                }).join('');
            }
        }

        return filteredTotalHrs;
    }

    renderSurface(desktopContainer, desktopSummary, document.getElementById('category-day-totals'), desktopFilterInput);
    const mobileFilteredTotal = renderSurface(mobileContainer, mobileSummary, document.getElementById('mobile-category-day-totals'), mobileFilterInput);

    const sheetSub = document.getElementById('mobile-sheet-subtitle');
    if (sheetSub) {
        const fullDayTotal = blocks.reduce((s, b) => s + countedHours(b), 0);
        sheetSub.innerText = `${fullDayTotal.toFixed(2)} / 24 Hours`;
    }
    renderDayJournal(); // #120
}

// --- MOBILE DAILY MODAL CONTROLS ---
// A stripped-down "zoomed in on one day" view of the calendar: just the
// date, an Add Activity button (opens the same quick-add modal used
// elsewhere), and the list of whatever's already logged for that day.
// Anything added here writes straight into timeData, so it shows up on
// the big month calendar immediately too - this is just a single-day
// slice of the same data, not a separate form.
function openMobileDailyModal(dateKey) {
    const modal = document.getElementById('mobile-daily-modal');
    const sheetTitle = document.getElementById('mobile-sheet-title');

    if (sheetTitle) {
        const parts = dateKey.split('-');
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        sheetTitle.innerText = `${parts[2]} ${days[d.getDay()]}`;
    }

    renderDayScheduleStack();
    if (modal) modal.style.display = 'flex';
}

function closeMobileDailyModal() {
    const modal = document.getElementById('mobile-daily-modal');
    if (modal) modal.style.display = 'none';
}

function openMobileAddModal() {
    openQuickAddModal(selectedDateStr, getNextAvailableHour(selectedDateStr));
}

function setSelectedBlock(dateKey, index) {
    selectedBlockReference = { dateKey, index };
    selectedBacklogId = null;
    refreshApp();
}

function clearSelectedBlock() {
    selectedBlockReference = null;
    selectedBacklogId = null;
    refreshApp();
}

function setSelectedBacklogItem(id) {
    selectedBacklogId = id;
    selectedBlockReference = null;
    refreshApp();
}

function deleteBlock(dateKey, index) {
    if (timeData[dateKey]) {
        timeData[dateKey].splice(index, 1);
        if (timeData[dateKey].length === 0) delete timeData[dateKey];
        if (selectedBlockReference && selectedBlockReference.dateKey === dateKey && selectedBlockReference.index === index) {
            selectedBlockReference = null;
        }
        saveData();
        refreshApp();
    }
}

function toggleBlockPlane(dateKey, index) {
    if (timeData[dateKey] && timeData[dateKey][index]) {
        const current = timeData[dateKey][index].type || 'actual';
        timeData[dateKey][index].type = (current === 'projected') ? 'actual' : 'projected';
        saveData();
        refreshApp();
    }
}

// --- LIVE TIMER (chronometer-driven calendar block) ---
// Instead of picking a start/end time up front, this starts a block
// "now" on today's column and grows it in real time for as long as
// it's running - press Start, work, press Pause when you step away,
// Resume to keep going, Finish to lock it in as a normal completed
// block with whatever the total came out to.
//
// Only one of these can be active (running or paused-but-unfinished) at
// a time - starting a second one before finishing the first would mean
// two blocks both claiming to represent "what I'm doing right now",
// which doesn't really make sense. Reference to the current one:
let activeLiveTimerRef = null; // { dateKey, index } - kept in sync with whichever block in timeData has an unfinished liveTimer

function findActiveLiveTimer() {
    for (const dateKey in timeData) {
        const blocks = timeData[dateKey];
        for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].liveTimer && !blocks[i].liveTimer.finished) {
                return { dateKey, index: i };
            }
        }
    }
    return null;
}

// Shared by both ways to start a chronometer: the always-"right now"
// button in the bar above the calendar, and "Start Live Chronometer
// Here" in the Add Activity modal, which uses whatever date/time/
// category/notes you'd already filled in there - so you get to choose
// exactly where it lands, the same way any other activity you add gets
// placed wherever you clicked.
function beginLiveTimer(dateKey, startHour, startMin, category, name, planId) {
    if (activeLiveTimerRef) {
        showSaveToast('⚠️ Finish your current activity first', false);
        setTimeout(() => showSaveToast('', false), 2000);
        return false;
    }
    if (!timeData[dateKey]) timeData[dateKey] = [];

    const sid = 'lt_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    timeData[dateKey].push({
        id: sid, // its own id from the start
        category: category || 'General',
        name: name || '',
        type: 'actual',
        ...(planId ? { planId } : {}), // #117 done inside this planned block
        liveTimer: {
            sid, // unique session id: a new session is never mistaken for an older one
            startHour,
            startMin,
            runningSince: Date.now(),
            accumulatedMs: 0,
            finished: false
        }
    });

    activeLiveTimerRef = { dateKey, index: timeData[dateKey].length - 1 };
    saveData();
    refreshApp();
    renderLiveTimerWidget();
    syncStopwatchWithLiveTimer();
    return true;
}

function startLiveTimerActivity(triggerEl) {
    const bar = triggerEl ? triggerEl.closest('.live-timer-bar') : document.querySelector('.live-timer-bar');
    const catInput = bar ? bar.querySelector('.live-timer-category-input-el') : null;
    const notesInput = bar ? bar.querySelector('.live-timer-notes-input-el') : null;
    const category = (catInput && catInput.value.trim()) || 'General';
    const name = (notesInput && notesInput.value.trim()) || '';
    const now = new Date();
    const started = beginLiveTimer(formatDateKey(now), now.getHours(), now.getMinutes(), category, name);
    if (started) {
        // Clear both bars' inputs, not just the one that was used - now
        // that a session is active, every bar switches to showing its
        // active state anyway, so this just keeps things tidy for
        // whenever the next one starts.
        document.querySelectorAll('.live-timer-category-input-el, .live-timer-notes-input-el').forEach(el => el.value = '');
    }
}

// Reads the same Category/Notes/Date/Start Time fields already filled
// in on the Add Activity modal and starts the chronometer exactly
// there, instead of always at "right now" - this is what gives you the
// same positional control over a live timer that you already have for
// a normal fixed-duration activity.
function startLiveTimerFromModal() {
    const category = (document.getElementById('modal-category-name').value || '').trim();
    const name = (document.getElementById('modal-activity-name').value || '').trim();
    const dateInput = document.getElementById('modal-date-input');
    const dateKey = (dateInput && dateInput.value) || formatDateKey(new Date());
    const [startH, startM] = (document.getElementById('modal-start-time').value || '09:00').split(':').map(Number);

    const started = beginLiveTimer(dateKey, startH, startM || 0, category, name);
    if (started) closeQuickAddModal();
}

// Same idea as startLiveTimerFromModal() above, but for the desktop
// Log Time card - uses whatever category/notes/start time are already
// filled in there as the exact spot to start the chronometer, instead
// of always starting at "right now".
function startLiveTimerFromCard() {
    const category = (document.getElementById('category-name').value || '').trim();
    const name = (document.getElementById('activity-name').value || '').trim();
    const [startH, startM] = (document.getElementById('start-time').value || '09:00').split(':').map(Number);
    beginLiveTimer(selectedDateStr, startH, startM || 0, category, name);
}

function pauseResumeLiveTimer() {
    if (!activeLiveTimerRef) return;
    const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    if (!block || !block.liveTimer) return;

    if (block.liveTimer.runningSince) {
        // Currently running -> pause: fold the just-finished running
        // stretch into accumulatedMs and stop the clock.
        block.liveTimer.accumulatedMs += Date.now() - block.liveTimer.runningSince;
        block.liveTimer.runningSince = null;
    } else {
        // Currently paused -> resume: start a new running stretch from
        // now, on top of whatever was already accumulated.
        block.liveTimer.runningSince = Date.now();
    }
    saveData();
    refreshApp();
    renderLiveTimerWidget();
    syncStopwatchWithLiveTimer();
}

// #127 Throw away the running session without logging anything
function cancelLiveTimer() {
    if (!activeLiveTimerRef) return;
    const { dateKey, index } = activeLiveTimerRef;
    const block = timeData[dateKey] && timeData[dateKey][index];
    if (block && block.liveTimer) {
        const sid = block.liveTimer.sid;
        Object.keys(timeData).forEach(d => {
            timeData[d] = (timeData[d] || []).filter(b => !(b && b.liveTimer && !b.liveTimer.finished && (b === block || (sid && b.liveTimer.sid === sid))));
            if (!timeData[d].length) delete timeData[d];
        });
    }
    activeLiveTimerRef = null;
    saveData();
    refreshApp();
    renderLiveTimerWidget();
    if (typeof syncStopwatchWithLiveTimer === 'function') syncStopwatchWithLiveTimer();
}

function finishLiveTimer() {
    if (!activeLiveTimerRef) return;
    const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    if (!block || !block.liveTimer) { activeLiveTimerRef = null; renderLiveTimerWidget(); return; }

    const totalMs = block.liveTimer.accumulatedMs + (block.liveTimer.runningSince ? Date.now() - block.liveTimer.runningSince : 0);
    const totalHours = Math.max(totalMs / 3600000, 0.05); // floor of 3 min so a near-instant Finish doesn't leave a literally invisible block

    const startH = block.liveTimer.startHour;
    const startM = block.liveTimer.startMin;
    const endTotalMins = Math.min(23 * 60 + 59, (startH * 60 + startM) + Math.round(totalHours * 60));
    const endH = Math.floor(endTotalMins / 60);
    const endM = endTotalMins % 60;

    block.hours = Math.round(totalHours * 100) / 100;
    block.timeRange = `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')} to ${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
    block.liveTimer.finished = true;
    block.liveTimer.runningSince = null;
    // Remove any duplicate copies of this same session (same day, start and
    // category) that a two-device save may have left behind - otherwise
    // the next copy would pop up right away and look like Finish failed.
    const sameSession = (b) => b !== block && b && b.liveTimer && !b.liveTimer.finished && liveTimerIdentity(b) === liveTimerIdentity(block);
    Object.keys(timeData).forEach(d => {
        const before = timeData[d].length;
        timeData[d] = timeData[d].filter(b => !sameSession(b));
        if (!timeData[d].length && before) delete timeData[d];
    });

    activeLiveTimerRef = null;
    saveData();
    refreshApp();
    renderLiveTimerWidget();
    syncStopwatchWithLiveTimer();
    showSaveToast(`Logged ${timeToString(totalMs).slice(0, 8)} to ${block.category} ✓`, false);
    setTimeout(() => showSaveToast('', false), 2500);
    if (block.planId) celebrateIfPlanKept(block.planId); // #128
}

// Single shared interval driving both the widget's live elapsed-time
// text and the growing calendar block, ticking every second. Cheap even
// long-term since there's at most one active timer at a time (only 1-2
// DOM elements touched per tick, not a full calendar re-render).
setInterval(() => {
    updateTodayNowLine(); // ticks every second regardless of timer state - it's just a clock

    if (!activeLiveTimerRef) return;
    const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    if (!block || !block.liveTimer || block.liveTimer.finished) { activeLiveTimerRef = null; return; }

    const elapsedMs = block.liveTimer.accumulatedMs + (block.liveTimer.runningSince ? Date.now() - block.liveTimer.runningSince : 0);

    // #131 every timer bar (Today + big calendar), not a missing id
    document.querySelectorAll('.live-timer-active-elapsed').forEach(el => { el.textContent = timeToString(elapsedMs).slice(0, 8); });
    if (stopwatchLinkedToToday && typeof syncStopwatchWithLiveTimer === 'function') syncStopwatchWithLiveTimer();

    // Only actually grow the block's height while running - paused
    // means the number on screen keeps showing the frozen total, but
    // nothing moves, which is the visual cue for "paused" alongside the
    // dot animation stopping.
    if (block.liveTimer.runningSince) {
        // querySelectorAll, not querySelector: if today is in the big
        // calendar's currently-visible week, the SAME running block now
        // renders in two places at once (the Today strip and the big
        // calendar), since both build their columns with the same
        // buildDayColumnEl(). Only updating the first match would leave
        // whichever one isn't first looking frozen.
        document.querySelectorAll(`.visual-block[data-timer-date="${activeLiveTimerRef.dateKey}"][data-timer-index="${activeLiveTimerRef.index}"]`)
            .forEach(el => { el.style.height = `${Math.max((elapsedMs / 3600000) * 40, 4)}px`; });
    }
}, 1000);

function renderLiveTimerWidget() {
    const bars = document.querySelectorAll('.live-timer-bar');
    if (bars.length === 0) return;

    bars.forEach(bar => {
        const idleEl = bar.querySelector('[data-role="idle"]');
        const activeEl = bar.querySelector('[data-role="active"]');
        if (!idleEl || !activeEl) return;

        // The bar only shows at all once "Linked to Today" is on - or
        // if there's actually a session running/paused right now
        // (keeps it visible/controllable even if the toggle gets
        // flipped back off mid-session, rather than stranding an
        // active session with no way to see or finish it).
        if (!stopwatchLinkedToToday && !activeLiveTimerRef) {
            bar.style.display = 'none';
            return;
        }
        bar.style.display = '';

        if (!activeLiveTimerRef) {
            idleEl.style.display = 'flex';
            activeEl.style.display = 'none';
            return;
        }

        const block = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
        if (!block || !block.liveTimer) {
            activeLiveTimerRef = null;
            idleEl.style.display = 'flex';
            activeEl.style.display = 'none';
            return;
        }

        idleEl.style.display = 'none';
        activeEl.style.display = 'flex';
        activeEl.classList.toggle('paused', !block.liveTimer.runningSince);

        const catEl = activeEl.querySelector('.live-timer-active-category');
        if (catEl) catEl.textContent = block.category;

        const notesEl = activeEl.querySelector('.live-timer-active-notes');
        if (notesEl) notesEl.textContent = block.name || '';

        const locEl = activeEl.querySelector('.live-timer-active-location');
        if (locEl) {
            const dateParts = activeLiveTimerRef.dateKey.split('-');
            const d = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
            const monthNamesShort = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
            const startLabel = `${String(block.liveTimer.startHour).padStart(2,'0')}:${String(block.liveTimer.startMin).padStart(2,'0')}`;
            locEl.textContent = `· started ${startLabel}, ${monthNamesShort[d.getMonth()]} ${d.getDate()}`;
        }

        const elapsedMs = block.liveTimer.accumulatedMs + (block.liveTimer.runningSince ? Date.now() - block.liveTimer.runningSince : 0);
        const elapsedEl = activeEl.querySelector('.live-timer-active-elapsed');
        if (elapsedEl) elapsedEl.textContent = timeToString(elapsedMs).slice(0, 8);

        const pauseBtn = activeEl.querySelector('.live-timer-pause-btn');
        if (pauseBtn) pauseBtn.textContent = block.liveTimer.runningSince ? '⏸ Pause' : '▶ Resume';
    });
}

// --- ANALYTICS ---
function setRangeFilter(range, btn) {
    currentRangeFilter = range;
    customRangeFilter = null;
    hideTableFilterIndicator();
    document.querySelectorAll('#all-sessions-details-section .range-bar .range-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderAnalytics();
}

function handleTableDatePicked(value) {
    if (!value) return;
    tableSelectedDate = value;
    renderAnalytics();
}

function handleTableWeekPicked(value) {
    if (!value) return;
    tableSelectedWeekAnchor = value;
    renderAnalytics();
}

function handleTableMonthPicked(value) {
    if (!value) return;
    tableSelectedMonth = value;
    renderAnalytics();
}

function handleCategorySearch(val) {
    activeCategoryFilter = val.toLowerCase().trim();
    renderAnalytics();
}

function isDateInRange(dateStr) {
    if (currentRangeFilter === 'all') return true;
    if (currentRangeFilter === 'day') return dateStr === tableSelectedDate;

    const parts = dateStr.split('-');
    const itemDate = new Date(parts[0], parts[1] - 1, parts[2]);

    if (currentRangeFilter === 'custom' && customRangeFilter) {
        return itemDate >= customRangeFilter.start && itemDate <= customRangeFilter.end;
    }

    if (currentRangeFilter === 'week') {
        const [wy, wm, wd] = tableSelectedWeekAnchor.split('-').map(Number);
        const refDate = new Date(wy, wm - 1, wd);
        const sunday = new Date(refDate);
        sunday.setDate(refDate.getDate() - refDate.getDay());
        const saturday = new Date(sunday);
        saturday.setDate(sunday.getDate() + 6);
        return itemDate >= sunday && itemDate <= saturday;
    }

    if (currentRangeFilter === 'month') {
        const [my, mm] = tableSelectedMonth.split('-').map(Number);
        return itemDate.getFullYear() === my && (itemDate.getMonth() + 1) === mm;
    }

    return true;
}

// Shown above the sessions table after clicking a goal history bar, so it's
// clear what's being filtered and how to get back to the full list.
function showTableFilterIndicator(category, start, end) {
    const el = document.getElementById('table-filter-indicator');
    if (!el) return;
    const fmt = d => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    el.innerHTML = `
        <span>Showing <b>${escapeHtml(category)}</b> entries from <b>${fmt(start)} – ${fmt(end)}</b></span>
        <button type="button" class="table-filter-clear-btn" onclick="clearTableFilter()">Clear ✕</button>
    `;
    el.style.display = 'flex';
}

function hideTableFilterIndicator() {
    const el = document.getElementById('table-filter-indicator');
    if (el) el.style.display = 'none';
}

function clearTableFilter() {
    activeCategoryFilter = '';
    currentRangeFilter = 'day';
    customRangeFilter = null;
    const catFilterInput = document.getElementById('category-filter-input');
    if (catFilterInput) catFilterInput.value = '';
    document.querySelectorAll('.analytics-controls .range-bar .range-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
    hideTableFilterIndicator();
    renderAnalytics();
}

// Jumps from a goal-history bar straight to that period's individual log
// entries for the clicked category - filtered to the exact date range the
// bar represents - and expands + scrolls to the sessions table so they're
// immediately visible and clickable to edit or delete, instead of only
// showing the aggregate total with no way to fix it short of deleting
// everything and starting over.
function openGoalBarEntries(category, rangeType, offsetIndex) {
    const { start, end } = rangeType === 'week' ? getWeekRangeOffset(offsetIndex) : getMonthRangeOffset(offsetIndex);

    customRangeFilter = { start, end };
    currentRangeFilter = 'custom';
    activeCategoryFilter = category.toLowerCase();

    const catFilterInput = document.getElementById('category-filter-input');
    if (catFilterInput) catFilterInput.value = category;
    document.querySelectorAll('.analytics-controls .range-bar .range-btn').forEach(b => b.classList.remove('active'));

    const analyticsSection = document.getElementById('analytics-details-section');
    const sessionsSection = document.getElementById('all-sessions-details-section');
    if (analyticsSection) analyticsSection.open = true;
    if (sessionsSection) { sessionsSection.open = true; sessionsSection.classList.add('shown-on-demand'); } // #159 hidden list, shown only when asked for from Goals

    showTableFilterIndicator(category, start, end);
    renderAnalytics();

    const table = document.getElementById('details-table-container');
    if (table) {
        setTimeout(() => table.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
    }
}

function renderAnalytics() {
    const grid = document.getElementById('category-grid'); // optional - Category Breakdown grid was removed in favor of the donut legend, but stays supported if a future view re-adds it
    const tableBody = document.getElementById('details-table-body');
    const totalVal = document.getElementById('table-total-value');
    if (!tableBody) return;

    // Shows/syncs whichever picker matches the active Day/Week/Month/All
    // Time button - lets you jump this table to any specific day, week,
    // or month directly, instead of having to go change the mini
    // calendar's selected date elsewhere on the page first.
    const tableDayPicker = document.getElementById('table-day-picker');
    const tableWeekPicker = document.getElementById('table-week-picker');
    const tableMonthPicker = document.getElementById('table-month-picker');
    if (tableDayPicker) {
        tableDayPicker.style.display = currentRangeFilter === 'day' ? '' : 'none';
        tableDayPicker.value = tableSelectedDate;
    }
    if (tableWeekPicker) {
        tableWeekPicker.style.display = currentRangeFilter === 'week' ? '' : 'none';
        tableWeekPicker.value = tableSelectedWeekAnchor;
    }
    if (tableMonthPicker) {
        tableMonthPicker.style.display = currentRangeFilter === 'month' ? '' : 'none';
        tableMonthPicker.value = tableSelectedMonth;
    }

    if (grid) grid.innerHTML = '';
    tableBody.innerHTML = '';

    const catTotals = {};
    let grandTotal = 0;

    Object.keys(timeData).forEach(dateStr => {
        if (!isDateInRange(dateStr)) return;

        timeData[dateStr].forEach((item, itemIndex) => {
            if (activeCategoryFilter && !item.category.toLowerCase().includes(activeCategoryFilter) && !item.name.toLowerCase().includes(activeCategoryFilter)) {
                return;
            }

            const cat = item.category.toLowerCase() || 'general';
            const hrs = countedHours(item);

            catTotals[cat] = (catTotals[cat] || 0) + hrs;
            grandTotal += hrs;

            const tr = document.createElement('tr');
            tr.className = 'clickable-row';
            tr.title = 'Click to edit or delete';
            tr.onclick = (e) => openEditModal(dateStr, itemIndex, e);
            tr.innerHTML = `
                <td>${dateStr}</td>
                <td><span style="color:${getCategoryColor(cat)}; font-weight:bold;">${item.category}</span></td>
                <td>${item.name || '-'}</td>
                <td style="text-align: center;"><span class="plane-badge">${item.type === 'projected' ? 'Planned' : 'Completed'}</span></td>
                <td style="text-align:right;">${hrs.toFixed(2)}</td>
            `;
            tableBody.appendChild(tr);
        });
    });

    if (grid) {
        Object.keys(catTotals).forEach(cat => {
            const card = document.createElement('div');
            card.className = 'cat-card';
            card.style.borderTop = `3px solid ${getCategoryColor(cat)}`;
            card.innerHTML = `
                <div class="cat-card-title">${cat}</div>
                <div class="cat-card-value">${catTotals[cat].toFixed(2)} h</div>
            `;
            grid.appendChild(card);
        });
    }

    if (totalVal) totalVal.innerText = grandTotal.toFixed(2);
}

// --- GOAL TRACKING ---
// How many past periods to show in each trend chart (includes the current one).
const HISTORY_WEEKS = 4;
const HISTORY_MONTHS = 4;

// Returns the {start, end} Date bounds of the week that is `weeksAgo` weeks
// before the current real-world week (0 = this week, Sun-Sat).
function getWeekRangeOffset(weeksAgo) {
    const today = new Date();
    const currentSunday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
    const start = new Date(currentSunday.getFullYear(), currentSunday.getMonth(), currentSunday.getDate() - (weeksAgo * 7));
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
    return { start, end };
}

// Same idea for calendar months (0 = this month).
function getMonthRangeOffset(monthsAgo) {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1);
    const end = new Date(today.getFullYear(), today.getMonth() - monthsAgo + 1, 0, 23, 59, 59, 999);
    return { start, end };
}

// Sums logged "actual" hours for a category within an arbitrary date range.
function getCategoryHoursInDateRange(category, start, end) {
    let total = 0;
    Object.keys(timeData).forEach(dateStr => {
        const parts = dateStr.split('-');
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        if (d < start || d > end) return;

        (timeData[dateStr] || []).forEach(item => {
            const cat = (item.category || 'general').toLowerCase();
            const type = item.type || 'actual';
            if (cat === category && type === 'actual') {
                total += countedHours(item);
            }
        });
    });
    return total;
}

// Convenience wrapper for "right now" (current week / current month) - used
// for the big ring at the top of each goal metric block.
function getCategoryHoursInRange(category, rangeType) {
    if (rangeType === 'week') {
        const { start, end } = getWeekRangeOffset(0);
        return getCategoryHoursInDateRange(category, start, end);
    }
    if (rangeType === 'month') {
        const { start, end } = getMonthRangeOffset(0);
        return getCategoryHoursInDateRange(category, start, end);
    }
    return 0;
}

function saveCategoryGoals() {
    localStorage.setItem('categoryGoals', JSON.stringify(categoryGoals));
    queueCloudSync();
}

// Sets (or updates) the weekly and/or monthly target hours for a category.
// Leaving one of the two hour fields blank keeps whatever target was
// already saved for that dimension instead of clearing it.
function setCategoryGoal() {
    const catInput = document.getElementById('goal-category');
    const weeklyInput = document.getElementById('goal-weekly-hours');
    const monthlyInput = document.getElementById('goal-monthly-hours');
    if (!catInput) return;

    const cat = catInput.value.trim().toLowerCase();
    if (!cat) return;

    const weeklyVal = parseFloat(weeklyInput.value);
    const monthlyVal = parseFloat(monthlyInput.value);
    const existing = categoryGoals[cat] || { weekly: null, monthly: null };

    const weekly = weeklyVal > 0 ? weeklyVal : existing.weekly;
    const monthly = monthlyVal > 0 ? monthlyVal : existing.monthly;

    if (!weekly && !monthly) return; // nothing to save

    categoryGoals[cat] = { weekly: weekly || null, monthly: monthly || null };
    saveCategoryGoals();

    catInput.value = '';
    weeklyInput.value = '';
    monthlyInput.value = '';
    document.getElementById('goals-section')?.classList.remove('gl-form-open'); // #151

    renderGoals();
}

function deleteCategoryGoal(cat) {
    delete categoryGoals[cat];
    saveCategoryGoals();
    renderGoals();
}

// Builds the small trend chart under a goal ring: one vertical bar per past
// period (oldest on the left, current period on the right, outlined) so you
// can see at a glance whether you're improving week over week / month over
// month. Each bar shows its own short date label so it's clear which period
// it represents, and clicking a bar jumps straight to that period's
// individual log entries (filtered to this category) so they can be opened
// and edited directly instead of only seeing the totalled-up hours here.
function buildGoalHistoryBars(category, target, rangeType) {
    const count = rangeType === 'week' ? HISTORY_WEEKS : HISTORY_MONTHS;
    const catEscaped = category.replace(/'/g, "\\'");
    let bars = '';

    for (let i = count - 1; i >= 0; i--) {
        const { start, end } = rangeType === 'week' ? getWeekRangeOffset(i) : getMonthRangeOffset(i);
        const hrs = getCategoryHoursInDateRange(category, start, end);
        const pct = target > 0 ? Math.min(100, Math.round((hrs / target) * 100)) : 0;
        const isCurrent = i === 0;
        const fillColor = hrs >= target ? '#22c55e' : getCategoryColor(category);
        const dateLabel = rangeType === 'week'
            ? start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
            : start.toLocaleDateString(undefined, { month: 'short' });

        bars += `
            <div class="goal-history-bar-wrap" title="${dateLabel}: ${hrs.toFixed(1)} / ${target} hrs (${pct}%) - click to view & edit these entries" onclick="openGoalBarEntries('${catEscaped}', '${rangeType}', ${i})">
                <div class="goal-history-bar-date">${dateLabel}</div>
                <div class="goal-history-bar-track">
                    <div class="goal-history-bar-fill${isCurrent ? ' current' : ''}" style="height:${pct}%; background:${fillColor};"></div>
                </div>
                <div class="goal-history-bar-pct">${pct}%</div>
            </div>
        `;
    }

    const periodWord = rangeType === 'week' ? 'weeks' : 'months';
    return `
        <div class="goal-history-label">Last ${count} ${periodWord} · tap a bar to view &amp; edit its entries</div>
        <div class="goal-history-row">${bars}</div>
    `;
}

// Builds one full goal metric block: the live progress ring for the current
// week/month up top, plus the week-by-week (or month-by-month) trend chart
// underneath it.
function buildGoalMetricBlock(label, historyLabel, current, target, color, rangeType, category) {
    const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (pct / 100) * circumference;
    const ringColor = current >= target ? '#22c55e' : color;

    return `
        <div class="goal-metric-block">
            <div class="goal-metric-top">
                <svg class="goal-ring-svg" viewBox="0 0 56 56">
                    <circle class="goal-ring-track" cx="28" cy="28" r="${radius}"></circle>
                    <circle class="goal-ring-progress" cx="28" cy="28" r="${radius}"
                        style="stroke:${ringColor}; stroke-dasharray:${circumference}; stroke-dashoffset:${offset};"></circle>
                    <text x="28" y="32" class="goal-ring-text">${pct}%</text>
                </svg>
                <div class="goal-metric-info">
                    <div class="goal-metric-label">${label}</div>
                    <div class="goal-metric-hrs">${current.toFixed(1)} / ${target} hrs</div>
                </div>
            </div>
            ${buildGoalHistoryBars(category, target, rangeType)}
        </div>
    `;
}

// Renders one card per category that has a goal, each with a weekly and/or
// monthly progress ring plus its trend history. Called from refreshApp() so
// it stays in sync automatically whenever any activity is added, edited,
// moved, or deleted.
function renderGoals() {
    const grid = document.getElementById('goals-grid');
    if (!grid) return;
    if (document.documentElement.classList.contains('beta-rail')) { renderGoalsB(grid); return; } // #151

    grid.innerHTML = '';

    const cats = Object.keys(categoryGoals).filter(c => categoryGoals[c].weekly || categoryGoals[c].monthly);

    if (cats.length === 0) {
        grid.innerHTML = `<div class="goals-empty-msg">No goals set yet. Enter a category and a weekly and/or monthly target above to start tracking progress.</div>`;
        return;
    }

    cats.forEach(cat => {
        const goal = categoryGoals[cat];
        const color = getCategoryColor(cat);

        const card = document.createElement('div');
        card.className = 'goal-card';
        card.style.borderTop = `3px solid ${color}`;

        let blocksHtml = '';
        if (goal.weekly) {
            blocksHtml += buildGoalMetricBlock('This Week', '', getCategoryHoursInRange(cat, 'week'), goal.weekly, color, 'week', cat);
        }
        if (goal.monthly) {
            blocksHtml += buildGoalMetricBlock('This Month', '', getCategoryHoursInRange(cat, 'month'), goal.monthly, color, 'month', cat);
        }

        card.innerHTML = `
            <div class="goal-card-header">
                <span class="goal-card-title">${cat}</span>
                <button class="goal-delete-btn" onclick="deleteCategoryGoal('${cat}')" title="Remove goal">✕</button>
            </div>
            <div class="goal-metrics-col">${blocksHtml}</div>
        `;

        grid.appendChild(card);
    });
}

// --- MOBILE DOUBLE-TAP SUPPORT ---
// Touch devices don't reliably fire native 'dblclick' from two taps, so this
// detects two touchend events on the same element within 350ms and calls
// the handler manually, running the same code path desktop's dblclick uses.
function addDoubleTapListener(el, handler) {
    let lastTapTime = 0;

    el.addEventListener('touchend', (e) => {
        const now = Date.now();

        if (now - lastTapTime < 350) {
            e.preventDefault();
            const touch = e.changedTouches[0];
            handler({
                clientX: touch ? touch.clientX : 0,
                clientY: touch ? touch.clientY : 0,
                stopPropagation: () => {},
                preventDefault: () => {}
            });
            lastTapTime = 0;
        } else {
            lastTapTime = now;
        }
    });
}

// --- VISUAL CALENDAR MATRIX WITH TWO-PLANE SUPPORT ---
let draggedBlockInfo = null;

// Set true for the duration of any touch gesture that started on a
// .visual-block or its resize-handle (from touchstart to touchend/cancel),
// regardless of whether that gesture ends up being a drag, a resize, a
// long-press, or falls through to a scroll. The big calendar's own
// touch-driven horizontal scroll (setupBigCalendarHorizontalScroll below)
// checks this flag and stays out of the way while it's true, so the two
// touch handlers never fight over the same gesture.
let calendarBlockGestureActive = false;

// Builds one fully interactive day column (hourly slots + every
// activity block for that date, with all its handlers: click to
// select, double-tap/double-click to move-arm or edit, drag to move,
// drag the resize handle to resize, long-press for the context menu,
// live-timer growth). Extracted out of renderVisualMatrix() so the
// exact same interactive column can be reused for the Today strip
// (see renderTodayStrip) without duplicating this logic - both are
// genuinely the same code, not two versions that could drift apart.
function buildDayColumnEl(dateKey) {
        const dayCol = document.createElement('div');
        dayCol.className = 'matrix-day-col';
        dayCol.dataset.date = dateKey;

        dayCol.addEventListener('dragover', (e) => e.preventDefault());
        dayCol.addEventListener('drop', (e) => {
            e.preventDefault();
            if (!draggedBlockInfo) return;

            const colRect = dayCol.getBoundingClientRect();
            const rawY = e.clientY - colRect.top - (draggedBlockInfo.grabOffsetY || 0);
            const rawMinutes = (rawY / 40) * 60;
            const snappedMinutes = Math.max(0, Math.min(23 * 60 + 45, Math.round(rawMinutes / 15) * 15));

            const targetHour = Math.floor(snappedMinutes / 60);
            const targetMins = snappedMinutes % 60;

            if (draggedBlockInfo.source === 'backlog') {
                placeBacklogItemOnCalendar(draggedBlockInfo.backlogId, dayCol.dataset.date, targetHour, targetMins);
            } else {
                moveTimeBlockAbsolute(draggedBlockInfo.sourceDate, draggedBlockInfo.index, dayCol.dataset.date, targetHour, targetMins);
            }
            draggedBlockInfo = null;
        });

        for (let h = 0; h < 24; h++) {
            const slot = document.createElement('div');
            slot.className = 'matrix-slot';
            slot.dataset.hour = h;

            slot.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                openQuickAddModal(dateKey, h, e);
            });
            addDoubleTapListener(slot, (e) => openQuickAddModal(dateKey, h, e));

            dayCol.appendChild(slot);
        }

        const blocks = timeData[dateKey] || [];
        let autoHourOffset = 9;
        const planLinks = planLinksForDay(dateKey); // #117
        const isTodayCol = dateKey === formatDateKey(new Date());
        // #128 A plan and what you did become ONE block: kept plans (90%+) turn
        // solid with a gold border and a check; partly kept plans fill up
        // like a progress bar. Finished activities inside a plan are drawn
        // as that fill instead of as separate blocks.
        const planState = new Map(), absorbed = new Set();
        planLinks.plans.forEach((acts, pIdx) => {
            const plan = blocks[pIdx];
            if (!plan || !plan.commit || acts.some(a => a.liveTimer && !a.liveTimer.finished)) return; // #138 only commitments
            const pt = blockMinutes(plan); if (!pt) return;
            const ts = acts.map(blockMinutes);
            if (ts.some(t => !t || t[0] < pt[0] - 10 || t[1] > pt[1] + 10)) return; // sticks out of the plan: keep it separate
            const rep = planReport(plan, acts); if (!rep) return;
            planState.set(pIdx, { rep, kept: rep.pct >= 90, segs: ts.map(t => [Math.max(t[0], pt[0]), Math.min(t[1], pt[1])]), pt });
            acts.forEach(a => { const i = blocks.indexOf(a); if (i >= 0) absorbed.add(i); });
        });

        blocks.forEach((block, index) => {
            const blockType = block.type || 'actual';

            if (activePlaneFilter !== 'all' && blockType !== activePlaneFilter) {
                return;
            }

            if (hiddenCategories.some(c => c.toLowerCase() === (block.category || 'general').toLowerCase())) {
                return;
            }
            if (pfSkip(block)) return; // #133 one-category filter

            // A block still being driven by an active (unfinished) live
            // timer computes its own position/height from the timer's
            // fields directly, instead of a fixed timeRange - see
            // startLiveTimerActivity()/tickLiveTimers() further down.
            if (absorbed.has(index)) return; // #128 drawn inside its plan
            const isLiveTimer = !!(block.liveTimer && !block.liveTimer.finished);
            let topPx, heightPx;
            // Declared here (not nested inside the else branch below) on
            // purpose - the resize-handle drag closures further down
            // this same block-building code close over startH/startM by
            // reference, and need them in scope regardless of which
            // branch actually set them. Nesting them inside the else
            // block previously made them invisible outside it, which
            // silently broke resizeTimeBlock() from ever being called
            // (a ReferenceError inside the mouseup handler, swallowed
            // with no visible error) - the resize would show correctly
            // while dragging, then snap back to its old size on the
            // next render since nothing had actually been saved.
            let startH = 0, startM = 0;

            if (isLiveTimer) {
                startH = block.liveTimer.startHour;
                startM = block.liveTimer.startMin;
                topPx = (startH * 40) + ((startM / 60) * 40);
                const elapsedMs = block.liveTimer.accumulatedMs + (block.liveTimer.runningSince ? (Date.now() - block.liveTimer.runningSince) : 0);
                heightPx = Math.max((elapsedMs / 3600000) * 40, 4);
            } else {
                if (!block.timeRange) {
                    const autoStartH = autoHourOffset;
                    const autoEndH = Math.min(23, autoStartH + Math.ceil(block.hours || 1));
                    block.timeRange = `${String(autoStartH).padStart(2, '0')}:00 to ${String(autoEndH).padStart(2, '0')}:00`;
                    autoHourOffset = autoEndH;
                }

                const rangeParts = block.timeRange.split(' to ');
                if (rangeParts.length !== 2) return;

                const [rangeStartH, rangeStartM] = rangeParts[0].split(':').map(Number);
                const [endH, endM] = rangeParts[1].split(':').map(Number);
                startH = rangeStartH;
                startM = rangeStartM;

                topPx = (startH * 40) + ((startM / 60) * 40);
                const durationHrs = (endH + (endM / 60)) - (startH + (startM / 60));
                heightPx = Math.max(durationHrs * 40, 18);
            }

            const color = getCategoryColor(block.category);

            const vBlock = document.createElement('div');
            vBlock.className = `visual-block ${blockType}${isUntimed(block) ? ' untimed' : ''}`;
            if (isLiveTimer) {
                vBlock.classList.add('live-timer-running');
                vBlock.dataset.timerDate = dateKey;
                vBlock.dataset.timerIndex = index;
            }
            if (selectedBlockReference && selectedBlockReference.dateKey === dateKey && selectedBlockReference.index === index) {
                vBlock.classList.add('selected-block');
            }
            if (armedMoveBlockRef && armedMoveBlockRef.dateKey === dateKey && armedMoveBlockRef.index === index) {
                vBlock.classList.add('move-armed');
            }
            vBlock.style.top = `${topPx}px`;
            vBlock.style.height = `${heightPx}px`;
            vBlock.style.backgroundColor = color;
            vBlock.style.setProperty('--block-color', color); // #66 used by the see-through Note style
            vBlock.style.cursor = isLiveTimer ? 'default' : 'grab';
            vBlock.draggable = !isLiveTimer;

            // Single-click/tap to select only — enables the move drag on
            // desktop and Ctrl+Delete/Supr without popping the edit box open
            // every time. Double-click/tap (below) is what opens the editor.
            vBlock.addEventListener('click', (e) => {
                e.stopPropagation();
                setSelectedBlock(dateKey, index);
            });

            // Double-tap on an existing activity now opens the same
            // quick-action menu long-press does (Move/Resize/Delete
            // first, Edit Details last - see the menu's own reordering)
            // rather than jumping straight to the edit-details form.
            // Double-tapping EMPTY space is unaffected - that's a
            // different listener entirely (on the hour slot, further
            // down) and still opens the create-new-activity modal.
            vBlock.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                openBlockContextMenu(e, dateKey, index, block.category, blockType);
            });
            addDoubleTapListener(vBlock, (e) => openBlockContextMenu(e, dateKey, index, block.category, blockType));

            // Right-click context menu
            vBlock.addEventListener('contextmenu', (e) => {
                openBlockContextMenu(e, dateKey, index, block.category, blockType);
            });

            vBlock.addEventListener('dragstart', (e) => {
                const blockRect = vBlock.getBoundingClientRect();
                draggedBlockInfo = { 
                    source: 'calendar',
                    sourceDate: dateKey, 
                    index: index, 
                    grabOffsetY: e.clientY - blockRect.top 
                };
                vBlock.style.opacity = '0.3';
            });

            vBlock.addEventListener('dragend', () => {
                vBlock.style.opacity = blockType === 'projected' ? '0.55' : '1';
            });

            // --- TOUCH: move + long-press (mirrors dragstart/drop and
            // contextmenu above, since neither HTML5 drag-and-drop nor
            // right-click work on touch devices). ---
            //
            // IMPORTANT: this used to hijack the gesture into a block-drag
            // the instant the finger moved more than 8px in ANY direction,
            // with .visual-block set to touch-action:none so the browser
            // never got a chance to scroll natively either. That meant any
            // swipe that started on top of a block (which, with wide
            // multi-day blocks, can be most of the visible grid) never
            // scrolled the big calendar - a plain flick was indistinguishable
            // from "start dragging this block". Now a quick swipe is left
            // alone (never preventDefault'ed) so the browser's native
            // scrolling - horizontal on the calendar's own scroller,
            // vertical on the page - just handles it, exactly like it does
            // over the empty (non-block) parts of the grid. Only a
            // deliberate press-and-hold (same 500ms used for the context
            // menu) "arms" the block; a hold that's then dragged repositions
            // the block, a hold that's released in place opens the context
            // menu, same as before.
            vBlock.addEventListener('touchstart', (e) => {
                if (e.target.closest('.resize-handle')) return;
                if (isLiveTimer) return; // don't let a touch-drag reposition a block that's being driven by an active timer

                const touch = e.touches[0];
                const rect = vBlock.getBoundingClientRect();
                const startX = touch.clientX;
                const startY = touch.clientY;
                const grabOffsetX = startX - rect.left;
                const grabOffsetY = startY - rect.top;
                let armed = false;      // long-press completed, ready to drag or open menu
                let dragging = false;   // actively repositioning the block
                let released = false;   // gesture ended (guards the timer firing late)
                const SCROLL_CANCEL_PX = 10; // movement beyond this before arming = treat as a scroll

                // Claim the gesture so the calendar's own scroll handler
                // (setupBigCalendarHorizontalScroll) leaves it alone while
                // we're deciding what it is - released the moment we decide
                // it's actually a swipe (below) so scrolling can take over.
                calendarBlockGestureActive = true;

                const beginDrag = () => {
                    dragging = true;
                    setSelectedBlock(dateKey, index);
                    vBlock.style.position = 'fixed';
                    vBlock.style.left = `${rect.left}px`;
                    vBlock.style.top = `${rect.top}px`;
                    vBlock.style.width = `${rect.width}px`;
                    vBlock.style.height = `${rect.height}px`;
                    vBlock.style.zIndex = '9999';
                    vBlock.style.opacity = '0.85';
                    vBlock.style.pointerEvents = 'none';
                };

                const longPressTimer = setTimeout(() => {
                    if (released) return;
                    armed = true;
                    if (navigator.vibrate) navigator.vibrate(30);
                }, 500);

                const onTouchMove = (moveEvt) => {
                    const t = moveEvt.touches[0];
                    const dx = t.clientX - startX;
                    const dy = t.clientY - startY;

                    if (dragging) {
                        moveEvt.preventDefault();
                        vBlock.style.left = `${t.clientX - grabOffsetX}px`;
                        vBlock.style.top = `${t.clientY - grabOffsetY}px`;
                        return;
                    }

                    if (armed) {
                        // Held still long enough, now moving: this is a drag.
                        moveEvt.preventDefault();
                        beginDrag();
                        vBlock.style.left = `${t.clientX - grabOffsetX}px`;
                        vBlock.style.top = `${t.clientY - grabOffsetY}px`;
                        return;
                    }

                    if (Math.abs(dx) > SCROLL_CANCEL_PX || Math.abs(dy) > SCROLL_CANCEL_PX) {
                        // Moved before the hold armed it - this is a swipe to
                        // scroll the calendar, not a drag. Back off entirely
                        // (never preventDefault) so the calendar's own
                        // scroll handler can pick this same gesture up from
                        // here, same as it would over a blank grid cell.
                        clearTimeout(longPressTimer);
                        document.removeEventListener('touchmove', onTouchMove);
                        document.removeEventListener('touchend', onTouchEnd);
                        calendarBlockGestureActive = false;
                    }
                };

                const onTouchEnd = (endEvt) => {
                    document.removeEventListener('touchmove', onTouchMove);
                    document.removeEventListener('touchend', onTouchEnd);
                    clearTimeout(longPressTimer);
                    released = true;
                    calendarBlockGestureActive = false;

                    if (dragging) {
                        endEvt.preventDefault();
                        const touch2 = endEvt.changedTouches[0];
                        const dropTarget = document.elementFromPoint(touch2.clientX, touch2.clientY);
                        const targetCol = dropTarget ? dropTarget.closest('.matrix-day-col') : null;

                        if (targetCol) {
                            const colRect = targetCol.getBoundingClientRect();
                            const rawY = touch2.clientY - colRect.top - grabOffsetY;
                            const rawMinutes = (rawY / 40) * 60;
                            const snappedMinutes = Math.max(0, Math.min(23 * 60 + 45, Math.round(rawMinutes / 15) * 15));
                            const targetHour = Math.floor(snappedMinutes / 60);
                            const targetMins = snappedMinutes % 60;
                            moveTimeBlockAbsolute(dateKey, index, targetCol.dataset.date, targetHour, targetMins);
                        } else {
                            vBlock.style.position = '';
                            vBlock.style.left = '';
                            vBlock.style.top = `${topPx}px`;
                            vBlock.style.width = '';
                            vBlock.style.height = `${heightPx}px`;
                            vBlock.style.zIndex = '';
                            vBlock.style.pointerEvents = '';
                            vBlock.style.opacity = blockType === 'projected' ? '0.55' : '1';
                        }
                        return;
                    }

                    // Held still and released without dragging - open the
                    // context menu now (deferred from the timer so a
                    // press-then-swipe never fires it), suppressing the
                    // trailing synthetic click so it doesn't also pop the
                    // edit modal on top of it.
                    if (armed) {
                        endEvt.preventDefault();
                        openBlockContextMenu(
                            { clientX: startX, clientY: startY, preventDefault: () => {}, stopPropagation: () => {} },
                            dateKey, index, block.category, blockType
                        );
                        return;
                    }

                    // Plain quick tap (never armed, never dragged) - let the
                    // browser fire its normal click so the block's own click
                    // handler (edit modal) runs.
                };

                document.addEventListener('touchmove', onTouchMove, { passive: false });
                document.addEventListener('touchend', onTouchEnd);
            });

            // #117 planned vs done: actual blocks done inside a plan sit inside it,
            // the plan shows how much of it you did
            let planBadge = '', planStartBtn = '';
            if (blockType === 'actual' && planLinks.linked.has(index)) vBlock.classList.add('in-plan');
            if (blockType === 'projected') {
                const acts = planLinks.plans.get(index);
                const pst = planState.get(index);
                if (block.id) vBlock.dataset.planId = block.id;
                if (block.commit) vBlock.classList.add('plan-commit');
                if (pst) {
                    vBlock.title = planReportText(pst.rep);
                    if (pst.kept) {
                        vBlock.classList.add('plan-kept');
                        planBadge = ` <span class="plan-seal" title="${currentLang === 'es' ? 'Plan cumplido' : 'Plan kept'}">✓</span>`;
                    } else {
                        vBlock.classList.add('plan-filling');
                        const dur = pst.pt[1] - pst.pt[0];
                        planStartBtn = pst.segs.map(sg => `<div class="plan-fill" style="top:${((sg[0] - pst.pt[0]) / dur * 100).toFixed(2)}%;height:${((sg[1] - sg[0]) / dur * 100).toFixed(2)}%"></div>`).join('');
                        planBadge = ` <span class="plan-pct ${pst.rep.pct >= 50 ? 'pct-mid' : 'pct-low'}">${pst.rep.pct}%</span>`;
                    }
                } else if (block.commit && acts && acts.length) {
                    const rep = planReport(block, acts);
                    if (rep) {
                        vBlock.classList.add('plan-has-done');
                        planBadge = ` <span class="plan-pct ${rep.pct >= 90 ? 'pct-good' : rep.pct >= 50 ? 'pct-mid' : 'pct-low'}">${rep.pct}%</span>`;
                        vBlock.title = planReportText(rep);
                    }
                } else if (isTodayCol && !isUntimed(block)) {
                    planStartBtn = `<button type="button" class="plan-start-btn" title="${currentLang === 'es' ? 'Empezar esta actividad ahora' : 'Start this now'}">▶</button>`;
                }
            }
            vBlock.innerHTML = `${planStartBtn}
                <div class="visual-block-title">${blockType === 'projected' ? (block.commit ? '<span class="commit-mark" title="' + (currentLang === 'es' ? 'Compromiso' : 'Commitment') + '">🎯</span> ' : '🌫️ ') : ''}${escapeHtml(block.category)}${planBadge}${(block.remind !== undefined && block.remind !== null) ? ` <span class="block-reminder-bell" title="Reminder ${block.remind ? block.remind + ' min before' : 'when it starts'}">🔔</span>` : ''}</div>
                <div style="font-size:0.65rem; line-height:1.1;">${escapeHtml(block.name || '')}</div>
                <div class="visual-block-time">${escapeHtml(block.timeRange)}</div>
                <div class="resize-handle"></div>
            `;

            const psb = vBlock.querySelector('.plan-start-btn'); // #117
            if (psb) {
                ['mousedown', 'touchstart', 'dblclick'].forEach(ev => psb.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
                psb.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); startPlannedBlock(dateKey, index); });
            }
            // Resize handle
            const handle = vBlock.querySelector('.resize-handle');
            handle.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                vBlock.draggable = false;
                const startY = e.clientY;
                const startHeight = heightPx;

                const onMouseMove = (moveEvt) => {
                    const deltaY = moveEvt.clientY - startY;
                    const rawMins = ((startHeight + deltaY) / 40) * 60;
                    const snappedMins = Math.max(15, Math.round(rawMins / 15) * 15);
                    vBlock.style.height = `${(snappedMins / 60) * 40}px`;
                };

                const onMouseUp = () => {
                    document.removeEventListener('mousemove', onMouseMove);
                    document.removeEventListener('mouseup', onMouseUp);
                    vBlock.draggable = true;
                    resizeTimeBlock(dateKey, index, startH, startM, parseFloat(vBlock.style.height) / 40);
                };

                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
            });

            // Touch resize — same logic as the mousedown handler above.
            handle.addEventListener('touchstart', (e) => {
                e.stopPropagation();
                e.preventDefault();
                calendarBlockGestureActive = true;
                const touch = e.touches[0];
                const startY = touch.clientY;
                const startHeight = heightPx;

                const onTouchMove = (moveEvt) => {
                    moveEvt.preventDefault();
                    const t = moveEvt.touches[0];
                    const deltaY = t.clientY - startY;
                    const rawMins = ((startHeight + deltaY) / 40) * 60;
                    const snappedMins = Math.max(15, Math.round(rawMins / 15) * 15);
                    vBlock.style.height = `${(snappedMins / 60) * 40}px`;
                };

                const onTouchEnd = () => {
                    document.removeEventListener('touchmove', onTouchMove);
                    document.removeEventListener('touchend', onTouchEnd);
                    calendarBlockGestureActive = false;
                    resizeTimeBlock(dateKey, index, startH, startM, parseFloat(vBlock.style.height) / 40);
                };

                document.addEventListener('touchmove', onTouchMove, { passive: false });
                document.addEventListener('touchend', onTouchEnd);
            }, { passive: false });

            dayCol.appendChild(vBlock);
        });

    // Live "now" line, only on today's own column - same visual/update
    // mechanism as the Today strip's line (see updateAllNowLines below),
    // since both the big calendar and the Today strip build their day
    // columns through this same shared function.
    if (dateKey === formatDateKey(new Date())) {
        const nowLine = document.createElement('div');
        nowLine.className = 'calendar-now-line';
        nowLine.innerHTML = '<span class="calendar-now-line-label"></span>';
        dayCol.appendChild(nowLine);

        // #61 The "Fill gap" + button that used to sit here was removed.
    }

    stackOverlappingBlocks(dayCol); // #196
    return dayCol;
}

// The latest end time (in minutes since midnight) among today's real,
// completed activities - planned/projected blocks don't count, since
// the whole point is "what have I ACTUALLY been doing since then".
// Returns 0 (midnight) if nothing's logged yet today.
function getLatestActualBlockEndMinutes(dateKey) {
    const blocks = timeData[dateKey] || [];
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    let latest = 0;
    blocks.forEach(block => {
        if ((block.type || 'actual') !== 'actual' || !block.timeRange) return;
        const parts = block.timeRange.split(' to ');
        if (parts.length !== 2) return;
        const [endH, endM] = parts[1].split(':').map(Number);
        const endMinutes = endH * 60 + endM;
        // Only counts blocks that have ALREADY ended by now - a block
        // later than the current time (e.g. something logged ahead of
        // time) must never count as "the last thing that happened", or
        // the gap calculation goes negative and silently produces no
        // button anywhere on the page.
        if (endMinutes > latest && endMinutes <= nowMinutes) latest = endMinutes;
    });
    return latest;
}

// Opens the normal Add Activity modal, pre-filled with the exact gap
// boundaries (see the Fill Gap button above) - category/notes are the
// only thing left to fill in.
function openGapFillModal(dateKey, startMinutes, endMinutes) {
    const startH = Math.floor(startMinutes / 60), startM = startMinutes % 60;
    openQuickAddModal(dateKey, startH, null);
    const startInput = document.getElementById('modal-start-time');
    const endInput = document.getElementById('modal-end-time');
    if (startInput) startInput.value = `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')}`;
    if (endInput) {
        const endH = Math.floor(endMinutes / 60), endM = endMinutes % 60;
        endInput.value = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
    }
}

// Renders the Today strip - a single-day mirror of the big calendar,
// sitting next to the Chronometer (see the HTML comment on that
// section for the full reasoning). Rebuilds its one day column using
// buildDayColumnEl(todayKey) - the exact same function the big weekly
// calendar uses for each of its 7 columns - so this is never a
// separate, could-drift-out-of-sync implementation; it's literally
// reading and writing the same timeData[todayKey] the big calendar
// does.
function renderTodayStrip() {
    const timeCol = document.getElementById('today-strip-time-col');
    const timeColRight = document.getElementById('today-strip-time-col-right');
    const dayWrap = document.getElementById('today-strip-day-wrap');
    const dateLabel = document.getElementById('today-strip-date-label');
    const nowLine = document.getElementById('today-now-line');
    if (!timeCol || !dayWrap) return;

    const now = new Date();
    const todayKey = formatDateKey(now);

    if (dateLabel) {
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const es166 = typeof currentLang !== 'undefined' && currentLang === 'es';
        const dl = now.toLocaleDateString(es166 ? 'es-ES' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' }); // #166 in the app's language
        dateLabel.textContent = dl.charAt(0).toUpperCase() + dl.slice(1);
        void dayNames; void monthNamesShort;
    }

    if (timeCol.children.length !== 24) {
        timeCol.innerHTML = '';
        for (let h = 0; h < 24; h++) {
            const slot = document.createElement('div');
            slot.className = 'time-slot-label';
            slot.innerText = `${String(h).padStart(2, '0')}:00`;
            timeCol.appendChild(slot);
        }
    }
    // Mirrors the left-hand hour labels on the right edge too - same
    // reasoning as the big calendar (see renderVisualMatrix): once
    // this strip is scrolled or a phone screen is narrow, having hour
    // context on both sides means you're never without it.
    if (timeColRight && timeColRight.children.length !== 24) {
        timeColRight.innerHTML = '';
        for (let h = 0; h < 24; h++) {
            const slot = document.createElement('div');
            slot.className = 'time-slot-label';
            slot.innerText = `${String(h).padStart(2, '0')}:00`;
            timeColRight.appendChild(slot);
        }
    }

    const existingDayCol = dayWrap.querySelector('.matrix-day-col');
    if (existingDayCol) existingDayCol.remove();
    const dayColEl = buildDayColumnEl(todayKey);
    // Insert before the now-line element (which is always the last
    // child of dayWrap) so the line visually sits on top of the column.
    dayWrap.insertBefore(dayColEl, nowLine);
    dayColEl.querySelectorAll('.visual-block').forEach(v => { if (v.style.backgroundColor) v.style.setProperty('--bk', v.style.backgroundColor); }); // #166 pastel blocks (look B)

    // #102 the same daily totals under Today's calendar
    const sumBox = document.getElementById('today-strip-sum');
    if (sumBox) {
        sumBox.innerHTML = '';
        if (dayTotalsOn('today')) { const el = buildDaySummaryEl(todayKey); el.classList.add('mx-sum-today'); sumBox.appendChild(el); }
    }
    updateDayTotalsToggles();

    updateTodayNowLine();
}

// Positions the red "now" line at the correct height for the current
// time (40px per hour, matching the calendar's own scale) and updates
// its time label. Called on every full render, and also every tick of
// the existing live-timer interval below, so it drifts by at most a
// second or two even if you leave the tab open a long time.
function updateTodayNowLine() {
    const now = new Date();
    const minutesSinceMidnight = (now.getHours() * 60) + now.getMinutes();
    const topPx = (minutesSinceMidnight / 60) * 40;
    const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`; // #166 one format: 24 h

    const nowLine = document.getElementById('today-now-line');
    const label = document.getElementById('today-now-line-label');
    if (nowLine) {
        nowLine.style.top = `${topPx}px`;
        if (label) label.textContent = timeLabel;
    }

    // The big calendar's own now-line (see buildDayColumnEl) - only
    // exists on today's column, but querySelectorAll handles it
    // generically without needing to know which day that is here.
    document.querySelectorAll('.calendar-now-line').forEach(line => {
        line.style.top = `${topPx}px`;
        const lineLabel = line.querySelector('.calendar-now-line-label');
        if (lineLabel) lineLabel.textContent = timeLabel;
    });

    const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const stopwatchLinkNowLabel = document.getElementById('stopwatch-link-now-label');
    if (stopwatchLinkNowLabel) stopwatchLinkNowLabel.textContent = `· ${monthNamesShort[now.getMonth()]} ${now.getDate()}, ${timeLabel}`;
}

function renderVisualMatrix() {
    _pfOn = true; // #133 the category filter only applies to the big calendar
    try { return renderVisualMatrixInner(); } finally { _pfOn = false; updatePlannerFilterBtn(); }
}
function renderVisualMatrixInner() {
    const matrixGrid = document.getElementById('matrix-grid');
    if (!matrixGrid) return;
    applyPlannerWidth(); // #115
    updatePlannerChronoBtn(); // #125
    if (renderPlannerAltView()) return; // #113 Month / Year view

    matrixGrid.innerHTML = '';

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const parts = selectedDateStr.split('-');
    const selDate = new Date(parts[0], parts[1] - 1, parts[2]);

    const sunday = new Date(selDate);
    sunday.setDate(selDate.getDate() - selDate.getDay());

    // Week nav label (below the grid) - "Aug 16 - Aug 22, 2026" style range
    // for whichever week is currently on screen.
    const weekNavLabel = document.getElementById('week-nav-label');
    if (weekNavLabel) {
        const saturday = new Date(sunday);
        saturday.setDate(sunday.getDate() + 6);
        const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const startLabel = `${monthNamesShort[sunday.getMonth()]} ${sunday.getDate()}`;
        const endLabel = sunday.getMonth() === saturday.getMonth()
            ? `${saturday.getDate()}`
            : `${monthNamesShort[saturday.getMonth()]} ${saturday.getDate()}`;
        weekNavLabel.innerText = `${startLabel} – ${endLabel}, ${saturday.getFullYear()}`;
        weekNavLabel.insertAdjacentHTML('beforeend', `<span class="wk-of">${weekOfMonthLabel(selDate)}</span>`); // #118
    }

    // Corner Header
    const timeHeader = document.createElement('div');
    timeHeader.className = 'matrix-header';
    timeHeader.innerText = 'Time';
    matrixGrid.appendChild(timeHeader);

    // Day Headers
    for (let i = 0; i < 7; i++) {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        const header = document.createElement('div');
        header.className = 'matrix-header';
        if (formatDateKey(d) === selectedDateStr) {
            header.style.color = 'var(--accent)';
            header.style.fontWeight = 'bold';
        }
        if (document.documentElement.classList.contains('beta-rail')) { // #91 polished day header (Beta look B)
            header.classList.add('mh-split');
            if (formatDateKey(d) === formatDateKey(new Date())) header.classList.add('mh-today');
            header.innerHTML = `<span class="mh-dow">${days[i]}</span><span class="mh-num">${d.getDate()}</span>`;
        } else header.innerText = `${days[i]} ${d.getDate()}`;
        matrixGrid.appendChild(header);
    }

    // Mirrors the corner "Time" header on the right edge too, matching
    // the extra time column appended after the day columns below - same
    // reasoning as the Today strip (see renderTodayStrip): once this
    // grid is scrolled sideways or the screen is narrow, the hour
    // labels on the left scroll out of view first, so having them on
    // the right too means you're never without them.
    const timeHeaderRight = document.createElement('div');
    timeHeaderRight.className = 'matrix-header';
    timeHeaderRight.innerText = 'Time';
    matrixGrid.appendChild(timeHeaderRight);

    // Time Column
    const timeCol = document.createElement('div');
    timeCol.className = 'matrix-time-col';
    for (let h = 0; h < 24; h++) {
        const slot = document.createElement('div');
        slot.className = 'time-slot-label';
        slot.innerText = `${String(h).padStart(2, '0')}:00`;
        timeCol.appendChild(slot);
    }
    matrixGrid.appendChild(timeCol);

    // 7 Day Columns
    for (let i = 0; i < 7; i++) {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        const dateKey = formatDateKey(d);

        matrixGrid.appendChild(buildDayColumnEl(dateKey));
    }

    // Right-edge mirror of the left time column (see the header mirror above).
    const timeColRight = document.createElement('div');
    timeColRight.className = 'matrix-time-col';
    for (let h = 0; h < 24; h++) {
        const slot = document.createElement('div');
        slot.className = 'time-slot-label';
        slot.innerText = `${String(h).padStart(2, '0')}:00`;
        timeColRight.appendChild(slot);
    }
    matrixGrid.appendChild(timeColRight);

    // #99 Daily totals row under each day (sum per category + day total)
    updateDayTotalsToggles();
    if (!dayTotalsOn('big')) return;
    matrixGrid.appendChild(Object.assign(document.createElement('div'), { className: 'mx-sum-edge' }));
    for (let i = 0; i < 7; i++) {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        matrixGrid.appendChild(buildDaySummaryEl(formatDateKey(d)));
    }
    matrixGrid.appendChild(Object.assign(document.createElement('div'), { className: 'mx-sum-edge' }));

    // #103 Week totals: one extra row under the days, everything added up
    const weekKeys = [];
    for (let i = 0; i < 7; i++) { const d = new Date(sunday); d.setDate(sunday.getDate() + i); weekKeys.push(formatDateKey(d)); }
    const weekEl = buildDaySummaryEl(weekKeys);
    weekEl.classList.add('mx-sum-week');
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    weekEl.insertAdjacentHTML('afterbegin', `<div class="mx-sum-week-label">${es ? 'Total de la semana' : 'Week total'}</div>`);
    matrixGrid.appendChild(weekEl);
}

function daySumHours(b) {
    if (b.liveTimer && !b.liveTimer.finished) {
        return ((b.liveTimer.accumulatedMs || 0) + (b.liveTimer.runningSince ? Date.now() - b.liveTimer.runningSince : 0)) / 3600000;
    }
    return countedHours(b);
}
function fmtSumHours(h) { const m = Math.round(h * 60); const hh = Math.floor(m / 60), mm = m % 60; return hh ? (mm ? `${hh}h ${mm}m` : `${hh}h`) : `${mm}m`; }
function buildDaySummaryEl(dateKey) {
    const el = document.createElement('div');
    el.className = 'mx-sum';
    const totals = {};
    (Array.isArray(dateKey) ? dateKey : [dateKey]).flatMap(k => timeData[k] || []).forEach(b => {
        if ((b.type || 'actual') !== 'actual') return; // #185 totals keep every category even while filtering
        const h = daySumHours(b);
        if (h < 1 / 60) return;
        const c = b.category || 'General', k = c.toLowerCase();
        (totals[k] = totals[k] || { c, h: 0 }).h += h;
    });
    const rows = Object.values(totals).sort((a, b) => b.h - a.h);
    const total = rows.reduce((s, r) => s + r.h, 0);
    const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    if (!rows.length) { el.innerHTML = '<div class="mx-sum-total mx-sum-none">–</div>'; return el; }
    // #103 just the category pills (same style as the day's activity list) + total
    const pills = rows.map(r => {
        const col = getCategoryColor(r.c);
        return `<div class="category-day-total-pill mx-sum-pill${plannerFocusCat ? (String(r.c).toLowerCase() === plannerFocusCat ? ' pf-sel' : ' pf-dim') : ''}" data-cat="${esc(r.c)}" style="border-color:${col};" title="${esc(r.c)} · ${fmtSumHours(r.h)}"><span class="mx-sum-pill-name" style="color:${col};">${esc(r.c)}</span><span class="mx-sum-pill-sep">&nbsp;·&nbsp;</span><span class="mx-sum-pill-h">${fmtSumHours(r.h)}</span></div>`;
    }).join('');
    el.innerHTML = `<div class="mx-sum-pills">${pills}</div><div class="mx-sum-total">${fmtSumHours(total)}</div>`;
    return el;
}

// #113 Big calendar Week / Month / Year views (Beta look B).
// Same calendar, three zoom levels. Month: every day with its total and
// its top categories. Year: 12 small months, each day shaded by hours.
// Click a day to open its week. Remembered in localStorage.
// #118 "3rd week of December" / "3ª semana de diciembre"
function weekOfMonthLabel(d, short) {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const n = Math.ceil((d.getDate() + new Date(d.getFullYear(), d.getMonth(), 1).getDay()) / 7);
    const MN = es ? ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
                  : ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const ord = es ? `${n}ª` : n + (['th','st','nd','rd'][n] || 'th');
    if (short) return es ? `${ord} semana` : `${ord} week`;
    return es ? `${ord} semana de ${MN[d.getMonth()]}` : `${ord} week of ${MN[d.getMonth()]}`;
}
// #125 Live chronometer from the big calendar header (look B): start one
// right now with a category, then pause / finish it from the same button.
function plannerChronoElapsed() {
    if (!activeLiveTimerRef) return null;
    const b = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    if (!b || !b.liveTimer || b.liveTimer.finished) return null;
    return { b, ms: (b.liveTimer.accumulatedMs || 0) + (b.liveTimer.runningSince ? Date.now() - b.liveTimer.runningSince : 0), running: !!b.liveTimer.runningSince };
}
function updatePlannerChronoBtn() {
    const btn = document.getElementById('planner-chrono-btn');
    if (!btn) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const st = plannerChronoElapsed();
    const esc = v => String(v || '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const wrap = document.getElementById('planner-chrono-wrap'); if (wrap) wrap.classList.toggle('pcw-idle', !st); // #181
    const pl = document.getElementById('pci-label'); if (pl) { const t = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4M12 2v3"/></svg><span>' + (es ? 'Cronómetro' : 'Chronometer') + '</span>'; if (pl.innerHTML !== t) pl.innerHTML = t; } // #187
    const pc = document.getElementById('pci-cat'), pd = document.getElementById('pci-desc'), ps = document.getElementById('pci-start');
    if (pc) { pc.placeholder = es ? 'Categoría' : 'Category'; pd.placeholder = es ? 'Descripción (opcional)' : 'Description (optional)'; const t = '▶ ' + (es ? 'Empezar' : 'Start'); if (ps.textContent !== t) ps.textContent = t; }
    const pp = document.getElementById('pci-pause'), pf = document.getElementById('pci-finish'); // #182 Pause / Finish next to the running chip (laptop)
    if (pp && st) { const t1 = st.running ? (es ? '⏸ Pausar' : '⏸ Pause') : (es ? '▶ Seguir' : '▶ Resume'), t2 = '✓ ' + (es ? 'Terminar' : 'Finish'); if (pp.textContent !== t1) pp.textContent = t1; if (pf.textContent !== t2) pf.textContent = t2; }
    if (!st) { btn.classList.remove('on', 'paused'); btn.innerHTML = `<span class="pcb-play">▶</span>${es ? 'Cronómetro' : 'Chronometer'}`; return; }
    btn.classList.add('on'); btn.classList.toggle('paused', !st.running);
    btn.innerHTML = `<span class="pcb-dot"></span><span class="pcb-cat">${esc(st.b.category)}</span><span class="pcb-time">${timeToString(st.ms).slice(0, 8)}</span>`;
}
function closePlannerChronoPop() { const pop = document.getElementById('planner-chrono-pop'); if (pop) pop.style.display = 'none'; }
function togglePlannerChronoPop() {
    const pop = document.getElementById('planner-chrono-pop');
    if (!pop) return;
    if (pop.style.display !== 'none') { closePlannerChronoPop(); return; }
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const st = plannerChronoElapsed();
    if (!st) {
        pop.innerHTML = `<div class="pcp-title">${es ? 'Empezar ahora' : 'Start now'}</div>
            <div class="pcp-row pcp-catrow"><input type="text" id="pcp-cat" placeholder="${es ? 'Categoría' : 'Category'}" autocomplete="off">
            <button type="button" class="pcp-start" onclick="startPlannerChrono()">▶ ${es ? 'Empezar' : 'Start'}</button></div>
            <input type="text" id="pcp-desc" placeholder="${es ? 'Descripción (opcional)' : 'Description (optional)'}" autocomplete="off">`;
        pop.style.display = '';
        const cat = pop.querySelector('#pcp-cat'); // #180 no auto-focus: the category list opens only when you tap the box
        // #130 after choosing a category, jump to the description so the picker closes and Start stays in view
        cat.addEventListener('change', () => { const d = pop.querySelector('#pcp-desc'); if (d) setTimeout(() => d.focus(), 0); });
        pop.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') startPlannerChrono(); if (e.key === 'Escape') closePlannerChronoPop(); }));
        // #180 the popup sits inside the calendar's <summary>: a space typed in a box must not
        // reach it, or the browser treats it as a click and the popup closes
        pop.querySelector('#pcp-desc').addEventListener('focus', () => { if (typeof closeCatPicker === 'function') closeCatPicker(); });
        pop.addEventListener('keydown', e => { if (e.key === ' ' && e.target.matches('input, textarea')) e.stopPropagation(); });
        pop.addEventListener('keyup', e => { if (e.key === ' ' && e.target.matches('input, textarea')) { e.preventDefault(); e.stopPropagation(); } });
    } else {
        pop.innerHTML = `<div class="pcp-title">${es ? 'En curso' : 'Running'}: ${String(st.b.category || '').replace(/[&<>"]/g, '')}</div>
            <div class="pcp-row"><button type="button" class="pcp-sec" onclick="pauseResumeLiveTimer(); closePlannerChronoPop(); updatePlannerChronoBtn();">${st.running ? (es ? '⏸ Pausar' : '⏸ Pause') : (es ? '▶ Seguir' : '▶ Resume')}</button>
            <button type="button" class="pcp-start" onclick="finishLiveTimer(); closePlannerChronoPop(); updatePlannerChronoBtn();">✓ ${es ? 'Terminar' : 'Finish'}</button></div>`;
        pop.style.display = '';
    }
}
function startPlannerChrono() {
    const cat = (document.getElementById('pcp-cat') || {}).value || '';
    const desc = (document.getElementById('pcp-desc') || {}).value || '';
    const now = new Date();
    if (beginLiveTimer(formatDateKey(now), now.getHours(), now.getMinutes(), cat.trim() || 'General', desc.trim())) closePlannerChronoPop();
    updatePlannerChronoBtn();
}
document.addEventListener('click', e => { if (!e.target.closest('#planner-chrono-wrap') && !e.target.closest('#cat-picker')) closePlannerChronoPop(); });
setInterval(() => { if (activeLiveTimerRef) updatePlannerChronoBtn(); }, 1000);

function plannerViewMode() {
    if (!document.documentElement.classList.contains('beta-rail')) return 'week';
    try { const v = localStorage.getItem('nabuPlannerView'); return v === 'month' || v === 'year' ? v : 'week'; } catch (_) { return 'week'; }
}
function setPlannerView(v) {
    try { localStorage.setItem('nabuPlannerView', v); } catch (_) {}
    renderVisualMatrix();
}
// #115 Compact / Wide big calendar (look B). Compact = the old, narrower
// size: the whole week sits together like a planner page.
function plannerWidthMode() { try { return localStorage.getItem('nabuPlannerWidth') === 'compact' ? 'compact' : 'wide'; } catch (_) { return 'wide'; } }
function applyPlannerWidth() {
    const compact = plannerWidthMode() === 'compact';
    document.documentElement.classList.toggle('planner-compact', compact);
    const b = document.getElementById('planner-width-btn');
    if (!b) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const ic = compact
        ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h6M6 9l3 3-3 3M21 12h-6M18 9l-3 3 3 3"/></svg>'
        : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>';
    b.innerHTML = ic + `<span>${compact ? (es ? 'Compacto' : 'Compact') : (es ? 'Ancho' : 'Wide')}</span>`;
    b.title = compact ? (es ? 'Calendario compacto · clic para ancho' : 'Compact calendar · click for wide') : (es ? 'Calendario ancho · clic para compacto' : 'Wide calendar · click for compact');
}
function togglePlannerWidth() {
    try { localStorage.setItem('nabuPlannerWidth', plannerWidthMode() === 'compact' ? 'wide' : 'compact'); } catch (_) {}
    applyPlannerWidth();
    window.dispatchEvent(new Event('resize'));
}
function openPlannerWeekOf(dateKey) {
    selectedDateStr = dateKey;
    const p = dateKey.split('-');
    currentDate = new Date(p[0], p[1] - 1, p[2]);
    try { localStorage.setItem('nabuPlannerView', 'week'); } catch (_) {}
    refreshApp();
}
function openPlannerMonthOf(dateKey) {
    selectedDateStr = dateKey;
    const p = dateKey.split('-');
    currentDate = new Date(p[0], p[1] - 1, p[2]);
    try { localStorage.setItem('nabuPlannerView', 'month'); } catch (_) {}
    refreshApp();
}
// #133 Filter the big calendar to ONE category (week / month / year).
// In memory only, so a fresh visit always shows everything.
let plannerFocusCat = null, _pfOn = false;
function pfSkip(b) { return _pfOn && !!plannerFocusCat && (b.category || 'General').toLowerCase() !== plannerFocusCat; }
function setPlannerFocus(c) {
    plannerFocusCat = c ? String(c).toLowerCase() : null;
    closePlannerFilterPop();
    renderVisualMatrix();
}
function updatePlannerFilterBtn() {
    const btn = document.getElementById('planner-filter-btn');
    if (!btn) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const icon = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>';
    const plTxt = typeof activePlaneFilter !== 'undefined' && activePlaneFilter !== 'all' ? (activePlaneFilter === 'actual' ? (es ? 'Hecho' : 'Completed') : (es ? 'Planeado' : 'Planned')) : ''; // #186
    if (!plannerFocusCat) { btn.classList.toggle('pf-plane-on', !!plTxt); btn.classList.remove('on'); btn.style.removeProperty('--pfc'); btn.innerHTML = `${icon}<span>${plTxt || (es ? 'Filtrar' : 'Filter')}</span>`; btn.title = es ? 'Ver solo una categoría' : 'Show only one category'; return; }
    btn.classList.add('on'); btn.style.setProperty('--pfc', getCategoryColor(plannerFocusCat));
    btn.innerHTML = `<span class="pfb-dot"></span><span class="pfb-name">${esc(plannerFocusCat)}</span><span class="pfb-x" title="${es ? 'Quitar filtro' : 'Clear filter'}">✕</span>`;
    btn.title = es ? 'Cambiar categoría' : 'Change category';
}
function closePlannerFilterPop() { const p = document.getElementById('planner-filter-pop'); if (p) p.style.display = 'none'; }
function togglePlannerFilterPop(e) {
    if (e && e.target.closest('.pfb-x')) { setPlannerFocus(null); return; }
    const pop = document.getElementById('planner-filter-pop');
    if (!pop) return;
    if (pop.style.display !== 'none') { closePlannerFilterPop(); return; }
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    // #186 everything from the old "Filters & Categories" bar lives here now
    const pl = typeof activePlaneFilter !== 'undefined' ? activePlaneFilter : 'all';
    const segBtn = (v, t) => `<button type="button" data-p="${v}" class="${pl === v ? 'active' : ''}">${t}</button>`;
    pop.innerHTML = `<div class="pf-label">${es ? 'Mostrar' : 'Show'}</div><div class="pf-seg">${segBtn('all', es ? 'Todo' : 'All')}${segBtn('projected', es ? 'Planeado' : 'Planned')}${segBtn('actual', es ? 'Hecho' : 'Completed')}</div>
        <div class="pf-label">${es ? 'Categoría' : 'Category'}</div><input type="text" id="pf-search" placeholder="${es ? 'Buscar categoría' : 'Search category'}" autocomplete="off"><div class="pf-list" id="pf-list"></div>
        <button type="button" class="pf-manage">${es ? 'Administrar categorías…' : 'Manage categories…'}</button>`;
    pop.querySelector('.pf-seg').addEventListener('click', ev => { const b = ev.target.closest('button[data-p]'); if (!b) return; setPlaneFilter(b.dataset.p); pop.querySelectorAll('.pf-seg button').forEach(x => x.classList.toggle('active', x === b)); updatePlannerFilterBtn(); });
    const input0 = pop.querySelector('#pf-search'); input0.addEventListener('keydown', ev => { if (ev.key === ' ') ev.stopPropagation(); }); input0.addEventListener('keyup', ev => { if (ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); } });
    pop.querySelector('.pf-manage').addEventListener('click', () => { closePlannerFilterPop(); if (typeof openCategoryManageModal === 'function') openCategoryManageModal(); });
    pop.style.display = '';
    const input = pop.querySelector('#pf-search');
    const draw = () => {
        const q = input.value.trim().toLowerCase();
        const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
        const cats = getAllKnownCategories().filter(c => !q || c.includes(q)).sort((a, b) => a.localeCompare(b));
        pop.querySelector('#pf-list').innerHTML = (plannerFocusCat && !q ? `<div class="pf-row pf-all" data-c="">${es ? 'Ver todas' : 'Show all'}</div>` : '')
            + (cats.length ? cats.map(c => `<div class="pf-row${c === plannerFocusCat ? ' active' : ''}" data-c="${esc(c)}"><span class="cp-sq" style="background:${getCategoryColor(c)}"></span>${esc(c)}</div>`).join('') : `<div class="pf-empty">${es ? 'Sin resultados' : 'No results'}</div>`);
    };
    draw();
    input.addEventListener('input', draw);
    input.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') closePlannerFilterPop();
        if (ev.key === 'Enter') { const f = pop.querySelector('.pf-row:not(.pf-all)'); if (f) setPlannerFocus(f.dataset.c); }
    });
    pop.querySelector('#pf-list').addEventListener('click', ev => { const row = ev.target.closest('.pf-row'); if (row) setPlannerFocus(row.dataset.c || null); });
    input.focus();
}
document.addEventListener('click', e => {
    if (!e.target.closest('#planner-filter-wrap')) closePlannerFilterPop();
    // click a category total under the big calendar = show only that one (click again = all)
    const pill = e.target.closest('#planner-section .mx-sum-pill[data-cat]');
    if (pill) { const c = pill.dataset.cat.toLowerCase(); setPlannerFocus(plannerFocusCat === c ? null : c); }
});

function plannerDayHours(key) {
    return (timeData[key] || []).reduce((s, b) => (b.type || 'actual') === 'actual' && !pfSkip(b) ? s + daySumHours(b) : s, 0);
}
function renderPlannerAltView() {
    const mode = plannerViewMode();
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const alt = document.getElementById('planner-alt-view');
    const cont = document.querySelector('.visual-matrix-container');
    const bar = document.querySelector('.calendar-week-nav-bar');
    const sw = document.getElementById('planner-view-switch');
    if (sw) {
        const L = es ? { week: 'Semana', month: 'Mes', year: 'Año' } : { week: 'Week', month: 'Month', year: 'Year' };
        sw.querySelectorAll('button').forEach(b => { b.textContent = L[b.dataset.v]; b.classList.toggle('active', b.dataset.v === mode); });
    }
    if (bar) { bar.classList.toggle('pv-alt', mode !== 'week'); }
    const prev = document.getElementById('planner-prev-btn'), next = document.getElementById('planner-next-btn');
    const unit = mode === 'month' ? (es ? 'Mes' : 'Month') : mode === 'year' ? (es ? 'Año' : 'Year') : (es ? 'Semana' : 'Week');
    if (prev) { prev.textContent = '◀ ' + unit; prev.title = (es ? 'Anterior' : 'Previous') + ' (←)'; }
    if (next) { next.textContent = unit + ' ▶'; next.title = (es ? 'Siguiente' : 'Next') + ' (→)'; }
    if (mode === 'week') {
        if (alt) { alt.style.display = 'none'; alt.innerHTML = ''; }
        if (cont) cont.style.display = '';
        return false;
    }
    if (!alt) return false;
    if (cont) cont.style.display = 'none';
    alt.style.display = '';
    const p = selectedDateStr.split('-');
    const year = Number(p[0]), month = Number(p[1]) - 1;
    const todayKey = formatDateKey(new Date());
    const MN = es ? ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
                  : ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const DN = es ? ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'] : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const label = document.getElementById('week-nav-label');
    alt.innerHTML = '';
    alt.className = 'planner-alt-view pv-' + mode;

    if (mode === 'month') {
        if (label) label.innerText = `${MN[month]} ${year}`;
        const first = new Date(year, month, 1);
        const dim = new Date(year, month + 1, 0).getDate();
        const weeks = Math.ceil((first.getDay() + dim) / 7);
        const start = new Date(year, month, 1 - first.getDay());
        const grid = document.createElement('div');
        grid.className = 'pm-grid';
        grid.innerHTML = DN.map(d => `<div class="pm-head">${d}</div>`).join('') + `<div class="pm-head pm-head-week">${es ? 'Semana' : 'Week'}</div>`;
        const monthKeys = [];
        for (let w = 0; w < weeks; w++) {
            let weekSum = 0;
            for (let i = 0; i < 7; i++) {
                const d = new Date(start); d.setDate(start.getDate() + w * 7 + i);
                const key = formatDateKey(d);
                const inMonth = d.getMonth() === month;
                if (inMonth) monthKeys.push(key);
                // #114 done (filled) + planned (dashed) per category
                const totals = {}, plans = {};
                (timeData[key] || []).forEach(b => {
                    if (pfSkip(b)) return;
                    const h = daySumHours(b); if (h < 1 / 60) return;
                    const c = b.category || 'General', k = c.toLowerCase();
                    const bag = (b.type || 'actual') === 'actual' ? totals : plans;
                    (bag[k] = bag[k] || { c, h: 0 }).h += h;
                });
                const rows = Object.values(totals).sort((a, b) => b.h - a.h);
                const prow = Object.values(plans).sort((a, b) => b.h - a.h);
                const total = rows.reduce((s, r) => s + r.h, 0);
                const ptotal = prow.reduce((s, r) => s + r.h, 0);
                weekSum += total;
                const all = rows.map(r => ({ ...r, plan: false })).concat(prow.map(r => ({ ...r, plan: true })));
                const show = all.slice(0, 3);
                const cell = document.createElement('div');
                cell.className = 'pm-cell' + (inMonth ? '' : ' pm-out') + (key === todayKey ? ' pm-today' : '') + (key === selectedDateStr ? ' pm-sel' : '');
                cell.dataset.key = key;
                cell.title = es ? 'Abrir esta semana' : 'Open this week';
                const topTotal = total ? `<span class="pm-total">${fmtSumHours(total)}</span>` : ptotal ? `<span class="pm-total pm-total-plan" title="${es ? 'Planeado' : 'Planned'}">${fmtSumHours(ptotal)}</span>` : '';
                cell.innerHTML = `<div class="pm-top"><span class="pm-num">${d.getDate()}</span>${topTotal}</div>`
                    + `<div class="pm-cats">${show.map(r => { const col = getCategoryColor(r.c); return `<div class="pm-cat${r.plan ? ' pm-plan' : ''}" style="--pc:${col}" title="${esc(r.c)} · ${fmtSumHours(r.h)}${r.plan ? (es ? ' · planeado' : ' · planned') : ''}"><span class="pm-sq"></span><span class="pm-cat-name">${esc(r.c)}</span><span class="pm-cat-h">${fmtSumHours(r.h)}</span></div>`; }).join('')}${all.length > 3 ? `<div class="pm-more">+${all.length - 3} ${es ? 'más' : 'more'}</div>` : ''}</div>`;
                cell.addEventListener('click', () => openPlannerWeekOf(key));
                grid.appendChild(cell);
            }
            const wk = document.createElement('div');
            wk.className = 'pm-week-total';
            const ref = new Date(start); ref.setDate(start.getDate() + w * 7); if (ref.getMonth() !== month) ref.setTime(new Date(year, month, 1).getTime());
            wk.innerHTML = `<span class="pm-wk-label">${weekOfMonthLabel(ref, true)}</span><span class="pm-wk-sum">${weekSum ? fmtSumHours(weekSum) : '–'}</span>`;
            grid.appendChild(wk);
        }
        alt.appendChild(grid);
        alt.insertAdjacentHTML('beforeend', `<div class="py-legend pm-legend"><span class="pm-cat pm-key" style="--pc:var(--ink-3, #888)"><span class="pm-sq"></span><span class="pm-cat-name">${es ? 'Hecho' : 'Done'}</span></span><span class="pm-cat pm-plan pm-key" style="--pc:var(--ink-3, #888)"><span class="pm-sq"></span><span class="pm-cat-name">${es ? 'Planeado' : 'Planned'}</span></span></div>`);
        const sum = buildDaySummaryEl(monthKeys);
        sum.classList.add('mx-sum-week', 'pv-sum');
        sum.insertAdjacentHTML('afterbegin', `<div class="mx-sum-week-label">${es ? 'Total del mes' : 'Month total'}</div>`);
        alt.appendChild(sum);
        return true;
    }

    // Year view
    if (label) label.innerText = String(year);
    const yearKeys = [], hoursByKey = {}, plannedDays = new Set();
    let maxH = 0;
    for (let d = new Date(year, 0, 1); d.getFullYear() === year; d.setDate(d.getDate() + 1)) {
        const k = formatDateKey(d); yearKeys.push(k);
        const h = plannerDayHours(k); hoursByKey[k] = h; if (h > maxH) maxH = h;
        if (h < 1 / 60 && (timeData[k] || []).some(b => b.type === 'projected' && !pfSkip(b))) plannedDays.add(k);
    }
    const level = h => h < 1 / 60 ? 0 : maxH <= 0 ? 0 : Math.min(4, Math.max(1, Math.ceil((h / maxH) * 4)));
    const ini = es ? ['D','L','M','X','J','V','S'] : ['S','M','T','W','T','F','S'];
    const wrap = document.createElement('div');
    wrap.className = 'py-grid';
    for (let m = 0; m < 12; m++) {
        const first = new Date(year, m, 1), dim = new Date(year, m + 1, 0).getDate();
        let mSum = 0;
        let cells = '';
        for (let i = 0; i < first.getDay(); i++) cells += '<span class="py-day py-blank"></span>';
        for (let dd = 1; dd <= dim; dd++) {
            const k = formatDateKey(new Date(year, m, dd));
            const h = hoursByKey[k] || 0; mSum += h;
            cells += `<span class="py-day py-l${level(h)}${k === todayKey ? ' py-today' : ''}${plannedDays.has(k) ? ' py-plan' : ''}" data-key="${k}" title="${MN[m].slice(0, 3)} ${dd} · ${h >= 1 / 60 ? fmtSumHours(h) : plannedDays.has(k) ? (es ? 'planeado' : 'planned') : (es ? 'sin horas' : 'no time')}">${dd}</span>`;
        }
        const box = document.createElement('div');
        box.className = 'py-month' + (m === month ? ' py-cur' : '');
        box.innerHTML = `<div class="py-mhead"><button type="button" class="py-mname" data-m="${m}" title="${es ? 'Abrir mes' : 'Open month'}">${MN[m]}</button><span class="py-msum">${mSum >= 1 / 60 ? fmtSumHours(mSum) : ''}</span></div>`
            + `<div class="py-days">${ini.map(x => `<span class="py-dow">${x}</span>`).join('')}${cells}</div>`;
        wrap.appendChild(box);
    }
    wrap.addEventListener('click', e => {
        const day = e.target.closest('.py-day[data-key]');
        if (day) return openPlannerWeekOf(day.dataset.key);
        const mn = e.target.closest('.py-mname');
        if (mn) openPlannerMonthOf(formatDateKey(new Date(year, Number(mn.dataset.m), 1)));
    });
    alt.appendChild(wrap);
    alt.insertAdjacentHTML('beforeend', `<div class="py-legend"><span>${es ? 'Menos' : 'Less'}</span>${[0,1,2,3,4].map(l => `<span class="py-day py-l${l}"></span>`).join('')}<span>${es ? 'Más' : 'More'}</span></div>`);
    const sum = buildDaySummaryEl(yearKeys);
    sum.classList.add('mx-sum-week', 'pv-sum');
    sum.insertAdjacentHTML('afterbegin', `<div class="mx-sum-week-label">${es ? 'Total del año' : 'Year total'}</div>`);
    alt.appendChild(sum);
    return true;
}

// --- KEYBOARD LISTENER FOR DELETE / SUPR KEY / COPY / PASTE ---
document.addEventListener('keydown', (e) => {
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) || document.activeElement.isContentEditable;

    if ((e.key === 'Delete' || e.key === 'Supr') && !isTyping) {
        if (selectedBlockReference) {
            deleteBlock(selectedBlockReference.dateKey, selectedBlockReference.index);
        } else if (selectedBacklogId) {
            deleteBacklogItem(selectedBacklogId);
        }
    }

    if (e.key === 'Escape') {
        closeBlockContextMenu();
        closeQuickAddModal();
        closeMobileDailyModal();
        clearSelectedBlock();
    }

    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (!isTyping && ctrlOrCmd && e.key.toLowerCase() === 'c') {
        const data = getSelectedBlockData();
        if (data) {
            clipboardBlockData = data;
            e.preventDefault();
        }
    }

    if (!isTyping && ctrlOrCmd && e.key.toLowerCase() === 'x' && selectedBlockReference) { // #83 Cut
        const data = getSelectedBlockData();
        if (data) {
            clipboardBlockData = data;
            deleteBlock(selectedBlockReference.dateKey, selectedBlockReference.index);
            e.preventDefault();
        }
    }

    if (!isTyping && ctrlOrCmd && e.key.toLowerCase() === 'v') {
        if (clipboardBlockData) {
            pasteClipboardBlock();
            e.preventDefault();
        }
    }

    if (!isTyping && ctrlOrCmd && (e.key.toLowerCase() === 'z' || e.key.toLowerCase() === 'y') && typeof mpActive === 'function' && mpActive()) { // #214 maps have their own undo
        mpUndo(e.shiftKey || e.key.toLowerCase() === 'y'); e.preventDefault(); return;
    }
    if (!isTyping && ctrlOrCmd && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
            handleGlobalRedoClick();
        } else {
            handleGlobalUndoClick();
        }
        e.preventDefault();
    }

    if (!isTyping && ctrlOrCmd && e.key.toLowerCase() === 'y') {
        handleGlobalRedoClick();
        e.preventDefault();
    }
});

// Deselect on clicking empty background space
document.addEventListener('click', (e) => {
    if (!e.target.closest('.visual-block') && !e.target.closest('.time-block') && !e.target.closest('.modal-content') && !e.target.closest('.context-menu-content')) {
        if (selectedBlockReference || selectedBacklogId) {
            selectedBlockReference = null;
            selectedBacklogId = null;
            refreshApp();
        }
    }
});

// --- COPY / PASTE (Ctrl+C / Ctrl+V) ---
// The real length of a calendar activity, read from its start/end
// times (which is what the calendar draws) rather than the separate
// "hours" field, which can drift out of sync with them.
function getBlockDurationHours(item) {
    if (item && typeof item.timeRange === 'string') {
        const parts = item.timeRange.split(' to ');
        if (parts.length === 2) {
            const [sh, sm] = parts[0].split(':').map(Number);
            const [eh, em] = parts[1].split(':').map(Number);
            const hrs = (eh + em / 60) - (sh + sm / 60);
            if (isFinite(hrs) && hrs > 0) return hrs;
        }
    }
    return (item && Number(item.hours)) || 1;
}
// Grabs a plain-data snapshot of whichever activity is currently selected,
// whether it lives on the big calendar or in the backlog strip.
function getSelectedBlockData() {
    if (selectedBlockReference) {
        const { dateKey, index } = selectedBlockReference;
        const item = timeData[dateKey] && timeData[dateKey][index];
        if (item) {
            return { category: item.category, name: item.name, hours: getBlockDurationHours(item), type: item.type || 'actual', untimed: isUntimed(item) || undefined };
        }
    }
    if (selectedBacklogId) {
        const item = backlogItems.find(i => i.id === selectedBacklogId);
        if (item) {
            return { category: item.category, name: item.name, hours: item.hours, type: item.type || 'actual' };
        }
    }
    return null;
}

// Pastes clipboardBlockData wherever the mouse currently is: onto a calendar
// day column at that hour/quarter-hour, into the backlog strip, or (if the
// mouse isn't over either) as a fallback right after the selected date's
// last scheduled block.
function pasteClipboardBlock() {
    if (!clipboardBlockData) return;

    const hoveredEl = document.elementFromPoint(lastMouseX, lastMouseY);
    const dayCol = hoveredEl ? hoveredEl.closest('.matrix-day-col:not(.backlog-day-col)') : null;
    const overBacklog = hoveredEl ? hoveredEl.closest('.backlog-drawer') : null;

    if (dayCol) {
        const colRect = dayCol.getBoundingClientRect();
        const rawMinutes = ((lastMouseY - colRect.top) / 40) * 60;
        const snappedMinutes = Math.max(0, Math.min(23 * 60 + 45, Math.round(rawMinutes / 15) * 15));
        pasteBlockToCalendar(dayCol.dataset.date, Math.floor(snappedMinutes / 60), snappedMinutes % 60);
    } else if (overBacklog) {
        pasteBlockToBacklog();
    } else {
        pasteBlockToCalendar(selectedDateStr, getNextAvailableHour(selectedDateStr), 0);
    }
}

function pasteBlockToCalendar(targetDate, startHour, startMinutes) {
    const duration = clipboardBlockData.hours || 1;
    const totalStartMins = (startHour * 60) + startMinutes;
    const totalEndMins = Math.min(24 * 60 - 1, totalStartMins + Math.round(duration * 60));

    const newBlock = {
        category: clipboardBlockData.category,
        name: clipboardBlockData.name,
        hours: duration,
        timeRange: `${String(startHour).padStart(2, '0')}:${String(startMinutes).padStart(2, '0')} to ${String(Math.floor(totalEndMins / 60)).padStart(2, '0')}:${String(totalEndMins % 60).padStart(2, '0')}`,
        type: clipboardBlockData.type || 'actual'
    };
    if (clipboardBlockData.untimed) newBlock.untimed = true;

    if (!timeData[targetDate]) timeData[targetDate] = [];
    timeData[targetDate].push(newBlock);

    saveData();
    refreshApp();
}

function pasteBlockToBacklog() {
    backlogItems.unshift({ // #80 new items on top
        id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        category: clipboardBlockData.category,
        name: clipboardBlockData.name,
        hours: clipboardBlockData.hours || 1,
        type: clipboardBlockData.type || 'actual'
    });
    saveBacklogItems();
    renderBacklogList();
}

// --- CONTEXT MENU WITH PLANE CONVERSION ---
let contextBlockInfo = null;

function openBlockContextMenu(e, dateKey, index, category, currentType) {
    e.preventDefault();
    e.stopPropagation();

    contextBlockInfo = { dateKey, index, category, currentType };
    setSelectedBlock(dateKey, index);

    const menu = document.getElementById('block-context-menu');
    const content = menu?.querySelector('.context-menu-content');

    if (!menu || !content) return;

    const remText = document.getElementById('context-reminder-text');
    if (remText) {
        const blk = timeData[dateKey] && timeData[dateKey][index];
        const r = blk && blk.remind;
        remText.innerText = currentLang === 'es'
            ? ((r === undefined || r === null) ? 'Agregar recordatorio' : `Recordatorio: ${r ? r + ' min antes' : 'al empezar'}`)
            : ((r === undefined || r === null) ? 'Add reminder' : `Reminder: ${r ? r + ' min before' : 'at start'}`);
    }

    // #62 Offer the two types this activity isn't already
    // #67 One button flips Planned <-> Completed, the other turns hours on/off
    const blkNow = timeData[dateKey] && timeData[dateKey][index];
    const cur = (currentType === 'projected') ? 'projected' : 'actual';
    const es = currentLang === 'es';
    const btnA = document.getElementById('context-type-a');
    if (btnA) {
        btnA.dataset.type = cur === 'projected' ? 'actual' : 'projected';
        btnA.querySelector('.ctx-type-icon').innerText = cur === 'projected' ? '🎯' : '🌫️';
        btnA.querySelector('.ctx-type-text').innerText = cur === 'projected' ? (es ? 'Pasar a Completada' : 'Convert to Completed') : (es ? 'Pasar a Planeada' : 'Convert to Planned');
    }
    const btnB = document.getElementById('context-type-b');
    if (btnB) {
        const un = isUntimed(blkNow);
        btnB.dataset.type = un ? 'timed' : 'untimed';
        btnB.querySelector('.ctx-type-icon').innerText = '⏱';
        btnB.querySelector('.ctx-type-text').innerText = un ? (es ? 'Contar horas' : 'Count hours') : (es ? 'No contar horas' : "Don't count hours");
    }

    // #117 planned block: show how it went + "Start this now" (today only)
    const ctxStart = document.getElementById('context-start-plan');
    const ctxInfo = document.getElementById('context-plan-info');
    if (ctxStart) ctxStart.style.display = (cur === 'projected' && dateKey === formatDateKey(new Date()) && !isUntimed(blkNow)) ? '' : 'none';
    if (ctxStart) ctxStart.querySelector('.ctx-start-text').innerText = es ? 'Empezar ahora' : 'Start this now';
    const ctxCommit = document.getElementById('context-commit-plan'); // #138
    if (ctxCommit) {
        ctxCommit.style.display = cur === 'projected' ? '' : 'none';
        const on = !!(blkNow && blkNow.commit);
        ctxCommit.querySelector('.ctx-commit-text').innerText = on ? (es ? 'Quitar compromiso' : 'Remove commitment') : (es ? 'Marcar como compromiso' : 'Mark as commitment');
    }
    if (ctxInfo) {
        let txt = '';
        if (cur === 'projected' && blkNow) {
            const acts = planLinksForDay(dateKey).plans.get(index);
            const rep = acts && acts.length ? planReport(blkNow, acts) : null;
            if (rep) txt = planReportText(rep);
        }
        ctxInfo.textContent = '';
        ctxInfo.style.display = 'none'; // #126 no plan text in the menu (keeps it short)
    }

    if (btnA) btnA.dataset.ico = cur === 'projected' ? 'done' : 'plan';
    if (btnB) btnB.dataset.ico = 'clock';
    decorateBlockContextMenu(); // #118

    menu.style.display = 'block';

    // #62 Always fully on screen: measure the real menu size and keep it
    // inside the window (scrolls inside itself if the screen is short).
    const margin = 10;
    content.style.maxHeight = `${window.innerHeight - margin * 2}px`;
    content.style.overflowY = 'auto';
    const w = content.offsetWidth || 240, hgt = content.offsetHeight || 300;
    const pt = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]) || e;
    const cx = Number.isFinite(pt.clientX) ? pt.clientX : (window.innerWidth - w) / 2;
    const cy = Number.isFinite(pt.clientY) ? pt.clientY : (window.innerHeight - hgt) / 2;
    let left = Math.min(cx, window.innerWidth - w - margin);
    let top = Math.min(cy, window.innerHeight - hgt - margin);
    content.style.left = `${Math.max(margin, left)}px`;
    content.style.top = `${Math.max(margin, top)}px`;
}

// #117 Planned vs done -------------------------------------------------
// Start a planned block and the real activity grows inside it. Nabu then
// measures how much of the plan you did and what changed (late start,
// early end...). Actual blocks also count for a plan when they're the
// same category and overlap its time, so activities logged by hand work too.
function blockMinutes(b) {
    if (!b) return null;
    if (b.liveTimer && !b.liveTimer.finished) {
        const s = b.liveTimer.startHour * 60 + b.liveTimer.startMin;
        const el = ((b.liveTimer.accumulatedMs || 0) + (b.liveTimer.runningSince ? Date.now() - b.liveTimer.runningSince : 0)) / 60000;
        return [s, s + Math.max(el, 1)];
    }
    if (!b.timeRange) return null;
    const r = b.timeRange.split(' to ');
    if (r.length !== 2) return null;
    const [sh, sm] = r[0].split(':').map(Number), [eh, em] = r[1].split(':').map(Number);
    if ([sh, sm, eh, em].some(Number.isNaN)) return null;
    const s = sh * 60 + sm, e = eh * 60 + em;
    return e > s ? [s, e] : null;
}
function planLinksForDay(dateKey) {
    const blocks = timeData[dateKey] || [];
    const res = { plans: new Map(), linked: new Set() };
    const plans = [];
    blocks.forEach((b, i) => { if (b && b.type === 'projected' && !isUntimed(b)) { const t = blockMinutes(b); if (t) plans.push({ b, i, t }); } });
    if (!plans.length) return res;
    blocks.forEach((b, i) => {
        if (!b || (b.type || 'actual') !== 'actual') return;
        const t = blockMinutes(b); if (!t) return;
        let p = b.planId ? plans.find(x => x.b.id && x.b.id === b.planId) : null;
        if (!p) {
            const cat = (b.category || 'General').toLowerCase();
            p = plans.find(x => (x.b.category || 'General').toLowerCase() === cat && t[0] < x.t[1] && t[1] > x.t[0]);
        }
        if (!p) return;
        if (!res.plans.has(p.i)) res.plans.set(p.i, []);
        res.plans.get(p.i).push(b);
        res.linked.add(i);
    });
    return res;
}
function planReport(plan, acts) {
    const pt = blockMinutes(plan); if (!pt) return null;
    const ts = acts.map(blockMinutes).filter(Boolean); if (!ts.length) return null;
    const planMin = pt[1] - pt[0];
    const doneMin = acts.reduce((s, b) => s + daySumHours(b) * 60, 0);
    const first = Math.min(...ts.map(t => t[0])), last = Math.max(...ts.map(t => t[1]));
    const running = acts.some(b => b.liveTimer && !b.liveTimer.finished);
    return { planMin, doneMin, pct: Math.round(doneMin / planMin * 100), startDiff: Math.round(first - pt[0]), endDiff: Math.round(last - pt[1]), first, last, ps: pt[0], pe: pt[1], running };
}
function planReportText(r) {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
    const dur = m => fmtSumHours(Math.abs(m) / 60);
    const parts = [];
    parts.push(`${es ? 'Planeado' : 'Planned'} ${hm(r.ps)}–${hm(r.pe)} · ${es ? 'Hecho' : 'Did'} ${hm(r.first)}–${r.running ? (es ? 'ahora' : 'now') : hm(r.last)} (${fmtSumHours(r.doneMin / 60)})`);
    parts.push(`${r.pct}% ${es ? 'del plan' : 'of the plan'}`);
    if (Math.abs(r.startDiff) <= 5) parts.push(es ? 'empezaste a tiempo' : 'started on time');
    else parts.push(r.startDiff > 0 ? (es ? `empezaste ${dur(r.startDiff)} tarde` : `started ${dur(r.startDiff)} late`) : (es ? `empezaste ${dur(r.startDiff)} antes` : `started ${dur(r.startDiff)} early`));
    if (!r.running && Math.abs(r.endDiff) > 5) parts.push(r.endDiff < 0 ? (es ? `terminaste ${dur(r.endDiff)} antes` : `ended ${dur(r.endDiff)} early`) : (es ? `terminaste ${dur(r.endDiff)} después` : `ended ${dur(r.endDiff)} late`));
    if (r.pct > 100) parts.push(es ? 'hiciste más de lo planeado' : 'did more than planned');
    return parts.join(' · ');
}
// #128 Short reward when you finish a plan you kept: the block glows and a
// few sparks fly out (about 1 second, once - nothing moves the page).
function celebrateIfPlanKept(planId) {
    let found = null;
    Object.keys(timeData).some(k => (timeData[k] || []).some((b, i) => { if (b && b.id === planId && b.type === 'projected') { found = { k, b }; return true; } return false; }));
    if (!found || !found.b.commit) return; // #138
    const acts = planLinksForDay(found.k).plans.get(timeData[found.k].indexOf(found.b)) || [];
    const r = acts.length ? planReport(found.b, acts) : null;
    if (!r || r.pct < 90) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    setTimeout(() => {
        showSaveToast(es ? '✓ ¡Plan cumplido!' : '✓ Plan kept!', false);
        setTimeout(() => showSaveToast('', false), 2500);
        document.querySelectorAll(`.visual-block[data-plan-id="${CSS.escape(planId)}"]`).forEach(el => {
            const rc = el.getBoundingClientRect();
            if (!rc.width || rc.bottom < 0 || rc.top > window.innerHeight) return;
            el.classList.add('plan-celebrate');
            setTimeout(() => el.classList.remove('plan-celebrate'), 1400);
            const cx = rc.left + rc.width / 2, cy = rc.top + Math.min(rc.height / 2, 60);
            const cols = ['#E3B341', '#F5D27A', '#ffffff', '#C9962B'];
            for (let n = 0; n < 14; n++) {
                const sp = document.createElement('span');
                sp.className = 'plan-spark';
                const ang = (n / 14) * Math.PI * 2, dist = 40 + Math.random() * 40;
                sp.style.left = cx + 'px'; sp.style.top = cy + 'px';
                sp.style.background = cols[n % cols.length];
                sp.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
                sp.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
                document.body.appendChild(sp);
                setTimeout(() => sp.remove(), 950);
            }
        });
    }, 120);
}
function startPlannedBlock(dateKey, index) {
    const plan = timeData[dateKey] && timeData[dateKey][index];
    if (!plan || plan.type !== 'projected') return;
    if (dateKey !== formatDateKey(new Date())) return;
    if (!plan.id) plan.id = 'pl_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const now = new Date();
    beginLiveTimer(dateKey, now.getHours(), now.getMinutes(), plan.category, plan.name || '', plan.id);
}
function toggleContextCommit() { // #138
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    const b = timeData[dateKey] && timeData[dateKey][index];
    closeBlockContextMenu();
    if (!b || b.type !== 'projected') return;
    pushUndoSnapshot();
    if (b.commit) delete b.commit; else b.commit = true;
    saveData();
    refreshApp();
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    showSaveToast(b.commit ? (es ? '🎯 Marcado como compromiso' : '🎯 Marked as commitment') : (es ? 'Ahora es solo un plan' : 'Now just a plan'), false);
    setTimeout(() => showSaveToast('', false), 2000);
}
function startContextPlan() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    closeBlockContextMenu();
    startPlannedBlock(dateKey, index);
}

// "Plan vs done" card in Stats: last 30 days of plans whose time has passed.
function renderPlanVsDone() {
    const box = document.getElementById('plan-vs-done');
    if (!box) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const days = typeof planVsDoneRange !== 'undefined' ? planVsDoneRange : 30;
    const now = new Date(), todayKey = formatDateKey(now), nowMin = now.getHours() * 60 + now.getMinutes();
    const cats = {};
    let plans = 0, started = 0, planMin = 0, keptMin = 0, delaySum = 0;
    for (let i = 0; i < days; i++) {
        const d = new Date(now); d.setDate(now.getDate() - i);
        const key = formatDateKey(d);
        const blocks = timeData[key]; if (!blocks) continue;
        const links = planLinksForDay(key);
        blocks.forEach((b, idx) => {
            if (!b || b.type !== 'projected' || isUntimed(b)) return;
            const t = blockMinutes(b); if (!t) return;
            if (key === todayKey && t[1] > nowMin) return; // not over yet
            const acts = links.plans.get(idx) || [];
            const rep = acts.length ? planReport(b, acts) : null;
            const c = b.category || 'General', k = c.toLowerCase();
            const g = cats[k] = cats[k] || { c, plans: 0, started: 0, planMin: 0, keptMin: 0, delay: 0 };
            const pm = t[1] - t[0], kept = rep ? Math.min(rep.doneMin, pm) : 0;
            plans++; g.plans++; planMin += pm; g.planMin += pm; keptMin += kept; g.keptMin += kept;
            if (rep) { started++; g.started++; delaySum += rep.startDiff; g.delay += rep.startDiff; }
        });
    }
    const L = es ? { title: 'Plan vs hecho', sub: `Últimos ${days} días`, none: 'Aún no hay planes terminados. Planea una actividad (🌫️) y pulsa ▶ cuando la empieces: aquí verás cuánto cumpliste.', kept: 'del tiempo planeado lo hiciste', started: 'planes empezados', late: 'empiezas en promedio', cat: 'Categoría', of: 'de' }
                 : { title: 'Plan vs done', sub: `Last ${days} days`, none: 'No finished plans yet. Plan an activity (🌫️) and press ▶ when you start it: here you\'ll see how much you kept.', kept: 'of your planned time you actually did', started: 'plans started', late: 'you start, on average,', cat: 'Category', of: 'of' };
    const late = m => Math.abs(m) <= 5 ? (es ? 'a tiempo' : 'on time') : (m > 0 ? `${fmtSumHours(m / 60)} ${es ? 'tarde' : 'late'}` : `${fmtSumHours(-m / 60)} ${es ? 'antes' : 'early'}`);
    const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const tt = document.querySelector('.pvd-title-text'); if (tt) tt.textContent = L.title;
    if (!plans) { box.innerHTML = `<div class="pvd-empty">${L.none}</div>`; return; }
    const pct = Math.round(keptMin / planMin * 100);
    const rows = Object.values(cats).sort((a, b) => b.planMin - a.planMin);
    // Patterns worth telling you about
    const tips = [];
    rows.forEach(g => {
        if (g.started >= 2 && g.delay / g.started >= 15) tips.push(es ? `Sueles empezar <b>${esc(g.c)}</b> ${fmtSumHours(g.delay / g.started / 60)} tarde.` : `You usually start <b>${esc(g.c)}</b> ${fmtSumHours(g.delay / g.started / 60)} late.`);
        if (g.plans >= 3 && g.started / g.plans <= 0.5) tips.push(es ? `Te saltas ${Math.round((1 - g.started / g.plans) * 100)}% de tus planes de <b>${esc(g.c)}</b>.` : `You skip ${Math.round((1 - g.started / g.plans) * 100)}% of your <b>${esc(g.c)}</b> plans.`);
        if (g.plans >= 3 && g.keptMin / g.planMin >= 0.9) tips.push(es ? `Cumples casi siempre <b>${esc(g.c)}</b> (${Math.round(g.keptMin / g.planMin * 100)}%).` : `You almost always keep <b>${esc(g.c)}</b> (${Math.round(g.keptMin / g.planMin * 100)}%).`);
    });
    box.innerHTML = `
        <div class="pvd-head">
            <div class="pvd-big"><span class="pvd-pct">${pct}%</span><span class="pvd-big-l">${L.kept}</span></div>
            <div class="pvd-stat"><b>${started} ${L.of} ${plans}</b><span>${L.started}</span></div>
            ${started ? `<div class="pvd-stat"><b>${late(delaySum / started)}</b><span>${L.late.replace(/,$/, '')}</span></div>` : ''}
        </div>
        ${tips.length ? `<ul class="pvd-tips">${tips.slice(0, 4).map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        <div class="pvd-rows">${rows.map(g => { const gp = Math.round(g.keptMin / g.planMin * 100); const col = getCategoryColor(g.c); return `
            <div class="pvd-row"><span class="pvd-name"><span class="pm-sq" style="--pc:${col}"></span>${esc(g.c)}</span>
            <span class="pvd-meter"><span style="width:${Math.min(100, gp)}%;background:${col}"></span></span>
            <span class="pvd-num">${gp}%</span><span class="pvd-meta">${g.started}/${g.plans}${g.started ? ' · ' + late(g.delay / g.started) : ''}</span></div>`; }).join('')}</div>
        <div class="pvd-foot">${L.sub}</div>`;
}

// #118 Cleaner right-click menu: line icons, shortcuts on the right, Spanish
const CTX_ICONS = {
    start: '<path d="M7 5l12 7-12 7z"/>',
    move: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    cut: '<circle cx="6" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M8.6 7.6L20 18M8.6 16.4L20 6"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    resize: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    plan: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5S13 18 13 17a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'
};
function decorateBlockContextMenu() {
    const menu = document.getElementById('block-context-menu'); if (!menu) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    const K = mac ? '⌘' : 'Ctrl+';
    const map = [
        ['startContextPlan', 'start', null, null],
        ['moveContextBlock', 'move', es ? 'Mover' : 'Move', null],
        ['copyContextBlock', 'copy', es ? 'Copiar' : 'Copy', K + 'C'],
        ['cutContextBlock', 'cut', es ? 'Cortar' : 'Cut', K + 'X'],
        ['openBlockReminderPicker', 'bell', null, null],
        ['resizeContextBlock', 'resize', es ? 'Cambiar duración' : 'Resize', null],
        ['deleteContextBlock', 'trash', es ? 'Eliminar' : 'Delete', es ? 'Supr' : 'Del'],
        ['editContextBlock', 'edit', es ? 'Editar detalles' : 'Edit details', null]
    ];
    menu.querySelectorAll('.context-menu-item').forEach(btn => {
        const oc = btn.getAttribute('onclick') || '';
        const m = map.find(x => oc.startsWith(x[0]));
        const ico = btn.dataset.ico || (m && m[1]);
        if (!ico) return;
        let sv = btn.querySelector('svg.ctx-svg');
        if (!sv) { sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'ctx-svg'); sv.setAttribute('viewBox', '0 0 24 24'); btn.insertBefore(sv, btn.firstChild); }
        sv.innerHTML = CTX_ICONS[ico] || '';
        if (m && m[2]) { const spans = [...btn.querySelectorAll(':scope > span')]; const txt = spans[1]; if (txt) txt.textContent = m[2]; }
        let kb = btn.querySelector('.ctx-kbd');
        if (m && m[3]) { if (!kb) { kb = document.createElement('span'); kb.className = 'ctx-kbd'; btn.appendChild(kb); } kb.textContent = m[3]; }
        else if (kb) kb.remove();
    });
    const ph = menu.querySelector('.context-palette-header');
    if (ph) { const sp = ph.querySelectorAll('span'); if (sp[1]) sp[1].textContent = es ? 'Color de la categoría' : 'Category color'; }
    const def = menu.querySelector('.context-default-btn span:last-child');
    if (def) def.textContent = es ? 'Color predeterminado' : 'Default color';
}
function setContextBlockType(type) {
    if (!contextBlockInfo || !type) return;
    const { dateKey, index } = contextBlockInfo;
    if (timeData[dateKey] && timeData[dateKey][index]) {
        const b = timeData[dateKey][index];
        if (type === 'untimed') b.untimed = true;
        else if (type === 'timed') { delete b.untimed; if (b.type === 'note') b.type = 'actual'; }
        else { b.type = type; }
        saveData();
        refreshApp();
    }
    closeBlockContextMenu();
}

function closeBlockContextMenu() {
    const menu = document.getElementById('block-context-menu');
    if (menu) menu.style.display = 'none';
    contextBlockInfo = null;
}

function editContextBlock() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    closeBlockContextMenu();
    openEditModal(dateKey, index, null);
}

// Arms the block for moving, same as before - just started explicitly
// from the menu now instead of a double-tap gesture that could
// conflict with double-tapping the same block again to cancel it. The
// actual move still shows the live drag preview (see updateDragGhost).
function moveContextBlock() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    closeBlockContextMenu();
    toggleArmedMoveBlock(dateKey, index);
}

// Copy: puts the activity on the clipboard (so Ctrl+V pastes it on
// desktop) and, on touch screens, arms it exactly like Move - drag a
// finger to where the copy should go and release. Unlike Move, the
// original activity stays where it is.
function copyContextBlock() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    const item = timeData[dateKey] && timeData[dateKey][index];
    closeBlockContextMenu();
    if (!item) return;
    clipboardBlockData = { category: item.category, name: item.name, hours: getBlockDurationHours(item), type: item.type || 'actual' };
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
        if (armedMoveBlockRef && armedMoveBlockRef.dateKey === dateKey && armedMoveBlockRef.index === index) {
            armedIsCopy = true; // already armed (e.g. via Move) - just switch it to copy mode
        } else {
            toggleArmedMoveBlock(dateKey, index, true);
        }
    }
}

// Opens the same reliable edit modal used everywhere else, focused on
// the End Time field specifically - deliberately not a drag gesture,
// since the whole point is that a small (e.g. 15-minute) block doesn't
// give a finger enough room to grab a resize handle precisely. Typing
// an end time works regardless of how visually small the block is.
function resizeContextBlock() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    closeBlockContextMenu();
    openEditModal(dateKey, index, null);
    setTimeout(() => {
        const endInput = document.getElementById('modal-end-time');
        if (endInput) { endInput.focus(); endInput.select(); }
    }, 50);
}

function toggleContextBlockPlane() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    toggleBlockPlane(dateKey, index);
    closeBlockContextMenu();
}

// #83 Cut: takes the activity off the calendar and keeps it ready to
// paste (Ctrl+V on a computer). On touch screens there is no paste
// key, so it works like Move: drag a finger to the new spot.
function cutContextBlock() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    const item = timeData[dateKey] && timeData[dateKey][index];
    if (!item) { closeBlockContextMenu(); return; }
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) { moveContextBlock(); return; }
    clipboardBlockData = { category: item.category, name: item.name, hours: getBlockDurationHours(item), type: item.type || 'actual', untimed: isUntimed(item) || undefined };
    closeBlockContextMenu();
    deleteBlock(dateKey, index);
}

function deleteContextBlock() {
    if (!contextBlockInfo) return;
    deleteBlock(contextBlockInfo.dateKey, contextBlockInfo.index);
    closeBlockContextMenu();
}

function setCategoryCustomColor(colorHex) {
    if (!contextBlockInfo || !contextBlockInfo.category) return;
    const key = contextBlockInfo.category.toLowerCase();
    customCategoryColors[key] = colorHex;
    saveCustomCategoryColors();
    closeBlockContextMenu();
    refreshApp();
}

function resetCategoryDefaultColor() {
    if (!contextBlockInfo || !contextBlockInfo.category) return;
    const key = contextBlockInfo.category.toLowerCase();
    delete customCategoryColors[key];
    saveCustomCategoryColors();
    closeBlockContextMenu();
    refreshApp();
}

function saveCustomCategoryColors() {
    localStorage.setItem('customCategoryColors', JSON.stringify(customCategoryColors));
    queueCloudSync();
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.context-menu-content')) closeBlockContextMenu();
});

// --- POPUP MODAL ---
function positionModalNearClick(clickEvent) {
    const modalContent = document.getElementById('quick-add-modal-content');
    if (!modalContent) return;

    if (window.innerWidth <= 768) {
        return; // Mobile positioning managed by CSS @media centered rule
    }

    const padding = 15;
    const margin = 10; // keep at least this far from every viewport edge

    // Measures the modal's ACTUAL current size instead of assuming a
    // fixed width/height - the form has grown a lot since this last
    // used hard-coded numbers (Project field, Date field, all the
    // toggles), so a stale guess was routinely deciding "this fits"
    // when the real content was taller than the guess, leaving the
    // bottom of the popup rendered off the edge of the screen. This is
    // called right after the modal is already set to display:block, so
    // its real rendered size is available here.
    const rect = modalContent.getBoundingClientRect();
    const modalWidth = rect.width || 320;
    const modalHeight = rect.height || 400;

    let x = clickEvent ? clickEvent.clientX + padding : window.innerWidth / 2 - modalWidth / 2;
    let y = clickEvent ? clickEvent.clientY + padding : window.innerHeight / 2 - modalHeight / 2;

    // Clamp on every side using the real size, not just a one-time
    // "flip if it doesn't fit" check - this guarantees the whole popup
    // stays fully on screen regardless of how tall the form happens to
    // be for whichever fields are showing right now.
    x = Math.min(x, window.innerWidth - modalWidth - margin);
    y = Math.min(y, window.innerHeight - modalHeight - margin);
    x = Math.max(margin, x);
    y = Math.max(margin, y);

    modalContent.style.left = `${x}px`;
    modalContent.style.top = `${y}px`;
}

// #136 Drag the add-activity window by its title (computer only)
(function setupQuickAddDrag() {
    let drag = null;
    document.addEventListener('mousedown', e => {
        const head = e.target.closest('#quick-add-modal-content #modal-time-label');
        if (!head || window.innerWidth <= 768 || e.button !== 0) return;
        const box = document.getElementById('quick-add-modal-content');
        const r = box.getBoundingClientRect();
        drag = { box, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
        box.classList.add('qa-dragging');
        e.preventDefault();
    }, true);
    document.addEventListener('mousemove', e => {
        if (!drag) return;
        const x = Math.max(8 - drag.w + 80, Math.min(window.innerWidth - 80, e.clientX - drag.dx));
        const y = Math.max(8, Math.min(window.innerHeight - drag.box.offsetHeight - 8, e.clientY - drag.dy)); // keep Agregar on screen
        drag.box.style.left = x + 'px'; drag.box.style.top = y + 'px';
    }, true);
    document.addEventListener('mouseup', () => { if (drag) { drag.box.classList.remove('qa-dragging'); drag = null; } }, true);
})();
// Keep the whole window (and its Agregar button) on screen when the
// description grows or the browser window gets shorter.
function clampQuickAddModal() {
    const box = document.getElementById('quick-add-modal-content');
    if (!box || window.innerWidth <= 768 || !box.getClientRects().length) return;
    const r = box.getBoundingClientRect();
    if (r.bottom > window.innerHeight - 10) box.style.top = Math.max(10, window.innerHeight - 10 - r.height) + 'px';
}
document.addEventListener('input', e => { if (e.target.closest && e.target.closest('#quick-add-modal-content')) clampQuickAddModal(); });
window.addEventListener('resize', clampQuickAddModal);

function openQuickAddModal(dateKey, hour, clickEvent) {
    quickAddSlotInfo = { mode: 'add', dateKey, hour };
    const modal = document.getElementById('quick-add-modal');

    const modalCatInput = document.getElementById('modal-category-name');
    if (modalCatInput) modalCatInput.value = '';
    document.getElementById('modal-activity-name').value = '';
    autoGrowActivityNotes();
    // Pre-filled from the cell that was clicked, but left editable/clearable -
    // see submitQuickAddModal(), clearing it sends the item to the Backlog
    // instead of forcing it onto this date.
    const dateInput = document.getElementById('modal-date-input');
    if (dateInput) dateInput.value = dateKey || '';
    const dateGroup = document.getElementById('modal-date-group');
    if (dateGroup) dateGroup.style.display = '';
    const projectGroupAdd = document.getElementById('modal-project-group');
    if (projectGroupAdd) projectGroupAdd.style.display = 'none';
    showModalPriority(false); // #74
    setModalType(defaultEntryType);
    setModalUntimed(defaultEntryUntimed);
    setModalCommit(false);
    hideModalError();

    const startH = hour !== undefined ? hour : getNextAvailableHour(dateKey);
    const endH = Math.min(23, startH + 1);
    document.getElementById('modal-start-time').value = `${String(startH).padStart(2, '0')}:00`;
    document.getElementById('modal-end-time').value = `${String(endH).padStart(2, '0')}:00`;
    const durInput = document.getElementById('modal-duration-hours');
    if (durInput) durInput.value = '1';
    // Hours is the simpler default for a brand-new activity - typing "3"
    // beats picking an exact end clock time for most quick adds.
    setModalTimeMode('hours');

    const label = document.getElementById('modal-time-label');
    const submitBtn = document.getElementById('modal-submit-btn');
    const deleteBtn = document.getElementById('modal-delete-btn');
    const chronoBtn = document.getElementById('modal-start-chronometer-btn');
    if (label) label.innerText = t('activity.addTitle');
    if (submitBtn) { submitBtn.innerText = '+'; submitBtn.title = 'Add Time Block'; submitBtn.dataset.label = currentLang === 'es' ? 'Agregar' : 'Add'; }
    if (deleteBtn) deleteBtn.style.display = 'none';
    if (chronoBtn) chronoBtn.style.display = activeLiveTimerRef ? 'none' : 'flex';

    if (modal) {
        modal.style.display = 'block';
        positionModalNearClick(clickEvent);
    }
    showQuickAddPreview(clickEvent, dateKey); // #208
}

function openEditModal(dateKey, index, clickEvent) {
    if (!timeData[dateKey] || !timeData[dateKey][index]) return;
    const item = timeData[dateKey][index];
    quickAddSlotInfo = { mode: 'edit', dateKey, index };

    const modal = document.getElementById('quick-add-modal');
    const modalCatInput = document.getElementById('modal-category-name');
    if (modalCatInput) modalCatInput.value = item.category || '';
    document.getElementById('modal-activity-name').value = item.name || '';
    autoGrowActivityNotes();
    const dateInput = document.getElementById('modal-date-input');
    if (dateInput) dateInput.value = dateKey || '';
    const dateGroup = document.getElementById('modal-date-group');
    if (dateGroup) dateGroup.style.display = '';
    const projectGroupEdit = document.getElementById('modal-project-group');
    if (projectGroupEdit) projectGroupEdit.style.display = 'none';
    showModalPriority(false); // #74
    setModalType(item.type || 'actual');
    setModalUntimed(isUntimed(item));
    setModalCommit(!!item.commit);
    hideModalError();

    // timeRange is always stored as "HH:MM to HH:MM" (both the simple-hours
    // and exact-time entry paths write it in this same format), so it can
    // be split straight back into the two time inputs. Older/imported
    // entries without one fall back to a sensible default.
    const [rangeStart, rangeEnd] = (item.timeRange || '09:00 to 10:00').split(' to ');
    document.getElementById('modal-start-time').value = rangeStart || '09:00';
    document.getElementById('modal-end-time').value = rangeEnd || '10:00';
    const durInput = document.getElementById('modal-duration-hours');
    if (durInput) durInput.value = item.hours || 1;
    // Exact by default here - an existing entry already has a precise
    // range worth preserving as-is, unlike a brand-new "add".
    setModalTimeMode('exact');

    const label = document.getElementById('modal-time-label');
    const submitBtn = document.getElementById('modal-submit-btn');
    const deleteBtn = document.getElementById('modal-delete-btn');
    const chronoBtn = document.getElementById('modal-start-chronometer-btn');
    if (label) label.innerText = t('activity.editTitle');
    if (submitBtn) { submitBtn.innerText = '✓'; submitBtn.title = 'Save changes'; submitBtn.dataset.label = currentLang === 'es' ? 'Guardar' : 'Save'; }
    if (deleteBtn) deleteBtn.style.display = 'flex';
    if (chronoBtn) chronoBtn.style.display = 'none';

    if (modal) {
        modal.style.display = 'block';
        positionModalNearClick(clickEvent);
    }
}

// Opens the same quick-add/edit popup for a Backlog item (unscheduled -
// no date or clock time yet). The date field is hidden by default since
// there's nothing to show; filling it in and saving moves the item onto
// the calendar on that date, same as dragging it there.
function openBacklogEditModal(backlogId, clickEvent) {
    const item = backlogItems.find(i => i.id === backlogId);
    if (!item) return;
    quickAddSlotInfo = { mode: 'edit-backlog', backlogId };

    const modal = document.getElementById('quick-add-modal');
    const modalCatInput = document.getElementById('modal-category-name');
    if (modalCatInput) modalCatInput.value = item.category || '';
    document.getElementById('modal-activity-name').value = item.name || '';
    autoGrowActivityNotes();

    const dateInput = document.getElementById('modal-date-input');
    if (dateInput) dateInput.value = '';
    const dateGroup = document.getElementById('modal-date-group');
    if (dateGroup) dateGroup.style.display = 'none';

    const projectGroup = document.getElementById('modal-project-group');
    const projectSelect = document.getElementById('modal-project-select');
    if (projectGroup) projectGroup.style.display = 'block';
    if (projectSelect) {
        projectSelect.innerHTML = `<option value="">${t('kanban.noProject')}</option>` +
            boardProjects.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('');
        projectSelect.value = item.project || '';
    }
    showModalPriority(true, getPriority(item)); // #74

    setModalType(item.type || 'actual');
    setModalUntimed(isUntimed(item));
    setModalCommit(!!item.commit);
    hideModalError();

    // Backlog items only store a duration, not clock times - represent it
    // as a 09:00-start block of that length so the existing start/end
    // inputs (and the hours-from-times math in submitQuickAddModal) work
    // unchanged; the actual clock time is irrelevant until it's scheduled.
    const durationHrs = item.hours || 1;
    const endTotalMins = Math.min(23 * 60 + 59, (9 * 60) + Math.round(durationHrs * 60));
    document.getElementById('modal-start-time').value = '09:00';
    document.getElementById('modal-end-time').value = `${String(Math.floor(endTotalMins / 60)).padStart(2, '0')}:${String(endTotalMins % 60).padStart(2, '0')}`;
    const durInput = document.getElementById('modal-duration-hours');
    if (durInput) durInput.value = durationHrs;
    // A backlog item is really just a duration (no real clock time yet) -
    // Hours mode matches that directly.
    setModalTimeMode('hours');

    const label = document.getElementById('modal-time-label');
    const submitBtn = document.getElementById('modal-submit-btn');
    const deleteBtn = document.getElementById('modal-delete-btn');
    const chronoBtn = document.getElementById('modal-start-chronometer-btn');
    if (label) label.innerText = t('activity.editBacklogTitle');
    if (submitBtn) { submitBtn.innerText = '✓'; submitBtn.title = 'Save changes'; submitBtn.dataset.label = currentLang === 'es' ? 'Guardar' : 'Save'; }
    if (deleteBtn) deleteBtn.style.display = 'flex';
    if (chronoBtn) chronoBtn.style.display = 'none';

    if (modal) {
        modal.style.display = 'block';
        positionModalNearClick(clickEvent);
    }
}

function deleteModalActivity() {
    if (!quickAddSlotInfo) return;
    if (quickAddSlotInfo.mode === 'edit') {
        deleteBlock(quickAddSlotInfo.dateKey, quickAddSlotInfo.index);
    } else if (quickAddSlotInfo.mode === 'edit-backlog') {
        deleteBacklogItem(quickAddSlotInfo.backlogId);
    } else {
        return;
    }
    closeQuickAddModal();
}

function closeQuickAddModal() {
    removeQuickAddPreview(); // #208
    const modal = document.getElementById('quick-add-modal');
    if (modal) modal.style.display = 'none';
    quickAddSlotInfo = null;
    hideModalError();
}

function hideModalError() {
    const err = document.getElementById('modal-error-msg');
    if (err) err.style.display = 'none';
}

function showModalError(msg) {
    const err = document.getElementById('modal-error-msg');
    if (err) {
        err.innerText = msg;
        err.style.display = 'block';
    }
}

function submitQuickAddModal() {
    if (!quickAddSlotInfo) return;

    const category = document.getElementById('modal-category-name').value.trim() || 'General';
    const name = document.getElementById('modal-activity-name').value.trim();
    // Date is optional now - an empty value means "no date", so the item is
    // stored in the Backlog (unscheduled) instead of on a specific day.
    const dateVal = (document.getElementById('modal-date-input')?.value || '').trim();

    const startVal = document.getElementById('modal-start-time').value || '09:00';
    let endVal;
    if (modalTimeMode === 'hours') {
        const durHours = parseFloat(document.getElementById('modal-duration-hours').value) || 1;
        const [sH, sM] = startVal.split(':').map(Number);
        const totalMins = Math.min(24 * 60 - 1, (sH * 60 + sM) + Math.round(durHours * 60));
        endVal = `${String(Math.floor(totalMins / 60)).padStart(2, '0')}:${String(totalMins % 60).padStart(2, '0')}`;
    } else {
        endVal = document.getElementById('modal-end-time').value || '10:00';
    }
    const [sH, sM] = startVal.split(':').map(Number);
    const [eH, eM] = endVal.split(':').map(Number);
    const hours = (eH + eM / 60) - (sH + sM / 60);

    if (hours <= 0) {
        showModalError('End time must be after start time.');
        return;
    }

    const timeRange = `${startVal} to ${endVal}`;

    if (quickAddSlotInfo.mode === 'add') {
        if (dateVal) {
            if (!timeData[dateVal]) timeData[dateVal] = [];
            timeData[dateVal].push({ category, name, hours, timeRange, type: modalEntryType, ...(modalEntryUntimed ? { untimed: true } : {}), ...(modalEntryType === 'projected' && modalEntryCommit ? { commit: true } : {}) });
            saveData();
        } else {
            backlogItems.unshift({ // #80 new items on top
                id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
                category,
                name,
                hours,
                type: modalEntryType,
                ...(modalEntryUntimed ? { untimed: true } : {}), ...(modalEntryType === 'projected' && modalEntryCommit ? { commit: true } : {})
            });
            saveBacklogItems();
        }
    } else if (quickAddSlotInfo.mode === 'edit') {
        const { dateKey, index } = quickAddSlotInfo;
        if (timeData[dateKey] && timeData[dateKey][index]) {
            if (!dateVal) {
                // Date cleared - move this item out of the calendar and into
                // the Backlog. One combined undo snapshot, same pattern as
                // sendCalendarBlockToBacklog().
                pushUndoSnapshot();
                const [item] = timeData[dateKey].splice(index, 1);
                if (timeData[dateKey].length === 0) delete timeData[dateKey];
                backlogItems.unshift({ // #80 new items on top
                    id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
                    category,
                    name,
                    hours,
                    type: modalEntryType,
                ...(modalEntryUntimed ? { untimed: true } : {}), ...(modalEntryType === 'projected' && modalEntryCommit ? { commit: true } : {})
                });
                localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
                localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
                queueCloudSync();
            } else if (dateVal !== dateKey) {
                // Date changed - move the item to the new date key.
                pushUndoSnapshot();
                const [item] = timeData[dateKey].splice(index, 1);
                if (timeData[dateKey].length === 0) delete timeData[dateKey];
                if (!timeData[dateVal]) timeData[dateVal] = [];
                timeData[dateVal].push({ category, name, hours, timeRange, type: modalEntryType, ...(modalEntryUntimed ? { untimed: true } : {}), ...(modalEntryType === 'projected' && modalEntryCommit ? { commit: true } : {}) });
                localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
                queueCloudSync();
            } else {
                timeData[dateKey][index].category = category;
                timeData[dateKey][index].name = name;
                timeData[dateKey][index].type = modalEntryType;
                if (modalEntryUntimed) timeData[dateKey][index].untimed = true; else delete timeData[dateKey][index].untimed;
                if (modalEntryType === 'projected' && modalEntryCommit) timeData[dateKey][index].commit = true; else delete timeData[dateKey][index].commit; // #138
                timeData[dateKey][index].hours = hours;
                timeData[dateKey][index].timeRange = timeRange;
                saveData();
            }
        }
    } else if (quickAddSlotInfo.mode === 'edit-backlog') {
        const { backlogId } = quickAddSlotInfo;
        const item = backlogItems.find(i => i.id === backlogId);
        if (item) {
            if (dateVal) {
                // A date was filled in - schedule it straight onto the
                // calendar on that date, same one-snapshot pattern as
                // placeBacklogItemOnCalendar().
                pushUndoSnapshot();
                backlogItems = backlogItems.filter(i => i.id !== backlogId);
                if (selectedBacklogId === backlogId) selectedBacklogId = null;
                if (!timeData[dateVal]) timeData[dateVal] = [];
                timeData[dateVal].push({ category, name, hours, timeRange, type: modalEntryType, ...(modalEntryUntimed ? { untimed: true } : {}), ...(modalEntryType === 'projected' && modalEntryCommit ? { commit: true } : {}) });
                localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
                localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
                queueCloudSync();
            } else {
                // Still unscheduled - just update its fields in place.
                item.category = category;
                item.name = name;
                item.type = modalEntryType;
                if (modalEntryUntimed) item.untimed = true; else delete item.untimed;
                if (modalEntryType === 'projected' && modalEntryCommit) item.commit = true; else delete item.commit; // #138
                if (modalPriority) item.priority = modalPriority; else delete item.priority; // #74
                item.hours = Math.round(hours * 100) / 100;
                const projectSelect = document.getElementById('modal-project-select');
                if (projectSelect) item.project = projectSelect.value || null;
                saveBacklogItems();
            }
        }
    }

    closeQuickAddModal();
    refreshApp();
    renderBacklogList();
    // send it to the cloud right away (not after the usual short delay),
    // so it's already there if you open Nabu on another device
    if (typeof flushCloudSync === 'function') flushCloudSync();
}

function resizeTimeBlock(dateKey, index, startH, startM, durationHrs) {
    if (!timeData[dateKey] || !timeData[dateKey][index]) return;
    const item = timeData[dateKey][index];

    const totalStartMins = (startH * 60) + startM;
    const totalEndMins = Math.min(24 * 60 - 1, totalStartMins + Math.round(durationHrs * 60));

    item.hours = Math.round(durationHrs * 100) / 100;
    item.timeRange = `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')} to ${String(Math.floor(totalEndMins / 60)).padStart(2, '0')}:${String(totalEndMins % 60).padStart(2, '0')}`;

    saveData();
    refreshApp();
}

function moveTimeBlockAbsolute(sourceDate, index, targetDate, startHour, startMinutes) {
    if (!timeData[sourceDate] || !timeData[sourceDate][index]) return;

    const [item] = timeData[sourceDate].splice(index, 1);
    if (timeData[sourceDate].length === 0) delete timeData[sourceDate];

    const duration = getBlockDurationHours(item); // keep the exact length it had on the calendar
    const totalStartMins = (startHour * 60) + startMinutes;
    const totalEndMins = Math.min(24 * 60 - 1, totalStartMins + Math.round(duration * 60));

    item.timeRange = `${String(Math.floor(totalStartMins / 60)).padStart(2, '0')}:${String(totalStartMins % 60).padStart(2, '0')} to ${String(Math.floor(totalEndMins / 60)).padStart(2, '0')}:${String(totalEndMins % 60).padStart(2, '0')}`;

    if (!timeData[targetDate]) timeData[targetDate] = [];
    timeData[targetDate].push(item);

    saveData();
    refreshApp();
}

// Downloads EVERYTHING in the account (calendar time blocks, backlog,
// goals, category colors, all notes + notebooks) as one JSON file - so
// it can be brought into a brand new account via importData() below, or
// just kept as an offline backup. Used to only ever include timeData
// (the calendar), silently leaving notes/backlog/goals/notebooks behind
// - which made it useless as an actual "export everything" for exactly
// the "start a new account" use case it's for.
function exportData() {
    const payload = {
        exportedFrom: 'Lodge Time Budgeter',
        exportedAt: new Date().toISOString(),
        ...buildSyncPayload()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `lodge_time_budgeter_backup_${formatDateKey(new Date())}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showSaveToast('Backup downloaded', false);
    setTimeout(() => showSaveToast('', false), 1500);
}

async function importData(event) {
    const file = event.target.files[0];
    event.target.value = ''; // so picking the same file again still fires change
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async function(e) {
        let imported;
        try {
            imported = JSON.parse(e.target.result);
        } catch (err) {
            showSaveToast('⚠️ That file is not valid JSON', false);
            setTimeout(() => showSaveToast('', false), 3000);
            return;
        }
        if (typeof imported !== 'object' || imported === null) {
            showSaveToast('⚠️ That file is not a valid backup', false);
            setTimeout(() => showSaveToast('', false), 3000);
            return;
        }

        // Accept both the new full-account export shape (has any of the
        // real data keys) and the old timeData-only export shape (a
        // plain { "2026-01-01": [...] } object with no recognizable
        // keys at all) - so backups made before this change still import.
        const looksLikeFullExport = ['timeData', 'backlogItems', 'categoryGoals', 'customCategoryColors', 'notesData', 'notesNotebooks']
            .some(key => key in imported);

        const ok = await showConfirmDialog(
            looksLikeFullExport
                ? 'Import this backup? It will replace everything currently in your account - calendar, backlog, goals, and all notes.'
                : 'This looks like an older calendar-only backup. Import it? Your calendar will be replaced; notes and backlog stay as they are.',
            { confirmLabel: 'Import', danger: true }
        );
        if (!ok) return;

        if (looksLikeFullExport) {
            timeData = imported.timeData || {};
            backlogItems = imported.backlogItems || [];
            categoryGoals = imported.categoryGoals || {};
            customCategoryColors = imported.customCategoryColors || {};
            notesData = imported.notesData || [];
            notesNotebooks = imported.notesNotebooks || [];
        } else {
            // Old export shape: the whole file WAS timeData.
            timeData = imported;
        }

        localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
        localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
        localStorage.setItem('categoryGoals', JSON.stringify(categoryGoals));
        localStorage.setItem('customCategoryColors', JSON.stringify(customCategoryColors));
        localStorage.setItem('notesData', JSON.stringify(notesData));
        localStorage.setItem('notesNotebooks', JSON.stringify(notesNotebooks));

        currentNoteId = null;
        refreshApp();
        renderNotebookSelector();
        queueCloudSync(true);

        showSaveToast('Backup imported ✓', false);
        setTimeout(() => showSaveToast('', false), 2000);
    };
    reader.readAsText(file);
}

// Builds the same plain-text rendering of a note used by both
// exportCurrentNote() (downloads it as a .txt) and copyCurrentNoteText()
// (copies it straight to the clipboard) - title, notebook, and every
// text block's content in order; photos/voice notes/dividers are noted
// by position since they obviously can't become plain text themselves.
function buildNotePlainText(note) {
    ensureNoteBlocks(note);
    const lines = [note.title || 'Untitled note'];
    if (note.notebook) lines.push(`Notebook: ${note.notebook}`);
    lines.push('');

    assignVoiceNumbers(note);
    note.blocks.forEach(block => {
        if (block.type === 'text') {
            if ((block.content || '').trim()) lines.push(block.content);
        } else if (block.type === 'image') {
            lines.push(`[Photo${block.caption ? ': ' + block.caption : ''}]${block.sideText && block.sideText.trim() ? ' ' + block.sideText.trim() : ''}`);
        } else if (block.type === 'audio') {
            const markerText = (block.markers || []).map(m => `\n  📍 ${formatAudioDuration(m.t)}${m.label && m.label.trim() ? ' ' + m.label.trim() : ''}`).join('');
            lines.push(`[Voice note ${block.voiceNo} - ${formatAudioDuration(block.duration)}]${block.memo && block.memo.trim() ? ' ' + block.memo.trim() : ''}${markerText}`);
        } else if (block.type === 'divider') {
            lines.push('----------');
        }
    });

    return lines.join('\n\n');
}

// Downloads just the currently-open note as a plain, readable text file -
// use "Export everything" above for a full JSON backup that includes the
// actual media URLs.
function exportCurrentNote() {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;

    const blob = new Blob([buildNotePlainText(note)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeTitle = (note.title || 'untitled-note').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'note';
    a.download = `${safeTitle}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

// Downloads ALL notes (every notebook) as one JSON file - a lighter,
// notes-only export/backup for people who just want their notes
// portable without a full account backup. Reuses the same shape
// importData() already understands (a "notesData"/"notesNotebooks" full
// export, just without the calendar/backlog/goals keys), so this file
// can also be re-imported later via "Import backup" above.
// Shares whichever note is CURRENTLY OPEN - deliberately just that one,
// not the whole notes list - through WhatsApp's own share link or a
// plain mailto: link, the same way sharing works from any other app.
// Both hand off to something already installed/configured on the
// device (WhatsApp itself, or whatever the default mail app is) rather
// than this app trying to send anything on its own.
function shareCurrentNoteVia(method) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) {
        setVoiceStatus(t('notes.shareNoNoteOpen'));
        setTimeout(() => setVoiceStatus(''), 2500);
        return;
    }

    const text = buildNotePlainText(note);
    if (method === 'whatsapp') {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    } else if (method === 'email') {
        const subject = encodeURIComponent(note.title || 'Note');
        window.location.href = `mailto:?subject=${subject}&body=${encodeURIComponent(text)}`;
    }
}

function exportAllNotes() {
    if (!notesData.length) {
        showSaveToast('No notes to export yet', false);
        setTimeout(() => showSaveToast('', false), 1500);
        return;
    }
    const payload = {
        exportedFrom: 'Lodge Time Budgeter (notes only)',
        exportedAt: new Date().toISOString(),
        notesData,
        notesNotebooks
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `notes_backup_${formatDateKey(new Date())}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

// --- DROPBOX AUTO-BACKUP ---
// A second, fully independent backup destination alongside the manual
// "Export everything" download - once linked, a snapshot of everything
// (calendar, backlog, goals, notes) gets uploaded to your own Dropbox
// automatically in the background, no action needed each time.
//
// Deliberately independent of Supabase in every sense that matters:
// - The Dropbox refresh token lives ONLY in this browser's localStorage,
//   never inside app_data / buildSyncPayload() - if it were bundled into
//   the same synced blob as everything else, it would (a) get wiped out
//   by the exact kind of Supabase bug that caused a real data loss
//   earlier in this project, taking the backup link down with the data
//   it was meant to protect, and (b) leak your Dropbox access into any
//   "Export everything" JSON file you ever shared with anyone. Neither
//   is acceptable for something whose whole point is to be a safety net.
// - Trade-off: linking is per-browser, not synced across devices. That's
//   the right trade for a backup mechanism.
// - Keeps DATED files (lodge_backup_2026-08-21.json etc.), not just one
//   overwritten "latest" file - so even if a future bug silently backs
//   up bad/empty data once, every earlier day's backup is untouched and
//   still recoverable. A single overwritten "latest" file would have
//   the exact same blind spot the Supabase bug did.
//
// SETUP (one-time, done by whoever owns this Dropbox integration - see
// the DROPBOX_CLIENT_ID placeholder below):
//   1. https://www.dropbox.com/developers/apps -> Create app
//   2. Choose "Scoped access" -> "App folder" (NOT "Full Dropbox" - this
//      sandboxes the app to its own dedicated folder inside the user's
//      Dropbox, so it can never see or touch anything else in their
//      account, regardless of what site/user is granting access)
//   3. Name it anything (e.g. "Lodge Time Budgeter Backups")
//   4. In the app's Settings tab: under "OAuth 2" -> "Redirect URIs",
//      add this site's exact URL (e.g.
//      https://nabuapp.online/app.html)
//   5. Copy the "App key" shown at the top of the Settings tab into
//      DROPBOX_CLIENT_ID below.
const DROPBOX_CLIENT_ID = '4nx0s8pdmsywjfs';
const DROPBOX_REDIRECT_URI = window.location.origin + window.location.pathname;
const DROPBOX_AUTO_BACKUP_MIN_INTERVAL_MS = 15 * 60 * 1000; // at most once per 15 min automatically
let lastDropboxAutoBackupAt = 0;
let dropboxAccessTokenCache = null; // { token, expiresAt }
let pendingFirstDropboxBackup = false; // set true right after linking; acted on once boot has real data loaded (see bootAppWithSession)

function isDropboxConfigured() {
    return DROPBOX_CLIENT_ID && DROPBOX_CLIENT_ID !== 'PASTE_YOUR_DROPBOX_APP_KEY_HERE';
}

function getDropboxRefreshToken() {
    return localStorage.getItem('dropboxRefreshToken');
}

// --- PKCE helpers (no client secret needed - safe to run entirely
// client-side, same reason Supabase's anon key is safe to have in this
// file) ---
function dropboxRandomVerifier() {
    const arr = new Uint8Array(64);
    crypto.getRandomValues(arr);
    return btoa(String.fromCharCode(...arr)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function dropboxChallengeFromVerifier(verifier) {
    const data = new TextEncoder().encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Kicks off linking: redirects to Dropbox's own consent screen. Nothing
// happens here except building that URL - the actual token exchange
// happens after Dropbox redirects back (see handleDropboxOAuthRedirect,
// called on every page load).
async function linkDropboxAccount() {
    if (!isDropboxConfigured()) {
        showSaveToast('⚠️ Dropbox isn\'t set up yet - see DROPBOX_CLIENT_ID in the JS file', false);
        setTimeout(() => showSaveToast('', false), 4000);
        return;
    }
    const verifier = dropboxRandomVerifier();
    const challenge = await dropboxChallengeFromVerifier(verifier);
    sessionStorage.setItem('dropboxPkceVerifier', verifier);

    const params = new URLSearchParams({
        client_id: DROPBOX_CLIENT_ID,
        redirect_uri: DROPBOX_REDIRECT_URI,
        response_type: 'code',
        code_challenge: challenge,
        code_challenge_method: 'S256',
        token_access_type: 'offline' // needed to get a refresh_token back, so backups can keep happening without you re-linking every few hours
    });
    window.location.href = `https://www.dropbox.com/oauth2/authorize?${params.toString()}`;
}

// Runs on every page load - checks whether we just got redirected back
// from Dropbox's consent screen (a ?code=... in the URL) and, if so,
// exchanges that code for real tokens and stores the refresh token.
async function handleDropboxOAuthRedirect() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (!code) return;

    // Clean the code out of the URL right away regardless of outcome -
    // it's single-use and shouldn't linger in the address bar/history.
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);

    const verifier = sessionStorage.getItem('dropboxPkceVerifier');
    sessionStorage.removeItem('dropboxPkceVerifier');
    if (!verifier) return; // redirect from an unrelated/stale link attempt - nothing we can do with it

    try {
        const res = await fetch('https://api.dropboxapi.com/oauth2/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                code,
                grant_type: 'authorization_code',
                client_id: DROPBOX_CLIENT_ID,
                code_verifier: verifier,
                redirect_uri: DROPBOX_REDIRECT_URI
            })
        });
        const data = await res.json();
        if (!res.ok || !data.refresh_token) throw new Error(data.error_description || data.error || 'No refresh token returned');

        localStorage.setItem('dropboxRefreshToken', data.refresh_token);
        dropboxAccessTokenCache = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
        updateDropboxUI();
        showSaveToast('📦 Dropbox linked - backups will happen automatically', false);
        setTimeout(() => showSaveToast('', false), 3000);
        // Don't back up immediately here - this can run before the real
        // Supabase data has finished loading (this whole page just
        // reloaded via the OAuth redirect), which would back up the
        // still-blank starting state as the very first "backup" - the
        // exact same class of bug just fixed for emergencySaveOnExit.
        // bootAppWithSession fires the real first backup once data has
        // actually loaded instead (see pendingFirstDropboxBackup below).
        pendingFirstDropboxBackup = true;
    } catch (err) {
        console.error('Dropbox linking failed:', err);
        showSaveToast('⚠️ Dropbox linking failed - try again', false);
        setTimeout(() => showSaveToast('', false), 3000);
    }
}

// Returns a currently-valid access token, refreshing via the stored
// refresh_token if the cached one is missing/expired. Access tokens are
// short-lived (~4 hours) by design on Dropbox's side; the refresh_token
// itself doesn't expire (unless you unlink from Dropbox's own end).
async function getDropboxAccessToken() {
    if (dropboxAccessTokenCache && dropboxAccessTokenCache.expiresAt > Date.now()) {
        return dropboxAccessTokenCache.token;
    }
    const refreshToken = getDropboxRefreshToken();
    if (!refreshToken) return null;

    const res = await fetch('https://api.dropboxapi.com/oauth2/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'refresh_token',
            refresh_token: refreshToken,
            client_id: DROPBOX_CLIENT_ID
        })
    });
    if (!res.ok) {
        console.error('Dropbox token refresh failed - the link may have been revoked from Dropbox\'s side');
        return null;
    }
    const data = await res.json();
    dropboxAccessTokenCache = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
    return data.access_token;
}

async function uploadJsonToDropbox(path, jsonStr, accessToken) {
    const res = await fetch('https://content.dropboxapi.com/2/files/upload', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Dropbox-API-Arg': JSON.stringify({ path, mode: 'overwrite', mute: true }),
            'Content-Type': 'application/octet-stream'
        },
        body: jsonStr
    });
    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Dropbox upload failed (${res.status}): ${text.slice(0, 200)}`);
    }
}

// Uploads two files each time: a dated one (a real historical snapshot,
// never overwritten again once that day has passed) and latest.json
// (always current, easy to grab without hunting for the newest date).
// silent=true is used for the automatic background trigger, so routine
// backups don't pop up a toast every 15 minutes.
async function backupNowToDropbox(silent) {
    if (!isDropboxConfigured() || !getDropboxRefreshToken()) return;
    try {
        const token = await getDropboxAccessToken();
        if (!token) {
            if (!silent) {
                showSaveToast('⚠️ Dropbox link expired - please link again', false);
                setTimeout(() => showSaveToast('', false), 3000);
            }
            return;
        }
        const payload = {
            exportedFrom: 'Lodge Time Budgeter (automatic Dropbox backup)',
            exportedAt: new Date().toISOString(),
            ...buildSyncPayload()
        };
        const jsonStr = JSON.stringify(payload, null, 2);
        const dateStr = formatDateKey(new Date());

        await uploadJsonToDropbox(`/lodge_backup_${dateStr}.json`, jsonStr, token);
        await uploadJsonToDropbox('/lodge_backup_latest.json', jsonStr, token);

        lastDropboxAutoBackupAt = Date.now();
        updateDropboxUI();
        if (!silent) {
            showSaveToast('📦 Backed up to Dropbox ✓', false);
            setTimeout(() => showSaveToast('', false), 2000);
        }
    } catch (err) {
        console.error('Dropbox backup failed:', err);
        if (!silent) {
            showSaveToast('⚠️ Dropbox backup failed - check your connection', false);
            setTimeout(() => showSaveToast('', false), 3000);
        }
    }
}

// Called from saveUserData() on every successful Supabase save (see
// below) - rate-limited so a burst of edits doesn't hammer Dropbox's
// API with an upload per keystroke; only fires if enough time has
// passed since the last one.
function maybeAutoBackupToDropbox() {
    if (!getDropboxRefreshToken()) return;
    if (Date.now() - lastDropboxAutoBackupAt < DROPBOX_AUTO_BACKUP_MIN_INTERVAL_MS) return;
    backupNowToDropbox(true);
}

function unlinkDropboxAccount() {
    localStorage.removeItem('dropboxRefreshToken');
    dropboxAccessTokenCache = null;
    updateDropboxUI();
    showSaveToast('Dropbox unlinked', false);
    setTimeout(() => showSaveToast('', false), 2000);
}

function updateDropboxUI() {
    const connected = !!getDropboxRefreshToken();
    const statusText = lastDropboxAutoBackupAt
        ? `Backed up ${new Date(lastDropboxAutoBackupAt).toLocaleTimeString()}`
        : 'Linked';

    // Compact header button (visible from every tab, not just Analytics) -
    // swaps between "Link Dropbox" and a live status pill that doubles as
    // a one-click "back up now" button. The Analytics section used to
    // have its own fuller row (link/status/backup now/unlink) - removed
    // since it just duplicated this one; "Unlink" is the one action that
    // needed a new home, so it lives right here too now.
    const headerLinkBtn = document.getElementById('dropbox-header-link-btn');
    const headerStatusBtn = document.getElementById('dropbox-header-status-btn');
    const headerStatusText = document.getElementById('dropbox-header-status-text');
    const unlinkBtn = document.getElementById('dropbox-unlink-btn');
    if (headerLinkBtn && headerStatusBtn && headerStatusText) {
        headerLinkBtn.style.display = connected ? 'none' : 'flex';
        headerStatusBtn.style.display = connected ? 'flex' : 'none';
        if (connected) headerStatusText.textContent = statusText;
    }
    if (unlinkBtn) unlinkBtn.style.display = connected ? 'flex' : 'none';
    if (typeof updateHeaderActionsScrollHint === 'function') updateHeaderActionsScrollHint();
}

// Runs once on load - if this page load IS the redirect back from
// Dropbox's consent screen, complete the linking. Harmless no-op
// otherwise (no ?code= param present).
handleDropboxOAuthRedirect();



// --- BACKLOG ITEMS (RENDERED AS REAL CALENDAR ACTIVITY BLOCKS) ---
let backlogItems = [];

function saveBacklogItems() {
    pushUndoSnapshot();
    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    queueCloudSync();
}

// Toggle Backlog Drawer Visibility (slides open to the right on desktop;
// opens as a full page on phones - see the max-width:768px CSS block).
// Also locks background scroll on phones while it's open, since it's now
// covering the whole screen rather than floating over partially-visible
// content.
function toggleBacklogDrawer(e) {
    if (e) e.stopPropagation();
    const drawer = document.getElementById('backlog-drawer');
    const backdrop = document.getElementById('backlog-drawer-backdrop');
    if (!drawer) return;
    const isOpen = drawer.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open', isOpen);
    document.body.classList.toggle('backlog-drawer-open', isOpen);
}

// Add a new unscheduled item to the backlog
function addBacklogItem() {
    const catInput = document.getElementById('backlog-category');
    const nameInput = document.getElementById('backlog-name');
    const hoursInput = document.getElementById('backlog-hours');

    const category = catInput.value.trim() || 'general';
    const name = nameInput.value.trim();
    const hours = parseFloat(hoursInput.value) || 1;

    backlogItems.unshift({ // #80 new items on top
        id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        category,
        name,
        hours,
        type: 'actual',
        status: 'todo',
        ...((p => p ? { priority: p } : {})(readAddPriority('backlog-priority'))) // #74
    });

    saveBacklogItems();
    catInput.value = '';
    nameInput.value = '';
    hoursInput.value = 1;
    renderBacklogList();
}

// Same idea as addBacklogItem() above (backlog items and Kanban cards
// are the exact same underlying objects, see the BOARD section further
// down) - just reading from the Kanban section's own fields instead of
// the drawer's, so you can create a card directly from here too, not
// only by dragging an existing backlog item in. Lands in To Do by
// default, same starting point a plain backlog item gets.
function addBoardItem() {
    const catInput = document.getElementById('board-add-category');
    const nameInput = document.getElementById('board-add-name');
    if (!catInput) return;
    if (!catInput.value.trim() && !nameInput.value.trim()) { catInput.focus(); return; } // #204 don't add an empty 'general' card

    const category = catInput.value.trim() || 'general';
    const name = nameInput.value.trim();

    backlogItems.unshift({ // #80 new items on top
        id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        category,
        name,
        hours: 1, // a task created from Kanban has no duration up front (Kanban is about tasks, not scheduled time) - this is just an internal placeholder used only if/when it's later dragged onto the calendar, and can be resized there like any other block
        type: 'actual',
        status: 'todo',
        // Adding a card while viewing a specific project tags it to that
        // project automatically - otherwise it would silently vanish
        // from view the moment it's added, since the filtered columns
        // only show items tagged to the project currently selected.
        project: activeBoardProject || null,
        ...((p => p ? { priority: p } : {})(readAddPriority('board-add-priority'))) // #74
    });

    saveBacklogItems();
    catInput.value = '';
    nameInput.value = '';
    renderBacklogList(); // also re-renders the Board (see renderBacklogList)
}

function deleteBacklogItem(id) {
    backlogItems = backlogItems.filter(i => i.id !== id);
    if (selectedBacklogId === id) selectedBacklogId = null;
    saveBacklogItems();
    renderBacklogList();
}

// Reorder two backlog items by dragging one on top of the other (drop
// target's index takes the dragged item's place). Replaces the old
// up/down arrow buttons entirely - drag the card itself instead.
function reorderBacklogItem(draggedId, targetId) {
    const fromIdx = backlogItems.findIndex(i => i.id === draggedId);
    const toIdx = backlogItems.findIndex(i => i.id === targetId);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;

    const [item] = backlogItems.splice(fromIdx, 1);
    backlogItems.splice(toIdx, 0, item);
    saveBacklogItems();
    renderBacklogList();
}

// Drop a backlog item onto a day column -> becomes a real scheduled block
//
// BUGFIX: this used to call saveBacklogItems() and then saveData()
// separately. Each of those pushes its own undo snapshot, so one drag
// action produced TWO entries on the undo stack instead of one, and the
// second snapshot's "backlogItems" already reflected the post-drag state
// (since saveBacklogItems() had already written it to localStorage).
// Net effect: pressing Ctrl+Z once only half-undid the action - the item
// vanished from the calendar but did not reappear in the backlog until a
// second undo. Fix: take exactly one undo snapshot before either mutation,
// then persist both keys and sync once.
function placeBacklogItemOnCalendar(backlogId, targetDate, startHour, startMinutes) {
    const item = backlogItems.find(i => i.id === backlogId);
    if (!item) return;

    pushUndoSnapshot();

    // Deliberately NOT removed from backlogItems - a backlog/Kanban
    // entry represents a TASK, which can take multiple scheduled
    // sessions across several days to finish. Dragging it onto the
    // calendar creates one such session (a scheduled block) without
    // consuming the task itself; the task only leaves Backlog/Doing/
    // Done when someone drags its card there directly, or deletes it.
    const duration = item.hours || 1;
    const totalStartMins = (startHour * 60) + startMinutes;
    const totalEndMins = Math.min(24 * 60 - 1, totalStartMins + Math.round(duration * 60));

    const newBlock = {
        category: item.category,
        name: item.name,
        hours: duration,
        timeRange: `${String(startHour).padStart(2, '0')}:${String(startMinutes).padStart(2, '0')} to ${String(Math.floor(totalEndMins / 60)).padStart(2, '0')}:${String(totalEndMins % 60).padStart(2, '0')}`,
        type: item.type || 'actual'
    };

    if (!timeData[targetDate]) timeData[targetDate] = [];
    timeData[targetDate].push(newBlock);

    localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
    queueCloudSync();

    refreshApp();
    renderBacklogList();
}

// Drag a scheduled calendar activity into the backlog drawer -> becomes unscheduled again
// BUGFIX: same double-snapshot issue as placeBacklogItemOnCalendar above,
// mirrored in the other direction. Fixed the same way - one snapshot, then
// both keys persisted together.
function sendCalendarBlockToBacklog(sourceDate, index, targetStatus) {
    if (!timeData[sourceDate] || !timeData[sourceDate][index]) return;

    pushUndoSnapshot();

    const [item] = timeData[sourceDate].splice(index, 1);
    if (timeData[sourceDate].length === 0) delete timeData[sourceDate];

    backlogItems.unshift({ // #80 new items on top
        id: 'bl_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        category: item.category,
        name: item.name,
        hours: item.hours || 1,
        type: item.type || 'actual',
        status: targetStatus || 'todo'
    });

    localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    queueCloudSync();

    refreshApp();
    renderBacklogList();
}

// Adjust a backlog item's duration (called when its resize handle is
// dragged) - mirrors resizeTimeBlock() on the big calendar, except there's
// no clock time to update, just the stored hours.
function resizeBacklogItem(id, newHours) {
    const item = backlogItems.find(i => i.id === id);
    if (!item) return;
    item.hours = Math.max(0.25, Math.round(newHours * 100) / 100);
    saveBacklogItems();
    renderBacklogList();
}

// Render the backlog strip as a literal copy of one .matrix-day-col from the
// big calendar: the same 24 dashed hourly background slots, and the same
// absolutely-positioned, drag-to-resize .visual-block cards - just stacked
// back-to-back in list order instead of pinned to a real clock time, and
// with "Backlog" in the header instead of a day name.
function renderBacklogList() {
    const list = document.getElementById('backlog-block-list');
    const badge = document.getElementById('backlog-badge-count');
    // The drawer only ever shows things that might still need scheduling
    // - once a task is moved to Done on the Kanban board, it's finished,
    // so it drops out of this list automatically. It's still fully
    // visible in Kanban's own Done column (that reads status directly,
    // unaffected by this filter) - this only controls what shows up
    // here, next to the calendar.
    let drawerItems = backlogItems.filter(i => (i.status || 'todo') !== 'done');
    if (typeof backlogSortByPriority !== 'undefined' && backlogSortByPriority) drawerItems = sortByPriority(drawerItems); // #74
    if (badge) badge.innerText = drawerItems.length;
    renderBoardSection();
    if (!list) return;

    list.innerHTML = '';

    // 24 hourly background slots, identical look to a calendar day column
    // (#58: only when the list is empty - with items, the cards are
    // stacked as a normal list so each one is tall enough to read)
    if (drawerItems.length === 0) for (let h = 0; h < 24; h++) {
        const slot = document.createElement('div');
        slot.className = 'matrix-slot';
        list.appendChild(slot);
    }
    list.classList.toggle('backlog-readable', drawerItems.length > 0);

    if (drawerItems.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'backlog-empty-msg';
        empty.innerHTML = 'No backlog items yet.<br>Add one above, drag an activity in, or paste (Ctrl+V) here.';
        list.appendChild(empty);
        list.style.minHeight = `${24 * 40}px`;
        return;
    }

    let cursorTop = 0;

    drawerItems.forEach(item => {
        const color = getCategoryColor(item.category);
        const durationHrs = item.hours || 1;
        const heightPx = Math.max(durationHrs * 40, 18);

        const block = document.createElement('div');
        block.className = `visual-block backlog-block ${item.type || 'actual'}${isUntimed(item) ? ' untimed' : ''}`;
        if (selectedBacklogId === item.id) block.classList.add('selected-block');
        // #58 Readable cards: as tall as their text needs (never shorter
        // than their hours), stacked one under the other.
        block.style.minHeight = `${heightPx}px`;
        block.style.backgroundColor = color;
        block.style.setProperty('--block-color', color); // #66
        block.style.cursor = 'grab';
        block.draggable = true;
        block.dataset.backlogId = item.id;

        block.innerHTML = `
            <div class="visual-block-title">${priorityPillHtml(item)}${item.type === 'projected' ? '🌫️ ' : ''}${escapeHtml(item.category)}</div>
            ${item.name ? `<div style="font-size:0.65rem; line-height:1.1;">${escapeHtml(item.name)}</div>` : ''}
            <div class="visual-block-time">${item.hours} hr${item.hours == 1 ? '' : 's'}</div>
            <div class="resize-handle"></div>
        `;

        // Single click to select (enables Delete/Supr key and Ctrl+C)
        block.addEventListener('click', (e) => {
            e.stopPropagation();
            setSelectedBacklogItem(item.id);
        });

        // Double click / double tap to open the same edit popup used by
        // calendar activities, so you can retitle, recategorize, change
        // hours, or send it straight to a specific date.
        block.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            openBacklogEditModal(item.id, e);
        });
        addDoubleTapListener(block, (e) => openBacklogEditModal(item.id, e));

        block.addEventListener('dragstart', (e) => {
            draggedBlockInfo = { source: 'backlog', backlogId: item.id, grabOffsetY: 0 };
            block.style.opacity = '0.3';
            e.stopPropagation();
        });

        block.addEventListener('dragend', () => {
            block.style.opacity = item.type === 'projected' ? '0.55' : '1';
            list.querySelectorAll('.backlog-drop-target').forEach(el => el.classList.remove('backlog-drop-target'));
        });

        // Drag-to-reorder: hovering another backlog card while dragging
        // highlights it as the drop target, and releasing over it moves
        // the dragged card to that position in the stack. This is what
        // replaced the old up/down arrow buttons.
        block.addEventListener('dragover', (e) => {
            if (!draggedBlockInfo || draggedBlockInfo.source !== 'backlog' || draggedBlockInfo.backlogId === item.id) return;
            e.preventDefault();
            e.stopPropagation();
            block.classList.add('backlog-drop-target');
        });

        block.addEventListener('dragleave', () => {
            block.classList.remove('backlog-drop-target');
        });

        block.addEventListener('drop', (e) => {
            if (!draggedBlockInfo || draggedBlockInfo.source !== 'backlog' || draggedBlockInfo.backlogId === item.id) return;
            e.preventDefault();
            e.stopPropagation();
            block.classList.remove('backlog-drop-target');
            reorderBacklogItem(draggedBlockInfo.backlogId, item.id);
            draggedBlockInfo = null;
        });

        // Resize handle - drag the bottom edge to grow/shrink it, exactly
        // like activities on the big calendar.
        const handle = block.querySelector('.resize-handle');
        handle.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            block.draggable = false;
            const startY = e.clientY;
            const startHeight = heightPx;

            const onMouseMove = (moveEvt) => {
                const deltaY = moveEvt.clientY - startY;
                const rawMins = ((startHeight + deltaY) / 40) * 60;
                const snappedMins = Math.max(15, Math.round(rawMins / 15) * 15);
                block.style.minHeight = `${(snappedMins / 60) * 40}px`;
            };

            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
                block.draggable = true;
                resizeBacklogItem(item.id, parseFloat(block.style.minHeight) / 40);
            };

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });

        // Delete button, top-right corner of the card. Up/down arrows are
        // gone - drag the card itself onto another card to reorder instead.
        const delBtn = document.createElement('button');
        delBtn.className = 'backlog-block-del';
        delBtn.innerHTML = '✕';
        delBtn.title = 'Delete';
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteBacklogItem(item.id);
        };
        block.appendChild(delBtn);

        list.appendChild(block);
        cursorTop += heightPx;
    });

    // Keep the strip tall enough to hold every stacked item (never shorter
    // than a full 24hr calendar column) so nothing overlaps or gets clipped.
    list.style.minHeight = '';
}

// Wire the drawer itself as a drop target so calendar activities dragged in
// become unscheduled backlog items again.
function initBacklogPanel() {
    const drawer = document.getElementById('backlog-drawer');
    if (drawer) {
        drawer.addEventListener('dragover', (e) => e.preventDefault());
        drawer.addEventListener('drop', (e) => {
            e.preventDefault();
            if (!draggedBlockInfo || draggedBlockInfo.source !== 'calendar') return;
            sendCalendarBlockToBacklog(draggedBlockInfo.sourceDate, draggedBlockInfo.index);
            draggedBlockInfo = null;
        });
    }
    renderBacklogList();
    initBoardSection();
}

// --- BOARD (To Do / Doing / Done) ---
// A second, fuller view of the exact same backlogItems array the drawer
// already uses - a card here and a card in the drawer are the same
// object, just status defaults to 'todo' so an item with no status yet
// (anything created before this existed) shows up in To Do rather than
// vanishing. The drawer stays as the quick, narrow "things I haven't
// scheduled" list; this is the fuller three-column view of the same
// data, its own top-level section since three real columns need more
// room than a sidebar drawer can give them.
//
// Deliberately reuses draggedBlockInfo (the same variable the drawer and
// calendar already share) rather than inventing a separate drag system -
// a card dragged out of a Board column already lands correctly on the
// calendar for free, since the calendar's day-column drop handler only
// ever looks up backlogItems by id, not which UI the drag started in.
const BOARD_DOING_WIP_LIMIT = 3;
const BOARD_COLUMNS = [
    { status: 'todo', label: '📥 To Do' },
    { status: 'doing', label: '🔨 Doing' },
    { status: 'done', label: '✅ Done' }
];

function boardItemsByStatus(status) {
    // Anything without a status at all (every item that existed before
    // Board did) is treated as 'todo' - so upgrading to this feature
    // never makes existing backlog items disappear from view.
    let items = backlogItems.filter(i => (i.status || 'todo') === status);
    // "" (the default/"All" view) shows everything regardless of
    // project - an item tagged to a project is still exactly the same
    // item you see here, never a separate copy that could drift out of
    // sync with the project-filtered view.
    if (activeBoardProject) {
        items = items.filter(i => (i.project || '') === activeBoardProject);
    }
    if (typeof boardSortByPriority !== 'undefined' && boardSortByPriority) items = sortByPriority(items); // #74
    return items;
}

function initBoardSection() {
    BOARD_COLUMNS.forEach(col => {
        const el = document.getElementById(`board-col-${col.status}`);
        if (!el) return;
        el.addEventListener('dragover', (e) => e.preventDefault());
        el.addEventListener('drop', (e) => {
            e.preventDefault();
            if (!draggedBlockInfo) return;
            if (draggedBlockInfo.source === 'calendar') {
                // A calendar activity dragged straight into a Board
                // column - becomes a backlog item AND lands directly in
                // that column in one motion, rather than always having
                // to go through To Do first.
                if (col.status === 'doing' && boardItemsByStatus('doing').length >= BOARD_DOING_WIP_LIMIT) {
                    showSaveToast(`Doing is full (${BOARD_DOING_WIP_LIMIT}/${BOARD_DOING_WIP_LIMIT}) - finish or move something first`, false);
                    setTimeout(() => showSaveToast('', false), 2500);
                    draggedBlockInfo = null;
                    return;
                }
                sendCalendarBlockToBacklog(draggedBlockInfo.sourceDate, draggedBlockInfo.index, col.status);
                draggedBlockInfo = null;
                return;
            }
            if (draggedBlockInfo.source === 'backlog') {
                moveBoardItem(draggedBlockInfo.backlogId, col.status, null);
                draggedBlockInfo = null;
            }
        });

        // Completes an armed touch-move (see toggleArmedMoveBoardCard) -
        // a tap anywhere in this column while a card is armed moves it
        // here. Does nothing when nothing's armed, so it's inert during
        // normal scrolling/tapping.
        el.addEventListener('touchend', (e) => {
            if (!armedMoveBoardCardId) return;
            if (e.target.closest('.board-card')) return; // let the card's own dblclick-arm/buttons handle taps directly on a card
            e.preventDefault();
            const movingId = armedMoveBoardCardId;
            armedMoveBoardCardId = null;
            if (navigator.vibrate) navigator.vibrate(30);
            moveBoardItem(movingId, col.status, null);
        });
    });
    renderBoardSection();
}

// Moves a card to (or within) a column: pulls it out of its current
// position, sets its status, and re-inserts either at the end of the
// column (beforeId is null - dropped on empty column space) or right
// before a specific card (beforeId set - dropped on top of another
// card, for precise reordering). Enforces the Doing WIP limit here so
// every path that can move a card into Doing (drawer drag, calendar
// drag, board-to-board drag) goes through the same check.
function moveBoardItem(draggedId, newStatus, beforeId) {
    const idx = backlogItems.findIndex(i => i.id === draggedId);
    if (idx === -1) return;
    const item = backlogItems[idx];
    const currentStatus = item.status || 'todo';

    if (newStatus === 'doing' && currentStatus !== 'doing') {
        const doingCount = boardItemsByStatus('doing').length;
        if (doingCount >= BOARD_DOING_WIP_LIMIT) {
            showSaveToast(`Doing is full (${BOARD_DOING_WIP_LIMIT}/${BOARD_DOING_WIP_LIMIT}) - finish or move something first`, false);
            setTimeout(() => showSaveToast('', false), 2500);
            return;
        }
    }

    pushUndoSnapshot();
    backlogItems.splice(idx, 1);
    item.status = newStatus;

    if (beforeId) {
        const targetIdx = backlogItems.findIndex(i => i.id === beforeId);
        backlogItems.splice(targetIdx === -1 ? backlogItems.length : targetIdx, 0, item);
    } else {
        backlogItems.push(item);
    }

    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    queueCloudSync();
    renderBacklogList(); // also re-renders the Board (see renderBacklogList)
}

function saveBoardProjects() {
    localStorage.setItem('boardProjects', JSON.stringify(boardProjects));
    queueCloudSync(); // a project created with no items in it yet had nothing else to trigger a sync, so it could vanish on the next cloud pull from another device
}

function renderBoardProjectManagerLabel() {
    const label = document.getElementById('board-project-manager-label');
    if (label) label.textContent = activeBoardProject || t('kanban.allProjects');
}

function setActiveBoardProject(proj) {
    activeBoardProject = proj;
    localStorage.setItem('activeBoardProject', proj);
    renderBoardSection();
}

function submitNewBoardProject() {
    const input = document.getElementById('board-project-new-input');
    if (!input) return;
    const trimmed = input.value.trim();
    if (!trimmed) return;
    if (!boardProjects.includes(trimmed)) {
        boardProjects.push(trimmed);
        saveBoardProjects();
    }
    input.value = '';
    setActiveBoardProject(trimmed);
}

// --- BOARD PROJECT MANAGER (see, select, rename, delete) ---
// Everything project-related lives in this one dropdown now: the
// trigger button shows whichever project is active (or "All"), the
// panel opens to an "add a new project" field plus the full list -
// tap a name to switch to it and close, ✎ to rename inline, 🗑 to
// delete. Same interaction pattern as the Categories manager.
function toggleBoardProjectManagerDropdown() {
    const panel = document.getElementById('board-project-manager-panel');
    const trigger = document.getElementById('board-project-manager-trigger');
    if (!panel) return;
    const opening = !panel.classList.contains('open');
    panel.classList.toggle('open', opening);
    if (trigger) trigger.classList.toggle('open', opening);
    if (opening) renderBoardProjectManagerDropdown();
}
document.addEventListener('click', (e) => {
    const manager = document.getElementById('board-project-manager');
    const panel = document.getElementById('board-project-manager-panel');
    if (!manager || !panel || !panel.classList.contains('open')) return;
    if (!manager.contains(e.target)) {
        panel.classList.remove('open');
        document.getElementById('board-project-manager-trigger')?.classList.remove('open');
    }
});

function renderBoardProjectManagerDropdown() {
    const list = document.getElementById('board-project-manager-list');
    if (!list) return;
    list.innerHTML = '';

    const allRow = document.createElement('div');
    allRow.className = 'category-manager-row';
    allRow.innerHTML = `<span class="category-manager-name" style="cursor:pointer;">${activeBoardProject === '' ? '✓ ' : ''}${t('kanban.allProjects')}</span>`;
    allRow.querySelector('.category-manager-name').addEventListener('click', () => {
        setActiveBoardProject('');
        toggleBoardProjectManagerDropdown();
    });
    list.appendChild(allRow);

    if (boardProjects.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'category-manager-empty';
        empty.textContent = t('kanban.noProjectsYet');
        list.appendChild(empty);
        return;
    }

    boardProjects.forEach(proj => {
        const count = backlogItems.filter(i => (i.project || '') === proj).length;
        const isActive = activeBoardProject === proj;
        const row = document.createElement('div');
        row.className = 'category-manager-row';
        row.innerHTML = `
            <span class="category-manager-name" title="${escapeHtml(proj)}">${isActive ? '✓ ' : ''}${escapeHtml(proj)} <span style="opacity:0.6; font-weight:400;">(${count})</span></span>
            <button type="button" class="category-manager-del-btn" title="${t('kanban.renameProject')}">✎</button>
            <button type="button" class="category-manager-del-btn" title="${t('kanban.deleteProject')}">🗑</button>
        `;
        const [renameBtn, delBtn] = row.querySelectorAll('.category-manager-del-btn');
        row.querySelector('.category-manager-name').addEventListener('click', () => {
            setActiveBoardProject(proj);
            toggleBoardProjectManagerDropdown();
        });
        renameBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            startRenameBoardProjectInline(proj, row);
        });
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteBoardProject(proj);
        });
        list.appendChild(row);
    });
}

function startRenameBoardProjectInline(name, rowEl) {
    const nameEl = rowEl.querySelector('.category-manager-name');
    if (!nameEl) return;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'category-manager-rename-input';
    input.value = name;
    const commit = () => {
        const newName = input.value.trim();
        if (newName && newName !== name && !boardProjects.includes(newName)) {
            renameBoardProjectEverywhere(name, newName);
        }
        renderBoardProjectManagerDropdown();
    };
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') commit();
        if (e.key === 'Escape') renderBoardProjectManagerDropdown();
    });
    input.addEventListener('blur', commit);
    nameEl.replaceWith(input);
    input.focus();
    input.select();
}

// Renames a project everywhere it's referenced: the master list, the
// active filter (if this was the one selected), and every backlog/board
// item tagged with the old name - otherwise those items would silently
// fall back to "No project" the moment the name changed.
function renameBoardProjectEverywhere(oldName, newName) {
    boardProjects = boardProjects.map(p => p === oldName ? newName : p);
    backlogItems.forEach(item => { if (item.project === oldName) item.project = newName; });
    if (activeBoardProject === oldName) {
        activeBoardProject = newName;
        localStorage.setItem('activeBoardProject', newName);
    }
    saveBoardProjects();
    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    queueCloudSync();
    renderBoardSection();
}

async function deleteBoardProject(name) {
    const ok = await showConfirmDialog(t('kanban.deleteProjectConfirm', { name }));
    if (!ok) return;
    boardProjects = boardProjects.filter(p => p !== name);
    backlogItems.forEach(item => { if (item.project === name) item.project = null; });
    if (activeBoardProject === name) {
        activeBoardProject = '';
        localStorage.setItem('activeBoardProject', '');
    }
    saveBoardProjects();
    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    queueCloudSync();
    renderBoardSection();
}

function renderBoardSection() {
    renderBoardProjectManagerLabel();
    if (document.getElementById('board-project-manager-panel')?.classList.contains('open')) {
        renderBoardProjectManagerDropdown();
    }

    BOARD_COLUMNS.forEach(col => {
        const listEl = document.getElementById(`board-col-${col.status}`);
        const countEl = document.getElementById(`board-count-${col.status}`);
        if (!listEl) return;

        const items = boardItemsByStatus(col.status);
        if (countEl) {
            countEl.textContent = col.status === 'doing' ? `${items.length}/${BOARD_DOING_WIP_LIMIT}` : items.length;
            countEl.classList.toggle('board-count-full', col.status === 'doing' && items.length >= BOARD_DOING_WIP_LIMIT);
        }

        listEl.innerHTML = '';
        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'board-empty-msg';
            empty.textContent = col.status === 'todo' ? t('kanban.emptyTodo') : t('kanban.emptyOther');
            listEl.appendChild(empty);
            return;
        }
        items.forEach(item => listEl.appendChild(buildBoardCardEl(item, col.status)));
    });
    if (typeof renderKbViews === 'function') renderKbViews(); // #139
}

function buildBoardCardEl(item, status) {
    const color = getCategoryColor(item.category);
    const statusOrder = ['todo', 'doing', 'done'];
    const statusIndex = statusOrder.indexOf(status);
    const card = document.createElement('div');
    card.className = `board-card ${status === 'done' ? 'board-card-done' : ''}`;
    if (armedMoveBoardCardId === item.id) card.classList.add('board-card-move-armed');
    card.draggable = true;
    card.dataset.backlogId = item.id;
    card.style.borderLeftColor = color;

    card.innerHTML = `
        <div class="board-card-top">
            <span class="board-card-category" style="color:${color};">${priorityPillHtml(item)}${item.type === 'projected' ? '🌫️ ' : ''}${escapeHtml(item.category)}</span>
            <div class="board-card-top-actions">
                <button type="button" class="board-card-edit" title="Edit">✎</button>
                <button type="button" class="board-card-del" title="Delete">✕</button>
            </div>
        </div>
        ${item.name ? `<div class="board-card-name">${escapeHtml(item.name)}</div>` : ''}
        <div class="board-card-move-row">
            <button type="button" class="board-card-move-btn" data-dir="-1" ${statusIndex <= 0 ? 'disabled' : ''} title="Move back">◀</button>
            <button type="button" class="board-card-move-btn" data-dir="1" ${statusIndex >= statusOrder.length - 1 ? 'disabled' : ''} title="Move forward">▶</button>
        </div>
    `;

    card.querySelector('.board-card-del').addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBacklogItem(item.id);
    });
    card.querySelector('.board-card-edit').addEventListener('click', (e) => {
        e.stopPropagation();
        openBacklogEditModal(item.id, e);
    });
    // Explicit tap targets to move a card one column over - dragging
    // never worked on touch to begin with (native drag-and-drop is a
    // mouse-only interaction on most mobile browsers), and the
    // double-tap-to-arm gesture beneath this wasn't discoverable enough
    // on its own. These work identically well with a mouse too, so
    // there's nothing device-specific about them - just a second, more
    // obvious way to do the same move.
    card.querySelectorAll('.board-card-move-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dir = parseInt(btn.dataset.dir, 10);
            const targetStatus = statusOrder[statusIndex + dir];
            if (targetStatus) moveBoardItem(item.id, targetStatus, null);
        });
    });

    // Desktop mouse: dblclick still opens the editor directly, same as
    // it always has. Touch: double-tap now arms the card for a two-tap
    // move instead (see toggleArmedMoveBoardCard) - editing on touch
    // goes through the explicit ✎ button above instead, the same
    // tradeoff already made for calendar blocks.
    card.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openBacklogEditModal(item.id, e);
    });
    addDoubleTapListener(card, () => toggleArmedMoveBoardCard(item.id));

    // Same dragstart shape the drawer already uses (source:'backlog',
    // backlogId) - this is exactly what makes dragging a card straight
    // onto the calendar work without any extra code: the day-column
    // drop handler already knows what to do with it.
    card.addEventListener('dragstart', (e) => {
        draggedBlockInfo = { source: 'backlog', backlogId: item.id, grabOffsetY: 0 };
        card.style.opacity = '0.4';
        e.stopPropagation();
    });
    card.addEventListener('dragend', () => {
        card.style.opacity = '1';
        document.querySelectorAll('.board-card-drop-target').forEach(el => el.classList.remove('board-card-drop-target'));
    });

    // Dropping directly on top of another card reorders precisely
    // (inserts before it) instead of just landing at the end of
    // whichever column it's dropped into.
    card.addEventListener('dragover', (e) => {
        if (!draggedBlockInfo || draggedBlockInfo.source !== 'backlog' || draggedBlockInfo.backlogId === item.id) return;
        e.preventDefault();
        e.stopPropagation();
        card.classList.add('board-card-drop-target');
    });
    card.addEventListener('dragleave', () => card.classList.remove('board-card-drop-target'));
    card.addEventListener('drop', (e) => {
        if (!draggedBlockInfo || draggedBlockInfo.source !== 'backlog' || draggedBlockInfo.backlogId === item.id) return;
        e.preventDefault();
        e.stopPropagation();
        card.classList.remove('board-card-drop-target');
        moveBoardItem(draggedBlockInfo.backlogId, status, item.id);
        draggedBlockInfo = null;
    });

    return card;
}


// --- NOTES ---
// Two-pane layout, not a popup: a vertical list of notes on the left
// (small title + preview, like the sidebar of a real notes app) and one
// big always-visible editing pane on the right that shows whichever note
// is selected. No modal to open/close, and no "Add"/"Save" button in the
// editor - you just type and it's kept (autosaved), and if you delete
// text it stays deleted. Colored the same way as the calendar/backlog
// when a category is set (getCategoryColor), so "math" is the same blue
// everywhere in the app; uncategorized notes fall back to --text (white
// in dark mode, black in light mode).
let notesData = [];
let currentNoteId = null;
let noteSaveDebounceTimer = null;

// Notebooks group notes (e.g. "Coding", "Journal") - purely a label stored
// on each note (note.notebook). The list of notebook names that have ever
// been created is kept separately so an empty notebook still shows up in
// the picker even before any note is filed into it.
let notesNotebooks = [];
// Named "sub-boards" within the same Kanban - e.g. "Project 1",
// "Project 2" - each one just filters the same three columns down to
// items tagged with that project (see boardItemsByStatus), rather than
// being separate boards with their own data. That's deliberate: an
// item tagged to a project is still exactly the same item everyone
// sees on the main "All" board too, never something that has to be
// duplicated or separately kept in sync between the two views.
let boardProjects = [];
let stepProjects = []; // #139 projects with steps (Kanban → Proyectos)
let studyMaps = (() => { try { return JSON.parse(localStorage.getItem('studyMaps') || '[]'); } catch (_) { return []; } })(); // #214 study maps
let habits = [];   // #164 habit definitions
let habitLog = {}; // #164 { 'YYYY-MM-DD': { habitId: timesDone } }
let activeBoardProject = localStorage.getItem('activeBoardProject') || '';
let activeNotebookFilter = '';
const NO_NOTEBOOK = '__none__'; // #111 the "No notebook" row: notes that aren't in any notebook
let notesSearchQuery = '';
// 'custom' keeps whatever order notes sit in notesData (drag to
// reorder them there); 'alpha' sorts the visible list by title without
// touching that underlying order, so switching back to "My order"
// always restores exactly how they were arranged.
let notesSortMode = localStorage.getItem('notesSortMode') || 'custom';
// Switches the notes list between showing individual notes and showing
// just a plain list of notebook names to browse by (see
// toggleNotesBrowseMode/renderNotebooksBrowseList below) - not
// persisted across sessions on purpose, always starts back on the
// normal notes view.
let notesBrowseMode = 'notes';
let draggedNoteId = null;

// Notes don't participate in the calendar/backlog undo stack (same as
// categoryGoals and customCategoryColors below) - they're edited through
// an explicit form with their own explicit Delete button, not something
// you can nudge or drag by accident the way calendar blocks can.
// --- UNSAVED-NOTES BACKUP (survives reloads) ---
// Cloud saves are manual, and every page load starts blank and loads the
// cloud copy (see "ALWAYS START BLANK"). So anything typed but not yet
// saved with Save used to vanish whenever the page reloaded - and phones
// reload pages on their own all the time (switching apps, low memory,
// the browser discarding a background tab). That was the "I was writing
// and it suddenly got deleted" bug.
//
// Now every local note save also keeps a small backup of just the notes
// changed since the last cloud load/save, under a key the startup wipe
// doesn't touch. On the next load, those notes are merged back over the
// cloud copy (only when they're newer), and the backup is cleared once a
// cloud save actually succeeds.
function notesBaselineKey() { return currentUser ? 'notesCloudBaselineAt_' + currentUser.id : null; }
function notesBackupKey() { return currentUser ? 'unsavedNotesBackup_' + currentUser.id : null; }

function setNotesCloudBaseline(ts) {
    const k = notesBaselineKey();
    if (!k) return;
    try { localStorage.setItem(k, String(ts)); } catch (_) {}
}

function getNotesCloudBaseline() {
    const k = notesBaselineKey();
    if (!k) return 0;
    return Number(localStorage.getItem(k) || 0);
}

function writeUnsavedNotesBackup() {
    const k = notesBackupKey();
    if (!k) return;
    const baseline = getNotesCloudBaseline();
    const changed = notesData.filter(n => (n.updatedAt || 0) > baseline);
    try {
        if (changed.length) {
            localStorage.setItem(k, JSON.stringify({ notes: changed, notebooks: notesNotebooks, at: Date.now() }));
        } else {
            localStorage.removeItem(k);
        }
    } catch (err) {
        console.error('Could not write unsaved-notes backup (non-fatal):', err);
    }
}

function clearUnsavedNotesBackup() {
    const k = notesBackupKey();
    if (k) localStorage.removeItem(k);
}

// Merges local notes over a cloud notes list, keeping whichever copy of
// each note is newer. Local notes that don't exist in the cloud at all
// (created but never saved) are added at the top.
function mergeNewerLocalNotes(cloudNotes, localNotes) {
    const merged = (cloudNotes || []).slice();
    let changedCount = 0;
    (localNotes || []).forEach(local => {
        const idx = merged.findIndex(n => n.id === local.id);
        if (idx === -1) {
            merged.unshift(local);
            changedCount++;
        } else if ((local.updatedAt || 0) > (merged[idx].updatedAt || 0)) {
            merged[idx] = local;
            changedCount++;
        }
    });
    return { notes: merged, changedCount };
}

function saveNotesData() {
    try {
        localStorage.setItem('notesData', JSON.stringify(notesData));
    } catch (err) {
        // Mobile browsers give localStorage a much smaller quota than
        // desktop, and voice notes/photos are stored as base64 right
        // inside this JSON - so a phone can silently run out of room in
        // a way desktop never hits. Without this catch, the exception
        // used to escape scheduleNoteSave's setTimeout and quietly kill
        // the save (and the "Saved" indicator, and the sidebar refresh)
        // with zero feedback - which is exactly what looked like
        // "recording doesn't work on the phone".
        console.error('Could not save notes locally (storage may be full):', err);
        setVoiceStatus('⚠️ Storage is full - this change may not be saved. Try deleting an old voice note or photo.');
        return;
    }
    writeUnsavedNotesBackup();
    queueCloudSync(false, { notes: true });
}

// --- NOTES UNDO ---
// A separate, lightweight undo stack just for notes (deleting a block, a
// whole note, or plain text you typed/deleted in a block), so there's a
// way to walk that back on a phone where there's no Ctrl+Z key to press -
// the ↺ button in the toolbar calls this. A snapshot is taken on block
// delete, note delete, and on focusing into a text block (see
// buildTextBlockEl) rather than on every keystroke. Kept small (a handful
// of steps) since a snapshot is the full notesData including any embedded
// photo/voice base64, which can get big fast.
let notesUndoStack = [];
let notesRedoStack = [];
const MAX_NOTES_UNDO_STEPS = 8;

function pushNotesUndoSnapshot() {
    notesUndoStack.push(JSON.stringify(notesData));
    if (notesUndoStack.length > MAX_NOTES_UNDO_STEPS) notesUndoStack.shift();
    // Standard undo/redo semantics: making a genuinely new change
    // invalidates whatever redo history existed (you can't "redo"
    // forward into a future that no longer exists once you've branched
    // off with a new edit).
    notesRedoStack = [];
    updateNotesUndoBtn();
}

function undoNoteAction() {
    if (notesUndoStack.length === 0) return;
    stopNoteRecordingIfActive();
    // Save where we are now onto redo before stepping back, so
    // redoNoteAction() can bring it back.
    notesRedoStack.push(JSON.stringify(notesData));
    if (notesRedoStack.length > MAX_NOTES_UNDO_STEPS) notesRedoStack.shift();

    const prevSnapshot = notesUndoStack.pop();
    notesData = JSON.parse(prevSnapshot);
    saveNotesData();
    applyUndoRedoResult();
}

function redoNoteAction() {
    if (notesRedoStack.length === 0) return;
    stopNoteRecordingIfActive();
    // Save where we are now back onto undo, so undo still works
    // normally after a redo.
    notesUndoStack.push(JSON.stringify(notesData));
    if (notesUndoStack.length > MAX_NOTES_UNDO_STEPS) notesUndoStack.shift();

    const nextSnapshot = notesRedoStack.pop();
    notesData = JSON.parse(nextSnapshot);
    saveNotesData();
    applyUndoRedoResult();
}

// Shared by undo and redo: re-selects/closes the open note based on
// whether it still exists in the restored snapshot, and refreshes the
// undo/redo button states.
function applyUndoRedoResult() {
    const stillOpenNote = notesData.find(n => n.id === currentNoteId);
    if (stillOpenNote) {
        selectNote(currentNoteId);
    } else {
        currentNoteId = null;
        const emptyState = document.getElementById('notes-empty-state');
        const editor = document.getElementById('notes-editor');
        if (editor) editor.style.display = 'none';
        if (emptyState) emptyState.style.display = 'flex';
        applyNotePageColor(null);
        setMobileNotesView('list');
    }
    renderNotesList();
    updateNotesUndoBtn();
}

// Kept as a thin alias: notes.js call sites (pushNotesUndoSnapshot,
// applyUndoRedoResult) call this by name after every notes undo-related
// change. The dedicated #notes-undo-btn/#notes-redo-btn pair that used
// to live in the notes toolbar is gone now - the floating global group
// (#mobile-global-undo) is the one and only undo/redo control
// everywhere, including Notes - so this just refreshes that instead.
function updateNotesUndoBtn() {
    updateGlobalUndoBtn();
}

// Returns the left-border/category-chip color for a note: the shared
// category color if one's set, otherwise the theme's text color so
// uncategorized notes read as white (dark mode) or black (light mode).
function getNoteColor(category) {
    const trimmed = (category || '').trim();
    if (!trimmed) return 'var(--text)';
    return getCategoryColor(trimmed);
}

// --- NOTE PAGE COLOR ---
// A separate, optional per-note "page color" (note.color) - lets a note's
// full editing page (and its mini preview row in the sidebar) be recolored,
// independent of the category-color system above. Includes white, since
// the category palette doesn't have it and a plain white page is a very
// normal thing to want for a notes app.
const notePageColorPalette = ['#ffffff', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#1e293b'];

// Picks readable text (near-black or near-white) for a given page color,
// so white/light pages get dark text and dark pages get light text.
function getReadableTextColor(hex) {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6 ? '#1a1a1a' : '#f5f5f5';
}

// Applies (or clears) a note's custom page color to the big editor pane -
// sets both the background and a matching readable text color, or removes
// both so the pane falls back to the normal theme colors.
function applyNotePageColor(note) {
    const pane = document.getElementById('notes-editor-pane') || document.querySelector('.notes-editor-pane');
    if (!pane) return;
    if (note && note.color) {
        if (note.colorStrength === 'full') {
            // Strong: the full color, with text that stays readable on it
            pane.style.setProperty('--note-bg', note.color);
            pane.style.setProperty('--note-text', getReadableTextColor(note.color));
        } else {
            // Soft (default): a pale tint of the color, normal text
            pane.style.setProperty('--note-bg', `color-mix(in srgb, ${note.color} 22%, var(--card-bg))`);
            pane.style.removeProperty('--note-text');
        }
    } else {
        pane.style.removeProperty('--note-bg');
        pane.style.removeProperty('--note-text');
    }
}

function renderNoteColorSwatches() {
    const wrap = document.getElementById('notes-color-swatches');
    if (!wrap) return;
    const note = notesData.find(n => n.id === currentNoteId);
    wrap.innerHTML = '';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'notes-color-swatch notes-color-reset';
    resetBtn.title = 'Use theme color';
    if (note && !note.color) resetBtn.classList.add('active');
    resetBtn.addEventListener('click', () => setNoteColor(null));
    wrap.appendChild(resetBtn);

    notePageColorPalette.forEach(hex => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'notes-color-swatch';
        btn.style.background = hex;
        btn.title = hex;
        if (note && note.color === hex) btn.classList.add('active');
        btn.addEventListener('click', () => setNoteColor(hex));
        wrap.appendChild(btn);
    });

    // The trigger button shows the note's actual chosen color as a
    // solid dot, or falls back to the CSS rainbow default (see
    // .notes-color-trigger-dot) when it's using the theme color.
    const dot = document.getElementById('notes-color-trigger-dot');
    if (dot) dot.style.background = (note && note.color) ? note.color : '';

    // Soft / Strong choice for this note's color
    const strength = document.createElement('div');
    strength.className = 'notes-color-strength';
    const full = note && note.colorStrength === 'full';
    strength.innerHTML = `
        <button type="button" class="notes-color-strength-btn${!full ? ' active' : ''}" data-v="soft">Soft</button>
        <button type="button" class="notes-color-strength-btn${full ? ' active' : ''}" data-v="full">Strong</button>`;
    strength.querySelectorAll('button').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); setNoteColorStrength(b.dataset.v); }));
    wrap.appendChild(strength);
}

function setNoteColorStrength(value) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    note.colorStrength = value === 'full' ? 'full' : 'soft';
    note.updatedAt = Date.now();
    saveNotesData();
    applyNotePageColor(note);
    renderNoteColorSwatches();
}

function toggleNoteColorPicker() {
    const panel = document.getElementById('notes-color-picker-panel');
    const trigger = document.getElementById('notes-color-trigger');
    if (!panel) return;
    const opening = !panel.classList.contains('open');
    panel.classList.toggle('open', opening);
    if (trigger) trigger.classList.toggle('open', opening);
}

function closeNoteColorPicker() {
    document.getElementById('notes-color-picker-panel')?.classList.remove('open');
    document.getElementById('notes-color-trigger')?.classList.remove('open');
}

function setNoteColor(hex) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    note.color = hex || null;
    note.updatedAt = Date.now();
    saveNotesData();
    applyNotePageColor(note);
    renderNoteColorSwatches();
    renderNotesList();
    closeNoteColorPicker();
}

document.addEventListener('click', (e) => {
    const wrap = document.getElementById('notes-color-picker-wrap');
    const panel = document.getElementById('notes-color-picker-panel');
    if (!wrap || !panel || !panel.classList.contains('open')) return;
    if (!wrap.contains(e.target)) closeNoteColorPicker();
});

// --- "MORE OPTIONS" MENU (Delete / Download / Copy / Duplicate) ---
function toggleNoteActionsMenu() {
    const panel = document.getElementById('note-actions-menu-panel');
    const trigger = document.getElementById('note-actions-menu-btn');
    if (!panel) return;
    const opening = !panel.classList.contains('open');
    panel.classList.toggle('open', opening);
    if (trigger) trigger.classList.toggle('open', opening);
}

function closeNoteActionsMenu() {
    document.getElementById('note-actions-menu-panel')?.classList.remove('open');
    document.getElementById('note-actions-menu-btn')?.classList.remove('open');
}

document.addEventListener('click', (e) => {
    const wrap = document.getElementById('note-actions-menu-wrap');
    const panel = document.getElementById('note-actions-menu-panel');
    if (!wrap || !panel || !panel.classList.contains('open')) return;
    if (!wrap.contains(e.target)) closeNoteActionsMenu();
});

// Copies the note's plain-text rendering (same one exportCurrentNote
// downloads as a .txt) straight to the clipboard instead - a quick way
// to paste a note's contents somewhere else without a file changing
// hands.
async function copyCurrentNoteText() {
    const note = notesData.find(n => n.id === currentNoteId);
    closeNoteActionsMenu();
    if (!note) return;
    try {
        await navigator.clipboard.writeText(buildNotePlainText(note));
        setVoiceStatus('Note copied.');
        setTimeout(() => setVoiceStatus(''), 1500);
    } catch (err) {
        setVoiceStatus("Couldn't copy that note.");
        setTimeout(() => setVoiceStatus(''), 2000);
    }
}

// Creates an identical copy of the current note (fresh id, fresh block
// ids so editing one never touches the other) right above it in the
// list, and opens the copy.
function duplicateCurrentNote() {
    const note = notesData.find(n => n.id === currentNoteId);
    closeNoteActionsMenu();
    if (!note) return;

    const copy = JSON.parse(JSON.stringify(note));
    copy.id = 'note_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    copy.title = note.title ? `${note.title} (copy)` : '';
    copy.createdAt = Date.now();
    copy.updatedAt = Date.now();
    if (Array.isArray(copy.blocks)) {
        copy.blocks.forEach(b => { b.id = genBlockId(); });
    }

    notesData.unshift(copy);
    saveNotesData();
    selectNote(copy.id);
}

// --- VOICE NOTES (inline blocks) ---
// A note's content is an ordered array of blocks - some plain text,
// some voice recordings - so you can record anywhere in the note and
// keep typing before/after it: text, then a voice note, then more
// text, in any order, each one movable and deletable on its own.
// Recording captures raw audio via the Web Audio API and encodes it to
// a plain WAV file (see encodeWAV below) - the clip either uploads to
// cloud storage, or falls back to a base64 data URL right inside the
// block for a guest with no account to upload to.
let lastFocusedBlockId = null;
var lastCaretInfo = null;      // { blockId, pos } - where the cursor was in a text block
var recordingCaretInfo = null; // the cursor position when the current recording started

// Mobile-only: which "screen" the Notes tab is showing - the full list,
// or the full open note - never both at once (see the CSS rules under
// #notes-section.mobile-view-list / .mobile-view-detail). Harmless on
// desktop/tablet: those CSS rules only exist inside the phone-width
// media query, so toggling this class has no visual effect there.
let mobileNotesView = 'list';

function setMobileNotesView(view) {
    mobileNotesView = view;
    const section = document.getElementById('notes-section');
    if (!section) return;
    section.classList.toggle('mobile-view-list', view === 'list');
    section.classList.toggle('mobile-view-detail', view === 'detail');
    if (view === 'detail') requestAnimationFrame(autoGrowNoteTitle);
}

// Wired to the "←" back button that only shows on phone widths.
function showMobileNotesList() {
    flushNoteSave(); // don't lose a freshly-typed title/notebook name or in-progress edit when backing out on phone
    stopNoteRecordingIfActive();
    setMobileNotesView('list');
    renderNotesList(); // refresh the "Last opened" mark
    requestAnimationFrame(() => {
        document.querySelector('#notes-list .note-list-item.last-opened')?.scrollIntoView({ block: 'center' });
    });
}

// --- MOBILE NOTES TOOLBAR: pinned above the on-screen keyboard ---
// On phones, the color/photo/record toolbar is fixed-positioned (see
// the max-width:768px CSS). By default that just means it floats
// right above the bottom tab bar - but the real goal is for it to act
// like a native app's keyboard accessory view: stay glued to the top
// edge of the keyboard itself while you're typing. Mobile browsers
// don't move the layout viewport when the keyboard opens, they shrink
// the *visual* viewport, so window.visualViewport is what actually
// reports the keyboard's height - a plain 'resize' on window won't
// fire the same way here.
function positionNotesToolbar() {
    const toolbar = document.getElementById('notes-toolbar');
    if (!toolbar) return;

    // This whole scheme is phone-only; on wider screens the toolbar is
    // a normal in-flow row and should never get an inline `bottom`.
    if (window.innerWidth > 768 || !window.visualViewport) {
        toolbar.style.bottom = '';
        document.body.classList.remove('keyboard-open');
        return;
    }

    const vv = window.visualViewport;
    const keyboardHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    const keyboardOpen = keyboardHeight > 60; // small fudge factor - ignores toolbar chrome/rounding, not a real keyboard

    document.body.classList.toggle('keyboard-open', keyboardOpen);
    toolbar.style.bottom = keyboardOpen ? keyboardHeight + 'px' : '';
}

if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', positionNotesToolbar);
    window.visualViewport.addEventListener('scroll', positionNotesToolbar);
}
// Belt-and-suspenders: focus/blur on anything inside the note also
// repositions the toolbar. Some mobile browsers fire the keyboard's
// visualViewport resize a beat after focus, so this alone can be a
// touch early - but the resize listener above catches the real,
// final height right after.
document.addEventListener('focusin', (e) => {
    if (e.target.closest && e.target.closest('#notes-editor')) {
        setTimeout(positionNotesToolbar, 50);
    }
});
document.addEventListener('focusout', (e) => {
    if (e.target.closest && e.target.closest('#notes-editor')) {
        setTimeout(positionNotesToolbar, 50);
    }
});


// Recording is done via the raw Web Audio API (capturing PCM samples
// directly) and encoded to a plain WAV file ourselves, instead of
// leaning on MediaRecorder's own choice of container format. That
// choice is the actual reason recordings didn't reliably play back
// across devices: MediaRecorder only ever produces WebM/Opus in
// Chrome/Firefox/Android, and only ever MP4/AAC in Safari/iOS - and
// neither platform can PLAY the other's format at all, no matter what
// this code does, since that's a decoder limitation of the browser
// itself. WAV has no such split: every browser on every platform can
// play a WAV file natively, so a note recorded on a phone plays on a
// desktop and vice versa, every time. The one real trade-off is file
// size - WAV is uncompressed, so a voice note here is roughly 5-8x
// larger than the old compressed formats. For typical voice-note
// lengths (seconds to a couple minutes) that's still small in
// absolute terms, and it's a trade worth making for actually reliable
// playback everywhere.
let noteRecordingAudioContext = null;
let noteRecordingSourceNode = null;
let noteRecordingProcessorNode = null;
let noteRecordingMuteNode = null;
let noteRecordingPCMChunks = []; // array of Float32Array, one per audio buffer callback
let noteRecordingSampleRate = 48000;
let noteRecordingIsActive = false;
// Kept alive and REUSED across multiple recordings in the same session
// instead of being requested fresh every time - see startNoteRecording
// and releaseNoteRecordingStreamForGood below for why: re-calling
// getUserMedia() for every single recording is what was causing the
// permission prompt to reappear over and over on some phones, even
// though the site already had permission. Only released when you
// actually leave Notes (or the page unloads) via
// releaseNoteRecordingStreamForGood.
let noteRecordingStream = null;
let noteRecordingStartTime = null;
let noteRecordingTimerInterval = null;
// True only for the brief window between tapping the record button and
// getUserMedia() actually resolving - guards against a second tap in
// that window starting a second, orphaned stream (which was producing
// occasional corrupt/silent recordings on phones, since the SECOND
// stream's capture graph would overwrite the shared state while the FIRST
// one's mic was still open and unused).
let noteRecordingIsStarting = false;
// Snapshot of the recording's duration, taken the instant stop() is
// requested - see stopNoteRecordingIfActive for why this can't just be
// recalculated from noteRecordingStartTime later on.
let pendingRecordingDurationSec = 0;

// The actual cause of recordings quietly capping out after ~12-17
// seconds: most phones auto-lock the screen after a short idle timeout,
// and holding the phone up to talk doesn't count as "activity" that
// resets it - so on many devices the screen (and the tab with it) goes
// hidden mid-recording. When that happens, the visibilitychange handler
// below used to just kill the mic stream to save battery, silently
// leaving the recording "running" with no audio coming in - so the
// clip you got back was truncated to whatever was captured before the
// screen turned off, with no indication why. Holding a Screen Wake
// Lock for the duration of the recording keeps the screen (and the
// page) alive, so a recording actually runs for as long as you're
// talking - minutes, not seconds.
// The Wake Lock above only tries to stop the screen from locking in the
// first place - it does nothing once the screen locks anyway (a manual
// power-button press, Low Power Mode disabling Wake Lock outright,
// browsers that don't support it at all). What actually keeps a phone's
// browser tab running once the screen IS off or another app is briefly
// in front is having a real, actively-*playing* <audio> element - iOS
// and Android both give genuinely-playing media an exemption from the
// background throttling/suspension that would otherwise pause a page's
// JS (and with it, this recording) within seconds. A bare Web Audio API
// graph like the recorder's own doesn't get that same exemption, which
// is the likely reason recordings were still cutting off even with the
// wake lock in place. This plays a silent, looped, near-instant WAV for
// the duration of the recording purely as that "still active" signal.
let noteRecordingKeepAliveAudio = null;
function startNoteRecordingKeepAliveAudio() {
    try {
        if (!noteRecordingKeepAliveAudio) {
            noteRecordingKeepAliveAudio = new Audio('data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
            noteRecordingKeepAliveAudio.loop = true;
            noteRecordingKeepAliveAudio.setAttribute('playsinline', '');
            noteRecordingKeepAliveAudio.volume = 0.01;
        }
        noteRecordingKeepAliveAudio.play().catch(() => {});
        if ('mediaSession' in navigator) {
            try { navigator.mediaSession.playbackState = 'playing'; } catch (e) {}
        }
    } catch (e) {}
}
function stopNoteRecordingKeepAliveAudio() {
    if (noteRecordingKeepAliveAudio) {
        try { noteRecordingKeepAliveAudio.pause(); } catch (e) {}
    }
    if ('mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'none'; } catch (e) {}
    }
}

// #86 Keeping the screen on while recording. On many iPhones (especially
// when Nabu is installed on the home screen) the normal "keep screen on"
// request isn't available, so the phone locked after ~1 minute and the
// microphone was muted from then on: the voice note kept its full length
// but the rest was silent. A tiny invisible looping video is the
// well-known way to keep phones from locking; it's used alongside the
// normal request and only while recording.
const NOSLEEP_VIDEO = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAXAbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAll0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHRbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABfG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAATxzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAK/+EAFmdCwArZHsBEAAADAAQAAAMACDxImSABAAVoy4PEyAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAApQAAAKUAAAABhzdHRzAAAAAAAAAAEAAAACAABAAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAABAAAAAQAAABxzdHN6AAAAAAAAAAAAAAACAAACiQAAAAsAAAAYc3RjbwAAAAAAAAACAAAGBQAACK4AAAKRdHJhawAAAFx0a2hkAAAAAwAAAAAAAAAAAAAAAgAAAAAAAAfQAAAAAAAAAAAAAAABAQAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAJGVkdHMAAAAcZWxzdAAAAAAAAAABAAAH0AAABAAAAQAAAAACCW1kaWEAAAAgbWRoZAAAAAAAAAAAAAAAAAAAH0AAAEKAVcQAAAAAAC1oZGxyAAAAAAAAAABzb3VuAAAAAAAAAAAAAAAAU291bmRIYW5kbGVyAAAAAbRtaW5mAAAAEHNtaGQAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAXhzdGJsAAAAfnN0c2QAAAAAAAAAAQAAAG5tcDRhAAAAAAAAAAEAAAAAAAAAAAABABAAAAAAH0AAAAAAADZlc2RzAAAAAAOAgIAlAAIABICAgBdAFQAAAAAAH0AAAAE/BYCAgAUViFblAAaAgIABAgAAABRidHJ0AAAAAAAAH0AAAAE/AAAAIHN0dHMAAAAAAAAAAgAAABAAAAQAAAAAAQAAAoAAAAAoc3RzYwAAAAAAAAACAAAAAQAAAAEAAAABAAAAAgAAAAgAAAABAAAAWHN0c3oAAAAAAAAAAAAAABEAAAAVAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAABxzdGNvAAAAAAAAAAMAAAXwAAAIjgAACLkAAAAac2dwZAEAAAByb2xsAAAAAgAAAAH//wAAABxzYmdwAAAAAHJvbGwAAAABAAAAEQAAAAEAAABidWR0YQAAAFptZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAAC1pbHN0AAAAJal0b28AAAAdZGF0YQAAAAEAAAAATGF2ZjYwLjE2LjEwMAAAAAhmcmVlAAAC8W1kYXTeAgBMYXZjNjAuMzEuMTAyAAIwQA4AAAJyBgX//27cRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY0IHIzMTA4IDMxZTE5ZjkgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDIzIC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MyBkZWJsb2NrPTE6LTM6LTMgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTIuMDA6MC43MCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTQgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTEgc2NlbmVjdXQ9NDAgaW50cmFfcmVmcmVzaD0wIHJjX2xvb2thaGVhZD00MCByYz1jcmYgbWJ0cmVlPTEgY3JmPTIzLjAgcWNvbXA9MC42MCBxcG1pbj0wIHFwbWF4PTY5IHFwc3RlcD00IGlwX3JhdGlvPTEuNDAgYXE9MToxLjIwAIAAAAAPZYiEBfOf//8PRQABV5+AARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcAAAAHQZo4C+c6gAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAH';
let noteRecordingNoSleepVideo = null;
function startNoteRecordingNoSleep() {
    try {
        if (!noteRecordingNoSleepVideo) {
            const v = document.createElement('video');
            v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('muted', '');
            v.muted = true; v.loop = true; v.src = NOSLEEP_VIDEO;
            v.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:-1;';
            // restart a little before the end so the loop never "finishes"
            v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime > v.duration - 0.6) v.currentTime = 0; });
            document.body.appendChild(v);
            noteRecordingNoSleepVideo = v;
        }
        noteRecordingNoSleepVideo.play().catch(() => {});
    } catch (e) {}
}
function stopNoteRecordingNoSleep() {
    if (noteRecordingNoSleepVideo) { try { noteRecordingNoSleepVideo.pause(); } catch (e) {} }
}
// Coming back to the app during a recording: ask to keep the screen on again
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && noteRecordingIsActive) {
        if (!noteRecordingWakeLock) acquireNoteRecordingWakeLock();
        startNoteRecordingNoSleep();
    }
});
// If the phone mutes the microphone in the middle of a recording, remember
// when, so we can say so instead of saving a note that just goes quiet.
let noteRecordingMicMutedAt = null;
let noteRecordingMicMutedTotal = 0;
function watchNoteRecordingMic(stream) {
    noteRecordingMicMutedAt = null; noteRecordingMicMutedTotal = 0;
    stream.getAudioTracks().forEach(tr => {
        tr.onmute = () => { if (noteRecordingIsActive && noteRecordingMicMutedAt === null) { noteRecordingMicMutedAt = Date.now(); setVoiceStatus('⚠️ The phone paused the microphone – keep the screen on and Nabu open while recording.'); } };
        tr.onunmute = () => { if (noteRecordingMicMutedAt !== null) { noteRecordingMicMutedTotal += Date.now() - noteRecordingMicMutedAt; noteRecordingMicMutedAt = null; } };
    });
}

let noteRecordingWakeLock = null;
async function acquireNoteRecordingWakeLock() {
    if (!('wakeLock' in navigator)) return; // not supported (older Safari/WebViews) - recording still works, it just won't stop the OS from timing out the screen on its own
    try {
        noteRecordingWakeLock = await navigator.wakeLock.request('screen');
        // Some browsers release the lock on their own (e.g. the OS pulled
        // it back for power reasons) without the page ever going hidden -
        // reflect that so a stale reference doesn't linger.
        noteRecordingWakeLock.addEventListener('release', () => {
            noteRecordingWakeLock = null;
        });
    } catch (err) {
        // Can fail for reasons outside our control (battery saver,
        // permissions policy) - recording continues regardless, this is
        // just the "keep the screen on" nicety on top of it.
        noteRecordingWakeLock = null;
    }
}
function releaseNoteRecordingWakeLock() {
    if (noteRecordingWakeLock) {
        try { noteRecordingWakeLock.release(); } catch (e) {}
        noteRecordingWakeLock = null;
    }
}

function genBlockId() {
    return 'blk_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
}

// Migrates whatever shape an older note was saved in - a single `body`
// string, a separate `voiceNotes` array, or both - into one ordered
// `blocks` array (text content first, then any old clips tacked on the
// end), and guarantees there's always at least one block to type into.
let draggedNoteBlockId = null;

// Drag-to-reorder for any note block (text, photo, voice note, divider) -
// grab the ⋮⋮ handle and drag it above or below another block to move
// it exactly where you want, instead of only being able to nudge one
// step at a time with the ↑/↓ buttons.
function setupBlockDragHandlers(wrap, handle, block) {
    handle.draggable = true;
    handle.addEventListener('dragstart', (e) => {
        draggedNoteBlockId = block.id;
        wrap.style.opacity = '0.4';
        e.stopPropagation();
    });
    handle.addEventListener('dragend', () => {
        wrap.style.opacity = '1';
        document.querySelectorAll('.note-block-drop-target').forEach(el => el.classList.remove('note-block-drop-target'));
        draggedNoteBlockId = null;
    });
    wrap.addEventListener('dragover', (e) => {
        if (!draggedNoteBlockId || draggedNoteBlockId === block.id) return;
        e.preventDefault();
        e.stopPropagation();
        wrap.classList.add('note-block-drop-target');
    });
    wrap.addEventListener('dragleave', () => wrap.classList.remove('note-block-drop-target'));
    wrap.addEventListener('drop', (e) => {
        if (!draggedNoteBlockId || draggedNoteBlockId === block.id) return;
        e.preventDefault();
        e.stopPropagation();
        wrap.classList.remove('note-block-drop-target');
        reorderNoteBlock(draggedNoteBlockId, block.id);
        draggedNoteBlockId = null;
    });
}

function reorderNoteBlock(draggedId, targetId) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const fromIdx = note.blocks.findIndex(b => b.id === draggedId);
    if (fromIdx === -1) return;
    const [moved] = note.blocks.splice(fromIdx, 1);
    const toIdx = note.blocks.findIndex(b => b.id === targetId);
    note.blocks.splice(toIdx === -1 ? note.blocks.length : toIdx, 0, moved);
    scheduleNoteSave(note);
    renderNoteBlocks(note);
}

function ensureNoteBlocks(note) {
    // One-time migration: the notes "category" field used to point at
    // the calendar's own activity categories (shared datalist, shared
    // color-coding) - which never made sense for a note, so it's now a
    // notebook picker instead (note.notebook). Existing notes that
    // already had a category set get it carried over into notebook
    // (only if they don't already have one) instead of silently losing
    // that organization, and the value is registered as a real notebook
    // so it shows up in the sidebar filter too.
    if (note.category && !note.notebook) {
        note.notebook = note.category;
        if (!notesNotebooks.includes(note.notebook)) {
            notesNotebooks.push(note.notebook);
        }
    }

    if (!note.blocks || !Array.isArray(note.blocks) || note.blocks.length === 0) {
        const blocks = [];
        if (note.body) blocks.push({ id: genBlockId(), type: 'text', content: note.body });
        if (note.voiceNotes && note.voiceNotes.length) {
            note.voiceNotes.forEach(clip => {
                blocks.push({ id: genBlockId(), type: 'audio', audioData: clip.dataUrl, duration: clip.duration, label: 'Voice note', createdAt: clip.createdAt });
            });
        }
        if (blocks.length === 0) blocks.push({ id: genBlockId(), type: 'text', content: '' });
        note.blocks = blocks;
    }
    return note.blocks;
}

// Plain-text preview for the sidebar list: joins the text blocks and
// ignores audio blocks (their count shows separately as a badge).
function getNotePreviewText(note) {
    ensureNoteBlocks(note);
    return note.blocks.filter(b => b.type === 'text').map(b => b.content || '').join(' ').trim();
}

function getNoteVoiceCount(note) {
    ensureNoteBlocks(note);
    return note.blocks.filter(b => b.type === 'audio').length;
}

function getNoteImageCount(note) {
    ensureNoteBlocks(note);
    return note.blocks.filter(b => b.type === 'image').length;
}

function formatAudioDuration(seconds) {
    if (!seconds || !isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function setVoiceStatus(text) {
    const status = document.getElementById('notes-voice-status');
    if (status) status.innerText = text || '';
}

function updateVoiceRecordButtonUI(isRecording) {
    const btn = document.getElementById('notes-voice-record-btn');
    if (!btn) return;
    btn.classList.toggle('recording', isRecording);
    btn.innerHTML = isRecording ? '⏹' : '●';
    btn.title = isRecording ? 'Stop recording' : 'Record a voice note here';
}

function toggleNoteRecording() {
    if (noteRecordingIsActive) {
        stopNoteRecordingIfActive();
    } else {
        startNoteRecording();
    }
}

// If the cursor was in the middle of a text block, put the new voice note
// or photo exactly there: the text is split at the cursor and the item
// goes in between. Returns false when the cursor was at the end (or not in
// text), so the normal "after this block" placement is used.
function placeMediaAtCaret(note, mediaBlock, caret) {
    if (!caret || !note || !note.blocks) return false;
    const idx = note.blocks.findIndex(b => b.id === caret.blockId);
    const tb = idx === -1 ? null : note.blocks[idx];
    if (!tb || tb.type !== 'text') return false;
    const text = tb.content || '';
    const pos = Math.max(0, Math.min(caret.pos || 0, text.length));
    if (pos >= text.length) return false; // at the end: normal placement after the block
    let focusBlock, focusPos = 0;
    if (pos === 0) {
        note.blocks.splice(idx, 0, mediaBlock); // at the very start: right before the text
        focusBlock = tb;
    } else {
        const parts = richSplitBlock(tb, pos); // #84 keeps formatting on both sides
        richSetBlock(tb, parts.before);
        focusBlock = { id: genBlockId(), type: 'text', content: '' };
        richSetBlock(focusBlock, parts.after);
        note.blocks.splice(idx + 1, 0, mediaBlock, focusBlock);
    }
    lastFocusedBlockId = focusBlock.id;
    lastCaretInfo = { blockId: focusBlock.id, pos: focusPos };
    renderNoteBlocks(note);
    scheduleNoteSave(note);
    if (typeof renderNotesList === 'function') renderNotesList();
    const ta = document.querySelector(`.note-text-block[data-block-id="${focusBlock.id}"]`);
    if (ta) { ta.focus({ preventScroll: true }); try { ta.setSelectionRange(focusPos, focusPos); } catch (_) {} }
    return true;
}

async function startNoteRecording() {
    recordingCaretInfo = lastCaretInfo ? { ...lastCaretInfo } : null; // insert where the cursor is now
    // A new recording: cancel the "turn the mic off in a minute" timer left
    // over from the previous voice note, or it would cut this one short.
    if (noteRecordingIdleReleaseTimer) {
        clearTimeout(noteRecordingIdleReleaseTimer);
        noteRecordingIdleReleaseTimer = null;
    }
    if (!currentNoteId) return;
    if (noteRecordingIsStarting) return; // already mid-request from a previous tap - don't spawn a second stream
    startNoteRecordingNoSleep(); // #86 started right in the tap, which phones require
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !AudioContextClass) {
        setVoiceStatus("This browser can't record audio here - try a different browser, or make sure the page is loaded over https.");
        return;
    }
    // getUserMedia is only available in a secure context (https, or
    // localhost). On a phone opening the page over plain http, the
    // check above silently fails in a way that looks identical to "no
    // mic support" - calling it out specifically saves a lot of
    // confused debugging.
    if (window.isSecureContext === false) {
        setVoiceStatus("Voice recording needs a secure (https) connection - open this page over https to record.");
        return;
    }

    // The actual cause of a recording coming back completely silent on
    // phones (separate from the auto-stop issue below): this used to
    // create the AudioContext AFTER `await getUserMedia(...)` resolved.
    // getUserMedia's permission prompt is itself asynchronous, and once
    // any `await` has gone by, iOS Safari no longer considers what comes
    // next "tied to" the tap that started it - so `resume()` on a context
    // created afterwards can be silently ignored and the context stays
    // suspended. Nothing then actually flows through the capture graph:
    // the on-screen timer (a plain setInterval, unrelated to the audio
    // graph) keeps counting up as if everything's fine, and a WAV file
    // still gets produced and saved, but every sample in it is zero.
    // Creating the context - and starting its resume() - right here,
    // before anything is awaited, keeps it inside the same tap.
    const audioContext = new AudioContextClass();
    try {
        await audioContext.resume();
    } catch (err) {
        // Not fatal by itself - some browsers reject resume() before any
        // mic access has been granted yet. It gets resumed again below
        // once the stream is in hand.
    }

    // Reuse an already-open mic stream from an earlier recording this
    // session, if its tracks are all still live - this is the actual
    // fix for the permission prompt reappearing on every single
    // recording: each fresh getUserMedia() call is a brand new
    // permission request as far as several mobile browsers are
    // concerned, even when the site already has permission. Only ask
    // again when there's genuinely no usable stream left (first
    // recording ever, or the mic was revoked/disconnected since).
    let stream = (noteRecordingStream && noteRecordingStream.getAudioTracks().every(tr => tr.readyState === 'live' && !tr.muted))
        ? noteRecordingStream
        : null;

    if (!stream) {
        noteRecordingIsStarting = true;
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    channelCount: 1,
                    sampleRate: { ideal: 48000 },
                    // Voice processing OFF: echo cancellation, noise
                    // suppression and auto-gain are built for phone
                    // calls and can progressively turn the mic DOWN
                    // during a long, continuous recording - the longer
                    // you talk, the quieter it gets. A voice note wants
                    // the raw mic; loudness is evened out when saving.
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false
                }
            });
        } catch (err) {
            // A number of phones (older Android WebViews especially) throw
            // an OverconstrainedError on the detailed request above even
            // though the mic itself is perfectly usable - so retry once
            // with the plainest possible request before giving up.
            try {
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            } catch (err2) {
                noteRecordingIsStarting = false;
                setVoiceStatus("Couldn't access the microphone - check that this site has mic permission.");
                try { audioContext.close(); } catch (e) {}
                return;
            }
        }
        noteRecordingIsStarting = false;
        noteRecordingStream = stream;
    }

    try {
        noteRecordingAudioContext = audioContext;
        if (noteRecordingAudioContext.state === 'suspended') {
            await noteRecordingAudioContext.resume();
        }
        // Belt-and-braces: if the OS/browser suspends or "interrupts" the
        // context mid-recording (iOS in particular can do this - e.g. a
        // Siri chime, a call notification, or its own power-saving checks -
        // without firing any error), try to bring it straight back instead
        // of quietly losing the rest of the recording with no explanation.
        noteRecordingAudioContext.onstatechange = () => {
            if (noteRecordingIsActive && noteRecordingAudioContext && noteRecordingAudioContext.state !== 'running') {
                noteRecordingAudioContext.resume().catch(() => {});
            }
        };
        noteRecordingSampleRate = noteRecordingAudioContext.sampleRate;
        noteRecordingPCMChunks = [];

        noteRecordingSourceNode = noteRecordingAudioContext.createMediaStreamSource(stream);

        // AudioWorkletNode runs the actual sample-copying on a dedicated
        // audio rendering thread; the older ScriptProcessorNode this
        // replaced runs on the main JS thread instead, and on mobile
        // Safari in particular that's known to silently stop delivering
        // audio callbacks after some seconds under normal conditions
        // (background tab throttling, the main thread getting busy with
        // anything else, even just scrolling) - which is exactly what a
        // recording quietly capping out around 10-12 seconds looks like.
        // AudioWorklet doesn't share that failure mode, which is also
        // why it's what replaced ScriptProcessorNode in the spec.
        if (noteRecordingAudioContext.audioWorklet) {
            const workletCode = `
                class PCMRecorderProcessor extends AudioWorkletProcessor {
                    process(inputs) {
                        const channel = inputs[0] && inputs[0][0];
                        if (channel && channel.length) {
                            // Copy the samples out before posting - the
                            // underlying buffer gets reused by the audio
                            // thread on the very next call.
                            this.port.postMessage(channel.slice(0));
                        }
                        return true; // keep the processor alive for the rest of the recording
                    }
                }
                registerProcessor('pcm-recorder-processor', PCMRecorderProcessor);
            `;
            const workletBlobUrl = URL.createObjectURL(new Blob([workletCode], { type: 'application/javascript' }));
            try {
                await noteRecordingAudioContext.audioWorklet.addModule(workletBlobUrl);
                noteRecordingProcessorNode = new AudioWorkletNode(noteRecordingAudioContext, 'pcm-recorder-processor');
                noteRecordingProcessorNode.port.onmessage = (e) => {
                    noteRecordingPCMChunks.push(new Float32Array(e.data));
                };
            } finally {
                URL.revokeObjectURL(workletBlobUrl);
            }
        } else {
            // Fallback for the rare browser without AudioWorklet support
            // at all - same known reliability caveat as before, but
            // still better than not recording anywhere at all.
            noteRecordingProcessorNode = noteRecordingAudioContext.createScriptProcessor(4096, 1, 1);
            noteRecordingProcessorNode.onaudioprocess = (e) => {
                noteRecordingPCMChunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
            };
        }

        // The node only actually processes audio once it's connected all
        // the way to a destination - routed through a silent (gain 0)
        // node instead of straight to the speakers, so recording doesn't
        // also play your own voice back out loud in real time while you
        // talk.
        noteRecordingMuteNode = noteRecordingAudioContext.createGain();
        // Not a literal 0: iOS Safari has power-saving logic that can
        // detect a completely silent (exactly-zero) output and treat the
        // whole context as "inaudible", auto-suspending it after a short
        // while to save battery - which stops every node in the graph,
        // including the recorder capturing the mic input, with no warning.
        // That matches recordings that quietly cut off after ~15 seconds
        // and, if anything was salvaged, come back silent. A gain this
        // small is completely inaudible to a person but keeps the output
        // technically non-zero, so that heuristic doesn't kick in.
        noteRecordingMuteNode.gain.value = 0.00001;
        noteRecordingSourceNode.connect(noteRecordingProcessorNode);
        noteRecordingProcessorNode.connect(noteRecordingMuteNode);
        noteRecordingMuteNode.connect(noteRecordingAudioContext.destination);

        noteRecordingIsActive = true;
        noteRecordingStartTime = Date.now();
        updateVoiceRecordButtonUI(true);
        noteRecordingTimerInterval = setInterval(updateNoteRecordingTimerLabel, 250);
        updateNoteRecordingTimerLabel();
        acquireNoteRecordingWakeLock(); // keep the screen (and this recording) alive - see the note above noteRecordingWakeLock
        startNoteRecordingKeepAliveAudio(); // and keep the tab itself alive if the screen locks anyway - see the note above
        startNoteRecordingNoSleep(); // #86 and stop the phone from locking after a minute
        watchNoteRecordingMic(stream);
    } catch (err) {
        console.error('Could not start recording:', err);
        setVoiceStatus("Couldn't start recording - try again.");
        stopNoteRecordingNoSleep();
        noteRecordingIsActive = false;
        releaseNoteRecordingStreamForGood(true);
    }
}

// Stops the recorder (if one's running) and releases the mic. Safe to
// call any time - switching notes, deleting the current note, or
// closing the tab mid-recording all route through here.
//
// Two bugs used to live here, both mobile-specific:
// 1. noteRecordingStartTime was nulled out synchronously, right here -
//    but onstop (which computes the clip's duration) fires
//    asynchronously, AFTER this function has already returned. By the
//    time it ran, the start time was already gone, so every saved
//    recording's duration came out as exactly 0 - which is exactly
//    what was reported ("counter counts the seconds, but after I
//    record it says 0"). The duration is now captured here, before
//    it's cleared, and handed to handleNoteRecordingStop directly.
// 2. The mic tracks were killed immediately after calling .stop(),
//    without waiting for the recorder to actually finish flushing its
//    last chunk of audio. Desktop browsers are forgiving about this;
//    several mobile browsers are not, and cutting the tracks that
//    early can silently drop the tail of the recording - producing a
//    clip that "recorded" (the timer ran) but plays back as silence
//    or doesn't play at all. Tracks are now released inside
//    handleNoteRecordingStop instead, once onstop has actually fired.
function stopNoteRecordingIfActive() {
    releaseNoteRecordingWakeLock();
    stopNoteRecordingKeepAliveAudio();
    stopNoteRecordingNoSleep();
    if (noteRecordingIsActive) {
        if (noteRecordingMicMutedAt !== null) { noteRecordingMicMutedTotal += Date.now() - noteRecordingMicMutedAt; noteRecordingMicMutedAt = null; }
        if (noteRecordingMicMutedTotal > 3000) {
            const lost = Math.round(noteRecordingMicMutedTotal / 1000);
            setTimeout(() => setVoiceStatus(`⚠️ About ${formatAudioDuration(lost)} of this voice note is silent: the phone paused the microphone (screen locked or another app). Keep the screen on while recording.`), 3000);
            setTimeout(() => setVoiceStatus(''), 12000);
        }
        pendingRecordingDurationSec = noteRecordingStartTime ? (Date.now() - noteRecordingStartTime) / 1000 : 0;
        noteRecordingIsActive = false;

        // Disconnect the capture graph before encoding - nothing more
        // should come in once stop is pressed.
        try { noteRecordingProcessorNode.disconnect(); } catch (e) {}
        try { noteRecordingSourceNode.disconnect(); } catch (e) {}
        try { noteRecordingMuteNode.disconnect(); } catch (e) {}
        try { noteRecordingAudioContext.close(); } catch (e) {}
        noteRecordingProcessorNode = null;
        noteRecordingSourceNode = null;
        noteRecordingMuteNode = null;
        noteRecordingAudioContext = null;

        handleNoteRecordingStop();
    }
    if (noteRecordingTimerInterval) {
        clearInterval(noteRecordingTimerInterval);
        noteRecordingTimerInterval = null;
    }
    noteRecordingStartTime = null;
    updateVoiceRecordButtonUI(false);
}

// The mic itself is kept open for a little while after a recording
// ends (see handleNoteRecordingStop) so recording a second or third
// voice note right after doesn't ask for permission all over again.
// This is what actually turns that "keep it open" grace period back
// off - stopping the tracks for real and clearing the idle timer that
// would otherwise do it automatically a little later.
let noteRecordingIdleReleaseTimer = null;
function releaseNoteRecordingStreamForGood(force) {
    if (noteRecordingIdleReleaseTimer) {
        clearTimeout(noteRecordingIdleReleaseTimer);
        noteRecordingIdleReleaseTimer = null;
    }
    // Never cut the microphone in the middle of a recording (this is what
    // silenced a new voice note ~1 minute after the previous one ended)
    if (!force && (noteRecordingIsActive || noteRecordingIsStarting)) return;
    if (noteRecordingStream) {
        noteRecordingStream.getTracks().forEach(t => t.stop());
        noteRecordingStream = null;
    }
}

function updateNoteRecordingTimerLabel() {
    if (!noteRecordingStartTime) return;
    const secs = Math.floor((Date.now() - noteRecordingStartTime) / 1000);
    // #85 voice notes can be up to 5 minutes long; it stops and saves by itself at 5:00
    if (secs >= MAX_VOICE_NOTE_SECONDS) {
        stopNoteRecordingIfActive();
        setTimeout(() => { if (!noteRecordingIsActive) setVoiceStatus('Saved – voice notes can be up to 5 minutes.'); }, 2500);
        return;
    }
    const left = MAX_VOICE_NOTE_SECONDS - secs;
    setVoiceStatus(`Recording… ${formatAudioDuration(secs)} / ${formatAudioDuration(MAX_VOICE_NOTE_SECONDS)}` + (left <= 30 ? ` · ${left}s left` : '') + (noteRecordingMicMutedAt !== null ? ' · ⚠️ the phone paused the mic – keep the screen on' : ''));
}
var MAX_VOICE_NOTE_SECONDS = 5 * 60;

// Merges the captured PCM chunks into one WAV file - see the note on
// noteRecordingAudioContext above for why WAV specifically (universal
// playback everywhere, at the cost of a bigger file than a compressed
// format would produce).
function voiceNotePCM16(pcmChunks) {
    let totalLength = 0;
    pcmChunks.forEach(c => { totalLength += c.length; });

    const merged = new Float32Array(totalLength);
    let mergeOffset = 0;
    pcmChunks.forEach(c => {
        merged.set(c, mergeOffset);
        mergeOffset += c.length;
    });

    // Loudness: scale the whole clip so its loudest moment sits near full
    // volume (capped at 8x so a near-silent clip isn't blown up into
    // pure hiss). Phone mics record quietly; this is what makes a saved
    // voice note actually audible at normal playback volume.
    let peak = 0;
    for (let i = 0; i < merged.length; i++) {
        const a = Math.abs(merged[i]);
        if (a > peak) peak = a;
    }
    const gain = peak > 0.002 ? Math.min(8, 0.9 / peak) : 1;

    // 16-bit PCM is plenty for a spoken voice note and keeps the file
    // half the size of 32-bit float would be, with no audible loss.
    const pcm16 = new Int16Array(merged.length);
    for (let i = 0; i < merged.length; i++) {
        const s = Math.max(-1, Math.min(1, merged[i] * gain));
        pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return pcm16;
}

function encodeWAV(pcmChunks, sampleRate) {
    const pcm16 = voiceNotePCM16(pcmChunks);
    const buffer = new ArrayBuffer(44 + pcm16.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset, str) => {
        for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + pcm16.length * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);       // fmt chunk size
    view.setUint16(20, 1, true);        // PCM format
    view.setUint16(22, 1, true);        // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true); // byte rate (sampleRate * blockAlign)
    view.setUint16(32, 2, true);        // block align (channels * bytes/sample)
    view.setUint16(34, 16, true);       // bits per sample
    writeString(36, 'data');
    view.setUint32(40, pcm16.length * 2, true);

    let idx = 44;
    for (let i = 0; i < pcm16.length; i++, idx += 2) {
        view.setInt16(idx, pcm16[i], true);
    }

    return new Blob([view], { type: 'audio/wav' });
}

// MP3 version of the same recording (same loudness adjustment, same
// sample rate, mono). About 8x smaller than WAV and still plays on
// every browser and phone. 96 kbps is effectively identical to WAV for
// a spoken voice note. Encodes in small slices with short pauses so the
// app doesn't freeze while a long note is saved. Returns null if MP3
// isn't possible (encoder didn't load, unusual sample rate) - the caller
// then saves WAV exactly like before.
const MP3_SAMPLE_RATES = [8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000];
async function encodeMP3(pcmChunks, sampleRate) {
    if (!window.lamejs || !MP3_SAMPLE_RATES.includes(sampleRate)) return null;
    try {
        const pcm16 = voiceNotePCM16(pcmChunks);
        const encoder = new window.lamejs.Mp3Encoder(1, sampleRate, 96);
        const parts = [];
        const FRAME = 1152;
        for (let i = 0; i < pcm16.length; i += FRAME) {
            const buf = encoder.encodeBuffer(pcm16.subarray(i, i + FRAME));
            if (buf.length) parts.push(new Uint8Array(buf));
            if ((i / FRAME) % 400 === 399) await new Promise(r => setTimeout(r, 0)); // let the screen breathe
        }
        const end = encoder.flush();
        if (end.length) parts.push(new Uint8Array(end));
        const blob = new Blob(parts, { type: 'audio/mpeg' });
        return blob.size > 0 ? blob : null;
    } catch (err) {
        console.warn('MP3 encoding failed, saving as WAV instead:', err);
        return null;
    }
}

async function handleNoteRecordingStop() {
    let capturedSamples = 0;
    noteRecordingPCMChunks.forEach(c => { capturedSamples += c.length; });
    const capturedSec = capturedSamples / (noteRecordingSampleRate || 48000);
    const recordedChunks = noteRecordingPCMChunks;
    const recordedRate = noteRecordingSampleRate;
    noteRecordingPCMChunks = [];
    if (capturedSamples > 0) setVoiceStatus('Saving voice note…');
    const mp3Blob = capturedSamples > 0 ? await encodeMP3(recordedChunks, recordedRate) : null;
    let blob = mp3Blob || encodeWAV(recordedChunks, recordedRate);
    let ext = mp3Blob ? 'mp3' : 'wav';
    const wallClockSec = pendingRecordingDurationSec;
    // The length shown on the voice note is the audio actually captured,
    // not just the on-screen timer - if the phone paused the mic part-way
    // through, the timer kept counting while no sound was being stored.
    const durationSec = capturedSec > 0 ? capturedSec : wallClockSec;
    pendingRecordingDurationSec = 0;
    if (wallClockSec - capturedSec > 3) {
        console.warn('Voice note: timer said ' + wallClockSec.toFixed(1) + 's but only ' + capturedSec.toFixed(1) + 's of audio was captured.');
        setTimeout(() => {
            setVoiceStatus('Heads up: only ' + formatAudioDuration(Math.round(capturedSec)) + ' of the ' + formatAudioDuration(Math.round(wallClockSec)) + ' was captured - the phone paused the microphone.');
            setTimeout(() => setVoiceStatus(''), 7000);
        }, 2500);
    }

    // Leave the mic open for a minute in case another voice note gets
    // recorded right after this one - releaseNoteRecordingStreamForGood
    // cancels this and shuts it down properly the moment you actually
    // leave Notes (see setMobileSection/showMobileNotesList) or close
    // the tab, so it's never left running indefinitely.
    if (noteRecordingIdleReleaseTimer) clearTimeout(noteRecordingIdleReleaseTimer);
    noteRecordingIdleReleaseTimer = setTimeout(releaseNoteRecordingStreamForGood, 60000);

    const note = notesData.find(n => n.id === currentNoteId);
    if (!note || capturedSamples === 0 || blob.size <= 44) { // nothing actually captured
        setVoiceStatus(blob ? "Didn't catch any audio there - try recording again." : '');
        return;
    }

    setVoiceStatus('Saving voice note…');

    try {
        let uploaded = await uploadNoteMediaBlob(blob, ext);
        if (!uploaded.url && ext === 'mp3' && currentUser) {
            // The MP3 couldn't be stored (e.g. storage only accepts the
            // old format) - store it as WAV exactly like before instead.
            const wavBlob = encodeWAV(recordedChunks, recordedRate);
            const retry = await uploadNoteMediaBlob(wavBlob, 'wav');
            if (retry.url) { uploaded = retry; blob = wavBlob; ext = 'wav'; }
        }
        if (uploaded.url) {
            insertAudioBlockAfterFocus(note, uploaded.url, durationSec, uploaded.path);
            setVoiceStatus(t('sync.voiceSavedCloud'));
            setTimeout(() => setVoiceStatus(''), 2200);
        } else {
            // Guest (no account) or the upload failed - fall back to
            // storing it locally exactly like before, rather than
            // losing the recording outright.
            const dataUrl = await blobToDataUrl(blob);
            insertAudioBlockAfterFocus(note, dataUrl, durationSec, null);
            if (currentUser) {
                // Logged in but the upload still failed - shows the
                // actual reason (uploaded.error) now, not just a
                // generic guess, so a repeat of this is immediately
                // diagnosable instead of needing a full re-investigation.
                setVoiceStatus(t('sync.voiceSavedLocalOnly', { reason: uploaded.error || 'cloud upload failed' }));
                setTimeout(() => setVoiceStatus(''), 5000);
            } else {
                setVoiceStatus(t('sync.voiceSavedGuest'));
                setTimeout(() => setVoiceStatus(''), 2200);
            }
        }
    } catch (err) {
        setVoiceStatus("Couldn't save that recording - try again.");
    }
}

// Drops the freshly recorded clip right after whichever text block the
// cursor was last in (or at the end if nothing was focused yet), then
// opens a fresh empty text block right after it so typing can continue
// immediately - "say something, save it, keep writing."
function insertAudioBlockAfterFocus(note, dataUrl, durationSec, storagePath) {
    ensureNoteBlocks(note);

    assignVoiceNumbers(note);
    const audioBlock = { id: genBlockId(), type: 'audio', audioData: dataUrl, storagePath: storagePath || null, duration: durationSec, label: 'Voice note', createdAt: Date.now(), voiceNo: nextVoiceNumber(note) };
    // Where the cursor was when recording started: insert right there
    const caret = recordingCaretInfo || lastCaretInfo;
    recordingCaretInfo = null;
    if (placeMediaAtCaret(note, audioBlock, caret)) return;
    const newTextBlock = { id: genBlockId(), type: 'text', content: '' };

    let insertAt = note.blocks.length;
    if (lastFocusedBlockId) {
        const idx = note.blocks.findIndex(b => b.id === lastFocusedBlockId);
        if (idx !== -1) insertAt = idx + 1;
    }

    note.blocks.splice(insertAt, 0, audioBlock, newTextBlock);
    lastFocusedBlockId = newTextBlock.id;

    renderNoteBlocks(note);
    scheduleNoteSave(note);

    const newTa = document.querySelector(`.note-text-block[data-block-id="${newTextBlock.id}"]`);
    if (newTa) newTa.focus({ preventScroll: true });
}

// Rebuilds the block stack in the editor pane from note.blocks. Order in
// the array is the order on screen - moving/deleting a block just edits
// this array and re-renders.
// --- BLOCK SELECTION (click a block to select it, shift-click to extend
// a range, Delete/Backspace to remove the selection) ---
// Gives every block type (text, photo, voice note) one consistent way to
// be selected and deleted, instead of each having its own always-visible
// delete button cluttering the view. Selecting a range of consecutive
// blocks (shift-click the first, shift-click the last) is also the
// practical way to remove or reorganize a whole section spanning
// several paragraphs and photos together - genuinely dragging a native
// text selection across separate block elements isn't something browsers
// support, so this is the closest equivalent: select the range of
// blocks, then delete (or, on desktop, Ctrl/Cmd+C copies their text).
let selectedBlockIds = [];

function isBlockSelected(blockId) {
    return selectedBlockIds.includes(blockId);
}

function clearBlockSelection() {
    if (selectedBlockIds.length === 0) return;
    selectedBlockIds = [];
    const note = notesData.find(n => n.id === currentNoteId);
    if (note) renderNoteBlocks(note);
}

function selectBlock(blockId, opts) {
    opts = opts || {};
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    ensureNoteBlocks(note);

    if (opts.extend && selectedBlockIds.length > 0) {
        // Shift-click: select every block between the last one selected
        // and this one, by position - so you can select a whole section
        // (paragraphs and photos together) with two clicks.
        const lastId = selectedBlockIds[selectedBlockIds.length - 1];
        const lastIdx = note.blocks.findIndex(b => b.id === lastId);
        const clickedIdx = note.blocks.findIndex(b => b.id === blockId);
        if (lastIdx !== -1 && clickedIdx !== -1) {
            const from = Math.min(lastIdx, clickedIdx);
            const to = Math.max(lastIdx, clickedIdx);
            selectedBlockIds = note.blocks.slice(from, to + 1).map(b => b.id);
        } else {
            selectedBlockIds = [blockId];
        }
    } else {
        selectedBlockIds = [blockId];
    }
    renderNoteBlocks(note);
}

// Deletes whatever's currently selected - one block or a whole range.
// Also used by deleteNoteBlock() below (kept as a thin wrapper) so the
// text/audio blocks' own persistent delete buttons keep working exactly
// as before, unchanged.
// --- TRASH / RECENTLY DELETED ---
// The gap every backup layer in this app shares (Supabase autosave,
// Dropbox, manual export) is that none of them can tell the difference
// between "the data broke" and "I meant to delete this" - they all
// faithfully protect whatever state exists, mistakes included, since a
// deletion syncs and gets backed up just as reliably as anything else.
// This is what actually closes that gap: deleting a note or a block
// (text/photo/voice note) doesn't erase it immediately - it moves here
// first, recoverable for 30 days, before being gone for real. Synced
// as part of the normal payload (see buildSyncPayload/applyCloudSnapshot)
// so it follows your account across devices like everything else.
let trashedItems = []; // { id, type: 'note'|'block', deletedAt, data, noteId?, noteTitle }
const TRASH_RETENTION_DAYS = 30;

function pushToTrash(entry) {
    trashedItems.unshift({ id: genBlockId(), deletedAt: Date.now(), ...entry });
}

// Cleans out anything past the retention window, and only NOW actually
// deletes the underlying Storage file for any photo/voice note among
// them - deletion of the real file is deferred all the way until here,
// specifically so it stays recoverable up to the last possible moment.
function purgeExpiredTrash() {
    const cutoff = Date.now() - TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000;
    const expiring = trashedItems.filter(t => t.deletedAt < cutoff);
    if (expiring.length === 0) return;
    expiring.forEach(purgeTrashItemMedia);
    trashedItems = trashedItems.filter(t => t.deletedAt >= cutoff);
    saveNotesData();
}

function purgeTrashItemMedia(t) {
    // #107 a pasted copy can share the same file - only delete it if no note still uses it
    const inUse = (p) => notesData.some(n => (n.blocks || []).some(b => b.storagePath === p));
    const del = (p) => { if (p && !inUse(p)) deleteNoteMediaPath(p); };
    if (t.type === 'note' && t.data.blocks) {
        t.data.blocks.forEach(b => del(b.storagePath));
    } else if (t.type === 'block' && t.data.storagePath) {
        del(t.data.storagePath);
    }
}

function daysLeftInTrash(deletedAt) {
    const msLeft = (deletedAt + TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000) - Date.now();
    return Math.max(0, Math.ceil(msLeft / (24 * 60 * 60 * 1000)));
}

function restoreTrashItem(trashId) {
    const item = trashedItems.find(t => t.id === trashId);
    if (!item) return;

    if (item.type === 'note') {
        // Reuse the original note id unless something else has taken it
        // since (astronomically unlikely, but cheap to guard against).
        const restored = JSON.parse(JSON.stringify(item.data));
        if (notesData.some(n => n.id === restored.id)) restored.id = genBlockId();
        notesData.unshift(restored);
    } else if (item.type === 'block') {
        let targetNote = notesData.find(n => n.id === item.noteId);
        if (!targetNote) {
            // The note it came from is gone too (maybe trashed and
            // already purged, or never restored) - land it in a
            // dedicated recovery note instead of silently failing.
            targetNote = notesData.find(n => n.title === 'Recovered items' && n._isRecoveryNote);
            if (!targetNote) {
                targetNote = { id: genBlockId(), title: 'Recovered items', notebook: '', blocks: [], updatedAt: Date.now(), _isRecoveryNote: true };
                notesData.unshift(targetNote);
            }
        }
        ensureNoteBlocks(targetNote);
        const restoredBlock = JSON.parse(JSON.stringify(item.data));
        if (targetNote.blocks.some(b => b.id === restoredBlock.id)) restoredBlock.id = genBlockId();
        targetNote.blocks.push(restoredBlock);
        targetNote.updatedAt = Date.now();
    }

    trashedItems = trashedItems.filter(t => t.id !== trashId);
    saveNotesData();
    renderNotesList();
    renderTrashModal();
    if (currentNoteId && item.type === 'block' && notesData.find(n => n.id === currentNoteId)) {
        selectNote(currentNoteId);
    }
    showSaveToast('Restored ✓', false);
    setTimeout(() => showSaveToast('', false), 1500);
}

async function permanentlyDeleteTrashItem(trashId) {
    const ok = await showConfirmDialog('Delete this permanently? This cannot be undone.');
    if (!ok) return;
    const item = trashedItems.find(t => t.id === trashId);
    if (item) purgeTrashItemMedia(item);
    trashedItems = trashedItems.filter(t => t.id !== trashId);
    saveNotesData();
    renderTrashModal();
}

async function emptyTrash() {
    if (trashedItems.length === 0) return;
    const ok = await showConfirmDialog(`Permanently delete all ${trashedItems.length} items in Trash? This cannot be undone.`);
    if (!ok) return;
    trashedItems.forEach(purgeTrashItemMedia);
    trashedItems = [];
    saveNotesData();
    renderTrashModal();
}

function openTrashModal() {
    renderTrashModal();
    const modal = document.getElementById('trash-modal');
    if (modal) modal.style.display = 'flex';
}

function closeTrashModal() {
    const modal = document.getElementById('trash-modal');
    if (modal) modal.style.display = 'none';
}

function renderTrashModal() {
    const list = document.getElementById('trash-modal-list');
    const emptyBtn = document.getElementById('trash-empty-btn');
    const badge = document.getElementById('trash-badge-count');
    if (badge) {
        badge.textContent = trashedItems.length;
        badge.style.display = trashedItems.length > 0 ? 'flex' : 'none';
    }
    if (!list) return;

    if (emptyBtn) emptyBtn.style.display = trashedItems.length ? 'inline-flex' : 'none';

    if (trashedItems.length === 0) {
        list.innerHTML = '<div class="trash-empty-state">Nothing in Trash.</div>';
        return;
    }

    list.innerHTML = trashedItems.map(item => {
        const icon = item.type === 'note' ? '📝' : item.data.type === 'image' ? '📷' : item.data.type === 'audio' ? '🎙️' : item.data.type === 'divider' ? '➖' : '📄';
        const label = item.type === 'note'
            ? (item.data.title || 'Untitled note')
            : (item.data.type === 'text' ? (item.data.content || '').slice(0, 60) || 'Text block' : item.data.type === 'divider' ? `Divider from "${item.noteTitle}"` : `${item.data.type === 'image' ? 'Photo' : 'Voice note'} from "${item.noteTitle}"`);
        const daysLeft = daysLeftInTrash(item.deletedAt);
        return `
            <div class="trash-item-row">
                <div class="trash-item-info">
                    <span class="trash-item-icon">${icon}</span>
                    <div>
                        <div class="trash-item-label">${escapeHtml(label)}</div>
                        <div class="trash-item-meta">${daysLeft} day${daysLeft === 1 ? '' : 's'} left</div>
                    </div>
                </div>
                <div class="trash-item-actions">
                    <button type="button" class="backup-btn" onclick="restoreTrashItem('${item.id}')">Restore</button>
                    <button type="button" class="backup-btn" onclick="permanentlyDeleteTrashItem('${item.id}')">Delete forever</button>
                </div>
            </div>`;
    }).join('');
}

async function deleteSelectedBlocks() {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note || selectedBlockIds.length === 0) return;

    let message;
    if (selectedBlockIds.length === 1) {
        const block = note.blocks.find(b => b.id === selectedBlockIds[0]);
        message = block && block.type === 'audio' ? 'Move this voice note to Trash?'
            : block && block.type === 'image' ? 'Move this photo to Trash?'
            : 'Move this to Trash?';
    } else {
        message = `Move these ${selectedBlockIds.length} items to Trash?`;
    }

    const ok = await showConfirmDialog(message);
    if (!ok) return;

    pushNotesUndoSnapshot();
    selectedBlockIds.forEach(id => {
        const block = note.blocks.find(b => b.id === id);
        if (!block) return;
        if (block.type === 'audio') releaseAudioObjectUrl(block.id);
        // Media is NOT deleted here anymore - it moves to Trash with the
        // block and only actually gets removed from Storage if it's
        // permanently deleted from Trash, or after the 30-day window.
        pushToTrash({ type: 'block', data: JSON.parse(JSON.stringify(block)), noteId: note.id, noteTitle: note.title || 'Untitled note' });
    });
    note.blocks = note.blocks.filter(b => !selectedBlockIds.includes(b.id));
    if (note.blocks.length === 0) {
        note.blocks.push({ id: genBlockId(), type: 'text', content: '' });
    }
    selectedBlockIds = [];
    renderNoteBlocks(note);
    scheduleNoteSave(note);
    renderNotesList();
}

// Delete/Backspace deletes the current selection, but only when focus
// ISN'T in a text field - otherwise this would hijack normal typing
// (deleting a character while editing a text block must always just
// delete that character). Escape clears the selection without deleting
// anything, and Ctrl/Cmd+C copies: the selected text blocks' plain text
// to the clipboard, or - if a single photo is selected - the actual
// image bytes (see copyImageBlockToClipboard), so it can be pasted into
// this note, a different one, or any other app.
document.addEventListener('keydown', (e) => {
    if (selectedBlockIds.length === 0 || !currentNoteId) return;
    const active = document.activeElement;
    const isTyping = active && (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT' || active.isContentEditable);
    if (isTyping) return;

    if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelectedBlocks();
    } else if (e.key === 'Escape') {
        clearBlockSelection();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'x') {
        e.preventDefault();
        copySelectedNoteBlocks(true); // #107
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && noteBlocksClipboard) {
        e.preventDefault();
        noteBlocksPasteHandled = true; setTimeout(() => { noteBlocksPasteHandled = false; }, 300);
        pasteNoteBlocks(); // #107
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
        const note = notesData.find(n => n.id === currentNoteId);
        if (!note) return;
        if (selectedBlockIds.length > 1 || note.blocks.some(b => selectedBlockIds.includes(b.id) && b.type !== 'text' && b.type !== 'image')) {
            e.preventDefault();
            copySelectedNoteBlocks(false); // #107 text + photos + voice notes together
            return;
        }
        rememberNoteBlocks(note, false);
        if (selectedBlockIds.length === 1) {
            const soleBlock = note.blocks.find(b => b.id === selectedBlockIds[0]);
            if (soleBlock && soleBlock.type === 'image') {
                copyImageBlockToClipboard(soleBlock);
                return;
            }
        }
        const text = note.blocks
            .filter(b => selectedBlockIds.includes(b.id) && b.type === 'text')
            .map(b => b.content || '')
            .join('\n\n');
        if (text && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
    }
});

// Clicking anywhere in the notes editor that isn't a selectable block
// (or its selection handle) clears the current selection.
document.addEventListener('click', (e) => {
    if (selectedBlockIds.length === 0) return;
    if (!e.target.closest('[data-block-id]') && !e.target.closest('.block-select-handle')) {
        clearBlockSelection();
    }
});

function renderNoteBlocks(note) {
    ensureNoteBlocks(note);
    const container = document.getElementById('note-blocks-container');
    if (!container) return;

    // If a voice note is playing right now, remember where it was so the
    // rebuilt player below can pick up from the same second instead of
    // restarting from zero (any re-render of the note used to do that).
    let resumePlayback = null;
    container.querySelectorAll('.note-audio-el').forEach(el => {
        if (!el.paused && !el.ended) resumePlayback = { id: el.id.replace('audio-', ''), time: el.currentTime };
    });
    // Never move the page when the note redraws (tapping a photo, moving a
    // block, etc.): remember where you are, keep the note's height while it
    // rebuilds, and put the page back exactly there afterwards.
    const keepScroller = (typeof findScrollParent === 'function') ? findScrollParent(container) : null;
    const keepInner = keepScroller ? keepScroller.scrollTop : 0;
    const keepPage = window.scrollY;
    container.style.minHeight = container.offsetHeight + 'px';
    container.innerHTML = '';

    note.blocks.forEach((block, index) => {
        if (block.type === 'audio') {
            container.appendChild(buildAudioBlockEl(block));
        } else if (block.type === 'image') {
            container.appendChild(buildImageBlockEl(block));
        } else if (block.type === 'divider') {
            container.appendChild(buildDividerBlockEl(block));
        } else {
            container.appendChild(buildTextBlockEl(block, index));
        }
    });

    // Empty tappable space below the last block - click/tap here to
    // land the cursor and keep writing, same as clicking at the bottom
    // of a page in a normal notes app. If the last block is already
    // text, this just focuses it and puts the cursor at the end; if it
    // ends on a photo or voice note, it opens a fresh text block first.
    const spacer = document.createElement('div');
    spacer.className = 'note-blocks-spacer';
    spacer.addEventListener('click', (e) => continueWritingBelow(note, e));
    container.appendChild(spacer);
    // #87 clicking the empty page below the text (not just the spacer)
    // also lands the cursor there, like in Word
    const pane = container.closest('.notes-editor-pane') || container;
    if (!pane._clickAnywhere) {
        pane._clickAnywhere = true;
        pane.addEventListener('click', (e) => {
            const box = document.getElementById('note-blocks-container');
            if (!box) return;
            if (!(e.target === box || e.target.id === 'notes-editor' || e.target === pane)) return;
            if (e.clientY < box.getBoundingClientRect().top) return; // above the writing area (title/toolbar)
            const n = notesData.find(x => x.id === currentNoteId);
            if (n) continueWritingBelow(n, e);
        });
    }

    const restoreScroll = () => {
        if (keepScroller && keepScroller.scrollTop !== keepInner) keepScroller.scrollTop = keepInner;
        if (window.scrollY !== keepPage) window.scrollTo(0, keepPage);
    };
    restoreScroll();
    // keep the old height one more frame while text boxes size themselves,
    // then let the note take its natural height (no second scroll restore,
    // so a deliberate scroll right after a redraw isn't undone)
    requestAnimationFrame(() => { container.style.minHeight = ''; });

    if (resumePlayback) {
        const el = document.getElementById('audio-' + resumePlayback.id);
        if (el) {
            const go = () => {
                try { el.currentTime = resumePlayback.time; } catch (e) {}
                el.play().then(() => {
                    const b = document.getElementById('play-btn-' + resumePlayback.id);
                    if (b) b.innerText = '⏸';
                }).catch(() => {});
            };
            if (el.readyState >= 1) go(); else el.addEventListener('loadedmetadata', go, { once: true });
        }
    }
}

// #87 Clicking lower down on the page adds empty lines down to where you
// clicked and puts the cursor there - like clicking any line in Word.
function padLinesToClick(ta, e) {
    if (!ta || !e || !ta.isContentEditable) return;
    const cs = getComputedStyle(ta);
    const lineH = parseFloat(cs.lineHeight) || 23;
    const gap = e.clientY - (ta.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom || 0));
    const n = Math.min(80, Math.floor(gap / lineH));
    if (n <= 0) return;
    // an empty box already shows one line: start filling from there
    const empty = !ta.textContent.trim() && !ta.querySelector('.nchk, li, img');
    if (empty) ta.innerHTML = '<div><br></div>';
    for (let i = 0; i < n; i++) { const d = document.createElement('div'); d.appendChild(document.createElement('br')); ta.appendChild(d); }
    richCommit(ta);
}

function continueWritingBelow(note, e) {
    const blocks = note.blocks;
    const last = blocks[blocks.length - 1];

    if (last && last.type === 'text') {
        const ta = document.querySelector(`.note-text-block[data-block-id="${last.id}"]`);
        if (ta) {
            const keepY = window.scrollY;
            padLinesToClick(ta, e);
            ta.focus({ preventScroll: true });
            const r = document.createRange(); r.selectNodeContents(ta); r.collapse(false);
            const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
            if (window.scrollY !== keepY) window.scrollTo(window.scrollX, keepY);
        }
        lastFocusedBlockId = last.id;
        return;
    }

    const newBlock = { id: genBlockId(), type: 'text', content: '' };
    blocks.push(newBlock);
    lastFocusedBlockId = newBlock.id;
    renderNoteBlocks(note);
    scheduleNoteSave(note);
    const ta = document.querySelector(`.note-text-block[data-block-id="${newBlock.id}"]`);
    if (ta) ta.focus({ preventScroll: true });
}

function autoGrowTextarea(el) {
    if (!el || el.tagName !== 'TEXTAREA') return; // #84 note text boxes grow on their own now
    // Grow without first collapsing the box: collapsing (height:auto) for a
    // moment made the page shift a little on phones while typing. Only when
    // the text got shorter is a real re-measure needed, and the scroll
    // position is put back exactly afterwards.
    if (el.scrollHeight > el.clientHeight + 1) {
        el.style.height = el.scrollHeight + 'px';
        return;
    }
    if (el._lastLen !== undefined && el.value.length >= el._lastLen && el.style.height) { el._lastLen = el.value.length; return; }
    el._lastLen = el.value.length;
    const container = document.getElementById('note-blocks-container');
    const containerScroll = container ? container.scrollTop : null;
    const pageScrollX = window.scrollX;
    const pageScrollY = window.scrollY;
    const prev = el.offsetHeight;
    el.style.minHeight = prev + 'px'; // hold the space while measuring
    el.style.height = 'auto';
    const need = el.scrollHeight;
    el.style.height = need + 'px';
    el.style.minHeight = '';
    if (container && containerScroll !== null && container.scrollTop !== containerScroll) container.scrollTop = containerScroll;
    if (window.scrollX !== pageScrollX || window.scrollY !== pageScrollY) window.scrollTo(pageScrollX, pageScrollY);
}

function buildTextBlockEl(block, index) {
    const wrap = document.createElement('div');
    wrap.className = 'note-text-block-wrap';
    wrap.dataset.blockId = block.id;
    if (isBlockSelected(block.id)) wrap.classList.add('block-selected');

    // A small grip, visible on hover, to the left of the text - clicking
    // it selects this block (shift-click extends a range across
    // whatever's between it and the last block selected, text/photos/
    // voice notes together) without interfering with a normal click
    // into the textarea, which should always just place the cursor for
    // typing.
    const handle = document.createElement('div');
    handle.className = 'block-select-handle';
    handle.title = 'Select this block';
    handle.innerHTML = '⋮⋮';
    handle.addEventListener('click', (e) => {
        e.stopPropagation();
        selectBlock(block.id, { extend: e.shiftKey });
    });
    wrap.appendChild(handle);
    setupBlockDragHandlers(wrap, handle, block);

    // #84 an editable box that keeps formatting (see RICH TEXT IN NOTES)
    const ta = document.createElement('div');
    ta.className = 'note-text-block';
    ta.contentEditable = 'true';
    ta.spellcheck = true;
    ta.dataset.blockId = block.id;
    ta.dataset.placeholder = index === 0 ? t('notes.writeHere') : '';
    ta.innerHTML = richBlockHtml(block);
    makeRichEditable(ta);
    richUpdateEmpty(ta);
    // a tick box was tapped: check / uncheck it
    ta.addEventListener('mousedown', (e) => { if (isRichCheck(e.target)) e.preventDefault(); });
    ta.addEventListener('click', (e) => {
        if (!isRichCheck(e.target)) return;
        e.preventDefault();
        e.target.setAttribute('data-c', e.target.getAttribute('data-c') === '1' ? '0' : '1');
        richCommit(ta);
    });
    // pasted text comes in clean (no odd fonts or colors from other apps);
    // pasted photos are still handled by the note's own paste handler
    ta.addEventListener('paste', (e) => {
        const cd = e.clipboardData;
        if (!cd) return;
        if ([...(cd.items || [])].some(it => it.kind === 'file' && it.type && it.type.startsWith('image/'))) return;
        const txt = cd.getData('text/plain');
        if (!txt) return;
        e.preventDefault();
        document.execCommand('insertText', false, txt);
    });

    // Snapshots the note the moment you focus into a text block - not on
    // every keystroke, which would flood the small undo stack - so
    // undoNoteAction() can restore whatever was there right before this
    // editing pass, including plain typed/deleted text, not just blocks.
    ta.addEventListener('focus', () => {
        lastFocusedBlockId = block.id;
        pushNotesUndoSnapshot();
    });
    // remember exactly where the cursor is, so a recording/photo can be
    // inserted at that spot (splitting the text there)
    const rememberCaret = () => { lastCaretInfo = { blockId: block.id, pos: ta.selectionStart }; };
    ['focus', 'click', 'keyup', 'select', 'input'].forEach(ev => ta.addEventListener(ev, rememberCaret));
    ta.addEventListener('blur', () => { ta._lastSel = lastCaretInfo && lastCaretInfo.blockId === block.id ? [lastCaretInfo.pos, lastCaretInfo.pos] : null; });
    ta.addEventListener('input', () => richCommit(ta));
    // Backspace right at the very start of a block merges it into the
    // end of the PREVIOUS block instead of doing nothing - the same way
    // pressing Backspace at the start of a line in any normal text
    // editor pulls it up into the line before. Without this, removing a
    // block boundary meant reaching for the trash icon instead of just
    // deleting through it like any other character, which is exactly
    // what stood out as feeling wrong - especially since block
    // boundaries can appear in the first place just from having added
    // and later deleted a photo or voice note in between (those each
    // drop a fresh text block after themselves to keep typing in).
    ta.addEventListener('keydown', (e) => {
        if (richKeydown(e, ta)) return;
        if (e.key === 'Backspace' && ta.selectionStart === 0 && ta.selectionEnd === 0) {
            e.preventDefault();
            mergeTextBlockIntoPrevious(block.id);
        }
    });

    wrap.appendChild(ta);

    // Marks the paragraph being edited, so on phone its arrows/trash only
    // show for that one paragraph (see .block-active in the CSS) - it's
    // clear what they apply to. Stays until another paragraph is tapped
    // or you tap outside the note, so tapping the buttons still works.
    ta.addEventListener('focus', () => {
        document.querySelectorAll('.note-text-block-wrap.block-active').forEach(w => { if (w !== wrap) w.classList.remove('block-active'); });
        wrap.classList.add('block-active');
    });

    // Only offer up/down/delete once there's more than one block, so a
    // brand-new one-block note doesn't show useless controls. Also
    // skip it for an EMPTY text block - every photo/voice note drops a
    // fresh blank text block right after itself so you can keep typing,
    // and giving that invisible, contentless placeholder its own
    // move/delete row was what made every photo/recording look like it
    // had two trash icons (its own, plus this empty block's, stacked
    // right below it). Once you actually type something into it, it's
    // a real block and earns its controls like any other.
    const note = notesData.find(n => n.id === currentNoteId);
    const hasContent = (block.content || '').trim() !== '';
    if (note && note.blocks && note.blocks.length > 1 && hasContent) {
        const actions = document.createElement('div');
        actions.className = 'note-block-actions';
        actions.innerHTML = `
            <button type="button" class="note-block-icon-btn" onclick="moveBlock('${block.id}', -1)" title="Move up">↑</button>
            <button type="button" class="note-block-icon-btn" onclick="moveBlock('${block.id}', 1)" title="Move down">↓</button>
            <button type="button" class="note-block-icon-btn note-block-delete" onclick="deleteNoteBlock('${block.id}')" title="Delete this paragraph">🗑️</button>
        `;
        wrap.appendChild(actions);
    }

    return wrap;
}

// Base64 data URLs are what actually get persisted (so recordings
// survive reload/cloud sync without a separate file store), but handing
// a large base64 "data:" URI straight to an <audio src> is where mobile
// playback falls apart - phones (mobile Safari especially) are far more
// likely to fail to decode a big inline data URI than a real Blob. A
// Blob + object URL plays reliably everywhere, so each clip is
// converted once, lazily, and the same object URL is reused after that
// - this is the fix for "records fine but I can't play it back".
const audioObjectUrlCache = new Map();

function dataUrlToObjectUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return dataUrl;
    try {
        const commaIdx = dataUrl.indexOf(',');
        const header = dataUrl.slice(0, commaIdx);
        const base64 = dataUrl.slice(commaIdx + 1);
        const mimeMatch = header.match(/^data:(.*?);base64/);
        const mime = mimeMatch ? mimeMatch[1] : 'audio/webm';
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: mime }));
    } catch (err) {
        return dataUrl; // fall back to the raw data URL if decoding ever fails
    }
}

function getAudioPlaybackUrl(block) {
    if (!audioObjectUrlCache.has(block.id)) {
        audioObjectUrlCache.set(block.id, dataUrlToObjectUrl(block.audioData));
    }
    return audioObjectUrlCache.get(block.id);
}

function releaseAudioObjectUrl(blockId) {
    const url = audioObjectUrlCache.get(blockId);
    if (url && url.startsWith('blob:')) URL.revokeObjectURL(url);
    audioObjectUrlCache.delete(blockId);
}

function buildAudioBlockEl(block) {
    // Each voice note keeps the number it got when it was recorded
    const ownerNote = notesData.find(n => n.id === currentNoteId);
    if (ownerNote) assignVoiceNumbers(ownerNote);
    const voiceNumber = block.voiceNo || 0;
    const wrap = document.createElement('div');
    wrap.className = 'note-audio-block';
    wrap.dataset.blockId = block.id;
    if (isBlockSelected(block.id)) wrap.classList.add('block-selected');

    wrap.innerHTML = `
        <div class="note-audio-row">
            <div class="block-select-handle" title="Select this block">⋮⋮</div>
            <button type="button" class="note-audio-play-btn" onclick="toggleAudioBlockPlay('${block.id}')" id="play-btn-${block.id}">▶</button>
            <div class="note-audio-info">
                <div class="note-audio-title-row">
                    ${voiceNumber ? `<span class="note-audio-num" title="Voice note ${voiceNumber}">${voiceNumber}</span>` : ''}
                    <input type="text" class="note-audio-label" value="${escapeHtml(block.label || 'Voice note')}" oninput="handleAudioLabelEdited('${block.id}', this.value)" onfocus="setLastFocusedBlock('${block.id}')">
                </div>
                <textarea class="note-audio-memo" rows="1" placeholder="Add a note…" oninput="handleAudioMemoEdited('${block.id}', this)" onfocus="setLastFocusedBlock('${block.id}')">${escapeHtml(block.memo || '')}</textarea>
                <div class="note-audio-seek-row">
                    <div class="note-audio-seek-wrap">
                        <input type="range" class="note-audio-seek" id="seek-${block.id}" min="0" max="100" value="0" step="0.1">
                        <div class="note-audio-marker-ticks" id="ticks-${block.id}"></div>
                    </div>
                    <span class="note-audio-duration" id="dur-${block.id}">${formatAudioDuration(block.duration)}</span>
                    <button type="button" class="note-audio-marker-btn" onclick="addAudioMarker('${block.id}')" title="Add a marker at this moment">📍</button>
                </div>
                <div class="note-audio-markers" id="markers-${block.id}"></div>
            </div>
            <div class="note-audio-actions">
                <button type="button" class="note-audio-icon-btn" onclick="moveBlock('${block.id}', -1)" title="Move up">↑</button>
                <button type="button" class="note-audio-icon-btn" onclick="moveBlock('${block.id}', 1)" title="Move down">↓</button>
                <button type="button" class="note-audio-icon-btn note-audio-delete" onclick="deleteNoteBlock('${block.id}')" title="Delete recording">🗑️</button>
            </div>
        </div>
        <audio class="note-audio-el" id="audio-${block.id}" src="${getAudioPlaybackUrl(block)}" preload="metadata" playsinline></audio>
    `;

    const handle = wrap.querySelector('.block-select-handle');
    handle.addEventListener('click', (e) => {
        e.stopPropagation();
        selectBlock(block.id, { extend: e.shiftKey });
    });
    setupBlockDragHandlers(wrap, handle, block); // still a drop target for text blocks dragged on a computer
    handle.draggable = false;                     // ...but the grip itself uses the drag below
    handle.classList.add('note-drag-grip');
    handle.title = 'Drag to move';
    // Move it: drag the ⋮⋮ grip (mouse or finger), click-and-drag the card
    // with a mouse, or press and hold the card with a finger. Play, the
    // scrubber, the buttons and (with a mouse) the name field keep working.
    enableHoldToMoveBlock(wrap, wrap, block, (t, e) => !!t.closest('.note-audio-play-btn, .note-audio-seek, .note-audio-actions, .note-audio-memo, .note-audio-marker-btn, .note-audio-markers') || (e.pointerType === 'mouse' && !!t.closest('input')));
    const memoEl = wrap.querySelector('.note-audio-memo');
    if (memoEl) requestAnimationFrame(() => autoGrowAudioMemo(memoEl));
    renderAudioMarkers(wrap, block);

    const audioEl = wrap.querySelector('audio');
    const seekEl = wrap.querySelector(`#seek-${block.id}`);

    audioEl.addEventListener('ended', () => {
        const btn = document.getElementById(`play-btn-${block.id}`);
        if (btn) btn.innerText = '▶';
    });
    audioEl.addEventListener('loadedmetadata', () => {
        if ((!block.duration || !isFinite(block.duration)) && isFinite(audioEl.duration)) {
            block.duration = audioEl.duration;
        }
        renderAudioMarkers(wrap, block); // tick positions need the real length
        if (seekEl && isFinite(audioEl.duration)) seekEl.max = audioEl.duration;
    });
    // Drives the scrubber forward during normal playback - only when the
    // user ISN'T currently dragging it themselves (see the seek input's
    // own listeners below), so a live update doesn't fight a drag
    // in progress and yank the handle out from under their finger.
    audioEl.addEventListener('timeupdate', () => {
        if (seekEl && !seekEl.dataset.dragging) seekEl.value = audioEl.currentTime;
        const durEl = document.getElementById(`dur-${block.id}`);
        if (durEl && !audioEl.paused) {
            durEl.innerText = `${formatAudioDuration(audioEl.currentTime)} / ${formatAudioDuration(audioEl.duration)}`;
        } else if (durEl && audioEl.paused) {
            durEl.innerText = formatAudioDuration(block.duration);
        }
    });
    // Click-or-drag anywhere on the bar jumps playback there directly -
    // this is the actual "put it at any part I want" scrubbing, not
    // just play-from-the-start.
    if (seekEl) {
        seekEl.addEventListener('pointerdown', () => { seekEl.dataset.dragging = '1'; });
        seekEl.addEventListener('input', () => {
            audioEl.currentTime = parseFloat(seekEl.value) || 0;
        });
        seekEl.addEventListener('pointerup', () => { delete seekEl.dataset.dragging; });
        seekEl.addEventListener('change', () => { delete seekEl.dataset.dragging; });
    }
    // Surfaces a real error instead of a recording that just silently
    // never plays - the file itself failing to load/decode (a broken
    // upload, a format this browser can't play, a dead link) shows up
    // here even when play() itself didn't reject.
    audioEl.addEventListener('error', () => {
        const btn = document.getElementById(`play-btn-${block.id}`);
        if (btn) btn.innerText = '▶';
        setVoiceStatus("This recording couldn't be loaded - it may be corrupted or in a format this browser can't play.");
        setTimeout(() => setVoiceStatus(''), 4000);
    });

    return wrap;
}

function toggleAudioBlockPlay(blockId) {
    const audioEl = document.getElementById(`audio-${blockId}`);
    const btn = document.getElementById(`play-btn-${blockId}`);
    if (!audioEl) return;

    // Pause any other note recording that's currently playing.
    document.querySelectorAll('.note-audio-el').forEach(el => {
        if (el !== audioEl && !el.paused) {
            el.pause();
            const otherBtn = document.getElementById(`play-btn-${el.id.replace('audio-', '')}`);
            if (otherBtn) otherBtn.innerText = '▶';
        }
    });

    if (audioEl.paused) {
        // play() returns a Promise that can reject (blocked by the
        // browser, or the file failing to decode) - previously this
        // wasn't checked at all, so the button flipped to "playing"
        // even when nothing actually played, which is exactly what
        // made failed playback look like nothing happened. Now a
        // failure shows an actual message and puts the button back.
        const playPromise = audioEl.play();
        if (btn) btn.innerText = '⏸';
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(err => {
                if (btn) btn.innerText = '▶';
                console.error('Voice note playback failed:', err);
                setVoiceStatus("Couldn't play that recording - it may not have saved correctly.");
                setTimeout(() => setVoiceStatus(''), 3000);
            });
        }
    } else {
        audioEl.pause();
        if (btn) btn.innerText = '▶';
    }
}

// --- PHOTOS (inline blocks) ---
// Same idea as voice notes: an image block sits inline in the blocks
// array wherever you drop it, and can be moved/deleted like anything
// else. Photos come from the phone's camera roll (or camera directly,
// on mobile - the file input has no `capture` attribute so iOS/Android
// offer "Photo Library" as well as "Take Photo"). Before saving, every
// image is downscaled + re-encoded as JPEG on a canvas - an iPhone
// screenshot or photo can be several MB straight off the camera roll,
// and since these ride along as base64 inside the same localStorage/
// cloud sync payload as everything else, that would fill up storage
// fast. Capping the longest side and compressing keeps each photo
// small while still looking sharp in the note.
const NOTE_IMAGE_MAX_DIMENSION = 1600;
const NOTE_IMAGE_JPEG_QUALITY = 0.75;

function triggerPhotoUpload() {
    if (!currentNoteId) return;
    const input = document.getElementById('note-photo-input');
    if (input) input.click();
}

// Reads a File into a downscaled, JPEG-compressed Blob via canvas.
// Drawing the source image onto a canvas at a capped size does the
// resize; re-exporting as JPEG (instead of keeping PNG) is what
// actually shrinks screenshots down, since PNG doesn't compress
// photographic/screenshot content nearly as well. Resolves a Blob
// (not a data URL) since that's what Storage upload needs directly -
// callers on the guest/offline fallback path convert it via
// blobToDataUrl instead.
function compressImageFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                let { width, height } = img;
                if (width > NOTE_IMAGE_MAX_DIMENSION || height > NOTE_IMAGE_MAX_DIMENSION) {
                    const scale = NOTE_IMAGE_MAX_DIMENSION / Math.max(width, height);
                    width = Math.round(width * scale);
                    height = Math.round(height * scale);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                canvas.toBlob(
                    (blob) => blob ? resolve(blob) : reject(new Error('Could not compress that image.')),
                    'image/jpeg',
                    NOTE_IMAGE_JPEG_QUALITY
                );
            };
            img.onerror = () => reject(new Error('Could not read that image.'));
            img.src = reader.result;
        };
        reader.onerror = () => reject(new Error('Could not read that file.'));
        reader.readAsDataURL(file);
    });
}

// Handles one or more files chosen from the picker - drops each one in
// as an image block, in order, right after wherever the cursor last
// was (same placement logic as voice notes), then resets the input so
// picking the exact same file again still fires a change event.
function handlePhotoFilesSelected(event) {
    const files = Array.from(event.target.files || []).filter(f => f.type.startsWith('image/'));
    event.target.value = '';
    addPhotoFilesToCurrentNote(files);
}

// Shared by the file picker and the Ctrl+V paste handler below - both
// end up with a list of image Files/Blobs that need compressing and
// dropping into the note one after another.
async function addPhotoFilesToCurrentNote(files) {
    if (!files.length || !currentNoteId) return;

    const btn = document.getElementById('notes-photo-btn');
    if (btn) { btn.classList.add('uploading'); btn.disabled = true; }
    setVoiceStatus(files.length > 1 ? 'Adding photos…' : 'Adding photo…');

    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) { if (btn) { btn.classList.remove('uploading'); btn.disabled = false; } return; }

    let usedFallback = false;
    let lastUploadError = null;
    try {
        for (const file of files) {
            const blob = await compressImageFile(file);
            const uploaded = await uploadNoteMediaBlob(blob, 'jpg');
            if (uploaded.url) {
                insertImageBlockAfterFocus(note, uploaded.url, uploaded.path);
            } else {
                // Guest (no account) or the upload failed - fall back to
                // storing it locally exactly like before, rather than
                // losing the photo outright.
                usedFallback = true;
                if (uploaded.error) lastUploadError = uploaded.error;
                const dataUrl = await blobToDataUrl(blob);
                insertImageBlockAfterFocus(note, dataUrl, null);
            }
        }
        if (usedFallback && currentUser) {
            // Logged in but the upload still failed - shows the actual
            // reason now (lastUploadError), not just a generic guess, so
            // this is immediately diagnosable if it happens again rather
            // than needing a full re-investigation. This photo will
            // still auto-migrate to Storage next time uploads do work
            // (see migrateBase64MediaToStorage).
            setVoiceStatus(t('sync.voiceSavedLocalOnly', { reason: lastUploadError || 'cloud upload failed' }));
        } else if (usedFallback) {
            // Guest (no account) - there's genuinely nowhere to upload
            // to yet, so this is expected, not an error.
            setVoiceStatus(files.length > 1 ? t('sync.photosSavedGuest') : t('sync.photoSavedGuest'));
        } else {
            setVoiceStatus(files.length > 1 ? t('sync.photosSavedCloud') : t('sync.photoSavedCloud'));
        }
    } catch (err) {
        setVoiceStatus("Couldn't add that photo - try a different one.");
    } finally {
        if (btn) { btn.classList.remove('uploading'); btn.disabled = false; }
        setTimeout(() => setVoiceStatus(''), usedFallback ? 4000 : 1500);
    }
}

// Lets you paste a screenshot straight into a note with Ctrl+V (or
// Cmd+V) - e.g. a Windows "Win+Shift+S" snip or a Mac screenshot still
// sitting on the clipboard. Only kicks in when a note is actually open
// and the clipboard contains an image; otherwise a normal text paste
// goes through untouched.
document.addEventListener('paste', (e) => {
    if (!currentNoteId) return;
    const editor = document.getElementById('notes-editor');
    if (!editor || editor.style.display === 'none') return;

    const items = (e.clipboardData || window.clipboardData) ? (e.clipboardData || window.clipboardData).items : null;
    if (!items) return;

    const imageFiles = [];
    for (const item of items) {
        if (item.kind === 'file' && item.type && item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) imageFiles.push(file);
        }
    }
    if (!imageFiles.length) return; // no image on the clipboard - let normal text paste happen

    e.preventDefault();
    addPhotoFilesToCurrentNote(imageFiles);
});

// Drops the photo right after whichever block the cursor was last in
// (or at the end), mirroring insertAudioBlockAfterFocus - and, same as
// a voice note, opens a fresh empty text block right after it and
// focuses that. That does two things: gives you somewhere to
// immediately keep typing (no more dead click below the photo), and
// keeps lastFocusedBlockId pointing at that new text block, so the
// *next* thing you add (typed text or another photo) lands after it
// instead of always piling up in the same spot.
// Inserts a full-width divider line - the toolbar button version of
// typing a row of dashes to separate ideas, which is common enough to
// deserve one click. This actually splits the focused text block AT
// THE CURSOR when there's a live text selection to split (see
// splitFocusedTextBlockForInsert below) - previously it only ever
// landed after the WHOLE focused block, which for a single running
// text block (the common case: one note, several paragraphs, no
// separate blocks yet) looked exactly like "it always goes to the
// bottom" the moment the cursor wasn't already at the very end.
function insertDividerBlock() {
    if (!currentNoteId) return;
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    pushNotesUndoSnapshot();
    ensureNoteBlocks(note);

    const dividerBlock = { id: genBlockId(), type: 'divider' };
    const { insertAt, focusBlockId: splitFocusId } = splitFocusedTextBlockForInsert(note);

    note.blocks.splice(insertAt, 0, dividerBlock);

    let focusBlockId = splitFocusId;
    if (!focusBlockId) {
        // Cursor was at the very end (or nothing was focused) - same as
        // before, drop a fresh empty block right after to keep typing in.
        const newTextBlock = { id: genBlockId(), type: 'text', content: '' };
        note.blocks.splice(insertAt + 1, 0, newTextBlock);
        focusBlockId = newTextBlock.id;
    }
    lastFocusedBlockId = focusBlockId;

    renderNoteBlocks(note);
    scheduleNoteSave(note);
    renderNotesList();

    const newTa = document.querySelector(`.note-text-block[data-block-id="${focusBlockId}"]`);
    if (newTa) {
        newTa.focus({ preventScroll: true });
        if (splitFocusId) newTa.setSelectionRange(0, 0); // land at the start of the text that used to continue right here
    }
}

// Shared by anything inserted via the toolbar (divider today; photos/
// voice notes could use this too) that wants to land exactly at the
// cursor instead of always after the whole focused block. When the
// focused block is a text block AND its textarea actually has focus
// with a live caret position that's strictly inside its content, the
// block is split into two right there - the "before" half keeps the
// original block, the "after" half becomes a new block, and whatever
// gets inserted goes between them. Otherwise (cursor at the very
// start/end, a non-text block focused, or nothing focused) this just
// returns the plain "insert after the focused block" position, exactly
// like before.
function splitFocusedTextBlockForInsert(note) {
    ensureNoteBlocks(note);
    if (!lastFocusedBlockId) return { insertAt: note.blocks.length, focusBlockId: null };

    const idx = note.blocks.findIndex(b => b.id === lastFocusedBlockId);
    if (idx === -1) return { insertAt: note.blocks.length, focusBlockId: null };

    const block = note.blocks[idx];
    if (block.type !== 'text') return { insertAt: idx + 1, focusBlockId: null };

    const ta = document.querySelector(`.note-text-block[data-block-id="${block.id}"]`);
    if (!ta || document.activeElement !== ta || typeof ta.selectionStart !== 'number') {
        return { insertAt: idx + 1, focusBlockId: null };
    }

    const pos = ta.selectionStart;
    const content = block.content || '';
    if (pos <= 0 || pos >= content.length) {
        // Cursor already at the very start or end - nothing meaningful to
        // split, insert before/after this block same as always.
        return { insertAt: pos <= 0 ? idx : idx + 1, focusBlockId: null };
    }

    const parts = richSplitBlock(block, pos); // #84 keeps formatting on both sides
    richSetBlock(block, parts.before);
    const afterBlock = { id: genBlockId(), type: 'text', content: '' };
    richSetBlock(afterBlock, parts.after);
    note.blocks.splice(idx + 1, 0, afterBlock);
    return { insertAt: idx + 1, focusBlockId: afterBlock.id };
}

function buildDividerBlockEl(block) {
    const wrap = document.createElement('div');
    wrap.className = 'note-divider-block';
    wrap.dataset.blockId = block.id;
    if (isBlockSelected(block.id)) wrap.classList.add('block-selected');
    wrap.innerHTML = `<div class="note-divider-line"></div>`;
    wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        selectBlock(block.id, { extend: e.shiftKey });
    });
    return wrap;
}

function insertImageBlockAfterFocus(note, dataUrl, storagePath) {
    ensureNoteBlocks(note);

    const imageBlock = { id: genBlockId(), type: 'image', imageData: dataUrl, storagePath: storagePath || null, caption: '', createdAt: Date.now() };
    if (placeMediaAtCaret(note, imageBlock, lastCaretInfo)) return;
    const newTextBlock = { id: genBlockId(), type: 'text', content: '' };

    let insertAt = note.blocks.length;
    if (lastFocusedBlockId) {
        const idx = note.blocks.findIndex(b => b.id === lastFocusedBlockId);
        if (idx !== -1) insertAt = idx + 1;
    }

    note.blocks.splice(insertAt, 0, imageBlock, newTextBlock);
    lastFocusedBlockId = newTextBlock.id;

    renderNoteBlocks(note);
    scheduleNoteSave(note);
    renderNotesList();

    const newTa = document.querySelector(`.note-text-block[data-block-id="${newTextBlock.id}"]`);
    if (newTa) newTa.focus({ preventScroll: true });
}

// Lets a block be re-selected as the insertion point without typing in
// it - used by the audio label and photo caption inputs, which don't
// have their own text-block focus listener the way textareas do.
function setLastFocusedBlock(blockId) {
    lastFocusedBlockId = blockId;
}

const NOTE_IMAGE_MIN_WIDTH_PX = 120;

// Called when a note photo's <img> fails to load - instead of the
// browser's default silent broken-image icon (which gives zero
// information about WHY), this shows a clear message plus the actual
// URL that failed, so the difference between "this link expired" and
// "the storage bucket/permissions broke" is actually visible instead of
// a mystery.
function handleNoteImageError(imgEl) {
    if (imgEl.dataset.errorHandled) return; // guard against onerror firing repeatedly
    imgEl.dataset.errorHandled = 'true';
    const failedUrl = imgEl.src;
    const wrap = imgEl.closest('.note-image-thumb-wrap');
    if (!wrap) return;
    wrap.innerHTML = `
        <div class="note-image-broken">
            <div class="note-image-broken-icon">⚠️</div>
            <div class="note-image-broken-text">This photo couldn't load.</div>
            <div class="note-image-broken-url" title="${escapeHtml(failedUrl)}">${escapeHtml(failedUrl.length > 60 ? failedUrl.slice(0, 60) + '…' : failedUrl)}</div>
        </div>`;
}

function buildImageBlockEl(block) {
    const wrap = document.createElement('div');
    wrap.className = 'note-image-block';
    wrap.dataset.blockId = block.id;
    if (isBlockSelected(block.id)) wrap.classList.add('block-selected');
    // "Text next to photo": the photo sits on the left and the text after it
    // flows beside it. Its size is then a % of the note's width.
    // Optional text that belongs to the photo (a caption), below it or next
    // to it. No text = the photo stands alone.
    const showCaption = !!((block.caption && block.caption.trim()) || block._editingCaption);
    const captionSide = block.captionPos === 'side';
    wrap.classList.toggle('cap-side', showCaption && captionSide);
    const captionHtml = showCaption
        ? `<textarea class="note-image-caption" rows="1" placeholder="Text for this photo…" oninput="handleImageCaption('${block.id}', this)" onblur="finishImageCaption('${block.id}', this)">${escapeHtml(block.caption || '')}</textarea>`
        : '';

    // the photo's size (when resized) is a % of the note's width
    const figureStyle = block.widthPercent ? ` style="width:${block.widthPercent}%;"` : '';

    // Just the photo - no bordered "card" around it, no caption field,
    // no separate row of buttons underneath. A click selects it (a thin
    // outline shows that, drawn on the photo itself rather than a
    // surrounding box); Delete/Backspace removes it and Ctrl+C copies
    // the actual image to the system clipboard while it's selected (see
    // the keydown handler and copyImageBlockToClipboard below). Dragging
    // from near the image's own edge/corner resizes it - see
    // attachImageResizeHandlers - so there's no separate handle icon
    // sitting on top of the photo either.
    //
    // The ⋮ menu in the corner is the mobile-reachable version of all of
    // that - Ctrl+C and Delete-key don't exist on a phone, so without it
    // there was no touch-friendly way to delete, copy, or reorder a
    // photo at all.
    wrap.innerHTML = `
        <div class="note-image-figure${block.widthPercent ? ' sized' : ''}"${figureStyle}>
        <div class="note-image-thumb-wrap${block.widthPercent ? ' sized' : ''}">
            <img class="note-image-thumb" src="${block.imageData}" alt="Note photo" onerror="handleNoteImageError(this)">
            <button type="button" class="note-drag-grip note-image-grip" title="Drag to move" aria-label="Drag to move">⠿</button>
        <div class="note-image-block-menu-wrap">
            <button type="button" class="note-image-menu-btn" title="Photo options">⋮</button>
            <div class="note-image-menu-panel">
                <button type="button" class="note-image-menu-item" data-action="copy">📋 ${t('notes.imageMenuCopy')}</button>
                <button type="button" class="note-image-menu-item" data-action="cut">✂️ ${t('notes.imageMenuCut')}</button>
                <button type="button" class="note-image-menu-item" data-action="whatsapp">💬 ${t('notes.imageMenuWhatsApp')}</button>
                <button type="button" class="note-image-menu-item" data-action="up">↑ ${t('notes.imageMenuMoveUp')}</button>
                <button type="button" class="note-image-menu-item" data-action="down">↓ ${t('notes.imageMenuMoveDown')}</button>
                ${showCaption
                    ? `<button type="button" class="note-image-menu-item" data-action="caption">✏️ Edit text</button>
                       <button type="button" class="note-image-menu-item" data-action="captionpos">${captionSide ? '⬇ Text below photo' : '↔ Text next to photo'}</button>`
                    : `<button type="button" class="note-image-menu-item" data-action="caption-below">✏️ Add text below</button>
                       <button type="button" class="note-image-menu-item" data-action="caption-side">✏️ Add text next to it</button>`}
                <div class="note-image-menu-divider"></div>
                <button type="button" class="note-image-menu-item note-image-menu-danger" data-action="delete">🗑️ ${t('notes.imageMenuDelete')}</button>
            </div>
        </div>
        </div>
        ${captionSide ? '' : captionHtml}
        </div>
        ${captionSide ? captionHtml : ''}
    `;
    const capEl = wrap.querySelector('.note-image-caption');
    if (capEl) requestAnimationFrame(() => {
        autoGrowAudioMemo(capEl);
        if (block._editingCaption) { capEl.focus({ preventScroll: true }); block._editingCaption = false; }
    });

    const thumbWrap = wrap.querySelector('.note-image-thumb-wrap');
    const img = wrap.querySelector('.note-image-thumb');
    attachImageResizeHandlers(img, thumbWrap, block);
    // No browser "drag the picture" (it showed a shaded copy and could drop
    // the photo's web address into the text) - moving is done by holding.
    img.draggable = false;
    img.addEventListener('dragstart', (e) => e.preventDefault());
    // Move it: drag the ⠿ grip, click-and-drag the photo with a mouse, or
    // press and hold it with a finger (the resize edge keeps resizing)
    enableHoldToMoveBlock(wrap, thumbWrap, block, (t, e) => {
        if (t.closest('.note-drag-grip')) return false;
        if (t.closest('.note-image-block-menu-wrap')) return true;
        const r = img.getBoundingClientRect();
        return (r.right - e.clientX) <= NOTE_IMAGE_RESIZE_EDGE_PX || (r.bottom - e.clientY) <= NOTE_IMAGE_RESIZE_EDGE_PX;
    });

    img.addEventListener('click', (e) => {
        e.stopPropagation();
        selectBlock(block.id, { extend: e.shiftKey });
    });
    img.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openPhotoLightbox(block.id);
    });

    const menuWrap = wrap.querySelector('.note-image-block-menu-wrap');
    const menuBtn = wrap.querySelector('.note-image-menu-btn');
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const opening = !menuWrap.classList.contains('open');
        closeAllImageBlockMenus();
        menuWrap.classList.toggle('open', opening);
    });
    wrap.querySelectorAll('.note-image-menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            menuWrap.classList.remove('open');
            handleImageBlockMenuAction(item.dataset.action, block);
        });
    });

    return wrap;
}

// Only one photo's menu open at a time, and closes on any click
// elsewhere - same convention as every other dropdown in the app
// (category manager, board project manager, notebook filter).
function closeAllImageBlockMenus() {
    document.querySelectorAll('.note-image-block-menu-wrap.open').forEach(el => el.classList.remove('open'));
}
document.addEventListener('click', (e) => {
    if (!e.target.closest('.note-image-block-menu-wrap')) closeAllImageBlockMenus();
});

// Text that belongs to a photo (caption)
function editImageCaption(block) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    block._editingCaption = true; // show the box (even empty) and focus it
    renderNoteBlocks(note);
}
function toggleImageCaptionPos(block) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    block.captionPos = block.captionPos === 'side' ? 'below' : 'side';
    scheduleNoteSave(note);
    renderNoteBlocks(note);
}
function handleImageCaption(blockId, el) {
    autoGrowAudioMemo(el);
    const note = notesData.find(n => n.id === currentNoteId);
    const block = note && note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.caption = el.value;
    scheduleNoteSave(note);
}
// Left empty: remove the box so the photo stands alone again
function finishImageCaption(blockId, el) {
    if (el.value.trim()) return;
    const note = notesData.find(n => n.id === currentNoteId);
    const block = note && note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.caption = '';
    setTimeout(() => renderNoteBlocks(note), 0);
}

// (older option, no longer in the menu) photo floating left with text beside it
function toggleImageTextWrap(block) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    block.wrap = !block.wrap;
    if (block.wrap && (!block.widthPercent || block.widthPercent > 60)) block.widthPercent = 40; // leave room for the text
    scheduleNoteSave(note);
    renderNoteBlocks(note);
}

function handleImageBlockMenuAction(action, block) {
    if (action === 'copy') copyImageBlockToClipboard(block);
    else if (action === 'cut') cutImageBlock(block);
    else if (action === 'whatsapp') shareImageBlockToWhatsApp(block);
    else if (action === 'up') moveBlock(block.id, -1);
    else if (action === 'down') moveBlock(block.id, 1);
    else if (action === 'caption') editImageCaption(block);
    else if (action === 'caption-below') { block.captionPos = 'below'; editImageCaption(block); }
    else if (action === 'caption-side') { block.captionPos = 'side'; editImageCaption(block); }
    else if (action === 'captionpos') toggleImageCaptionPos(block);
    else if (action === 'delete') deleteNoteBlock(block.id);
}

// Copies the photo to the clipboard, then removes it - the standard
// "cut" contract (unlike Delete, this doesn't ask for confirmation
// first: choosing Cut from the menu is already the deliberate action,
// the same way Ctrl+X never asks "are you sure?" in any other editor).
// Still goes through Trash rather than vanishing outright, so it's
// recoverable there for 30 days like any other deleted block.
async function cutImageBlock(block) {
    await copyImageBlockToClipboard(block);
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const stillThere = note.blocks.find(b => b.id === block.id);
    if (!stillThere) return;
    pushNotesUndoSnapshot();
    pushToTrash({ type: 'block', data: JSON.parse(JSON.stringify(stillThere)), noteId: note.id, noteTitle: note.title || 'Untitled note' });
    note.blocks = note.blocks.filter(b => b.id !== block.id);
    if (note.blocks.length === 0) note.blocks.push({ id: genBlockId(), type: 'text', content: '' });
    renderNoteBlocks(note);
    scheduleNoteSave(note);
    renderNotesList();
}

// Hands the actual photo bytes to the OS share sheet so WhatsApp (or
// whatever the person picks) receives the real image, not just a text
// link - a wa.me link can't carry image data, so that's not an option
// here the way it is for sharing a note's plain text.
async function shareImageBlockToWhatsApp(block) {
    try {
        const resp = await fetch(block.imageData);
        const blob = await resp.blob();
        const file = new File([blob], 'photo.jpg', { type: blob.type || 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: 'Photo' });
            return;
        }
    } catch (err) {
        if (err && err.name === 'AbortError') return; // person cancelled the share sheet - not an error
    }
    // No Web Share support for files on this browser (or it failed) -
    // opening the photo directly is the most reliable fallback, since it
    // can be saved or shared manually from there.
    window.open(block.imageData, '_blank');
    setVoiceStatus("This browser can't attach photos directly - opened it in a new tab so you can save and share it from there.");
    setTimeout(() => setVoiceStatus(''), 4000);
}

// Drag-to-resize: grabbing near the photo's own right/bottom edge (no
// separate handle element to hunt for) scales its width - height
// follows automatically since the image keeps its aspect ratio -
// between a small minimum and the full width of the note pane. Uses
// Pointer Events so the same code handles mouse drags on desktop and
// finger drags on mobile. A plain click anywhere else on the photo
// still falls through to the normal select/open-lightbox handlers
// above, since the pointerdown listener here only acts (and only
// preventDefaults/stops the event) when the pointer actually started
// near an edge.
const NOTE_IMAGE_RESIZE_EDGE_PX = 18;

function attachImageResizeHandlers(img, thumbWrap, block) {
    let startX = 0;
    let startWidthPx = 0;
    let containerWidthPx = 0;
    let dragging = false;

    function isNearResizeEdge(e) {
        const rect = img.getBoundingClientRect();
        const nearRight = (rect.right - e.clientX) <= NOTE_IMAGE_RESIZE_EDGE_PX;
        const nearBottom = (rect.bottom - e.clientY) <= NOTE_IMAGE_RESIZE_EDGE_PX;
        return nearRight || nearBottom;
    }

    const blockEl = () => thumbWrap.closest('.note-image-block');
    const isWrapMode = () => true; // size relative to the whole note width
    const sizeTarget = () => thumbWrap.closest('.note-image-figure') || thumbWrap;

    function onPointerMove(e) {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const newWidthPx = Math.max(NOTE_IMAGE_MIN_WIDTH_PX, Math.min(startWidthPx + dx, containerWidthPx));
        sizeTarget().style.width = newWidthPx + 'px';
    }

    function onPointerUp() {
        if (!dragging) return;
        dragging = false;
        img.style.cursor = '';
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerup', onPointerUp);

        const finalWidthPx = sizeTarget().getBoundingClientRect().width;
        const sideCaption = !!(blockEl() && blockEl().classList.contains('cap-side'));
        const maxPct = sideCaption ? 75 : 100; // text next to it: keep room for the text
        const percent = Math.round(Math.max(15, Math.min(maxPct, (finalWidthPx / containerWidthPx) * 100)));
        block.widthPercent = percent;
        sizeTarget().style.width = percent + '%';

        const note = notesData.find(n => n.id === currentNoteId);
        if (note) scheduleNoteSave(note);
    }

    // Hover feedback so the resizable edge is discoverable without a
    // visible handle graphic sitting on the photo.
    img.addEventListener('pointermove', (e) => {
        if (dragging) return;
        img.style.cursor = isNearResizeEdge(e) ? 'nwse-resize' : 'pointer';
    });
    img.addEventListener('pointerleave', () => {
        if (!dragging) img.style.cursor = '';
    });

    img.addEventListener('pointerdown', (e) => {
        if (!isNearResizeEdge(e)) return; // not near the edge - let it act as a normal click (select/open)
        e.preventDefault();
        e.stopPropagation();
        dragging = true;
        startX = e.clientX;
        startWidthPx = sizeTarget().getBoundingClientRect().width;
        thumbWrap.classList.add('sized'); // the picture itself follows the new size
        sizeTarget().classList.add('sized');
        containerWidthPx = blockEl().getBoundingClientRect().width;
        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);
    });
}

// Puts the actual image bytes on the system clipboard (not just an
// internal reference) when a single selected photo is copied with
// Ctrl/Cmd+C - so it can be pasted straight into another app exactly
// like copying any other image, the same way copying it back into this
// note (or a different one) works for free too, since Ctrl+V here
// already knows how to turn a pasted image into a block (see the
// 'paste' listener below). Re-encodes through a canvas to PNG first,
// since clipboard image writes aren't reliably supported as JPEG
// across browsers even though photos are stored as JPEG to keep their
// file size down.
async function copyImageBlockToClipboard(block) {
    if (!navigator.clipboard || !window.ClipboardItem) {
        setVoiceStatus("Copying photos isn't supported in this browser.");
        setTimeout(() => setVoiceStatus(''), 2500);
        return;
    }
    const pngBlobPromise = (async () => {
        const resp = await fetch(block.imageData);
        const blob = await resp.blob();
        const bitmap = await createImageBitmap(blob);
        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        canvas.getContext('2d').drawImage(bitmap, 0, 0);
        return await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    })();

    try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlobPromise })]);
        setVoiceStatus('Photo copied - paste it anywhere.');
        setTimeout(() => setVoiceStatus(''), 1800);
    } catch (err) {
        setVoiceStatus("Couldn't copy that photo.");
        setTimeout(() => setVoiceStatus(''), 2000);
    }
}

// Full-screen preview: tapping the thumbnail opens the photo at full
// size over a dark backdrop; tapping the backdrop, the ✕, or Escape
// closes it again.
function openPhotoLightbox(blockId) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const block = note.blocks.find(b => b.id === blockId);
    if (!block || block.type !== 'image') return;

    const overlay = document.getElementById('photo-lightbox');
    const img = document.getElementById('photo-lightbox-img');
    if (!overlay || !img) return;
    img.src = block.imageData;
    overlay.style.display = 'flex';
}

function closePhotoLightbox(event) {
    // Ignore clicks on the image itself so tapping the photo doesn't close it.
    if (event && event.target && event.target.id === 'photo-lightbox-img') return;
    const overlay = document.getElementById('photo-lightbox');
    if (overlay) overlay.style.display = 'none';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePhotoLightbox();
});

function handleBlockTextEdited(blockId, value) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const block = note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.content = value;
    scheduleNoteSave(note);
}

// Backspace-at-start-of-block merge - see the keydown listener in
// buildTextBlockEl for why this exists. Only merges into another TEXT
// block right before it; if the previous block is a photo, voice note,
// or divider, Backspace at position 0 does nothing instead (there's
// nothing sensible to merge text into), same as a normal editor
// refusing to delete past the start of the document.
function mergeTextBlockIntoPrevious(blockId) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const idx = note.blocks.findIndex(b => b.id === blockId);
    if (idx <= 0) return;
    const prevBlock = note.blocks[idx - 1];
    if (prevBlock.type !== 'text') return;
    const currentBlock = note.blocks[idx];

    const mergePoint = (prevBlock.content || '').length;
    richSetBlock(prevBlock, richJoin(prevBlock, currentBlock)); // #84 keeps formatting
    note.blocks.splice(idx, 1);
    scheduleNoteSave(note);
    renderNoteBlocks(note);

    requestAnimationFrame(() => {
        const ta = document.querySelector(`.note-text-block[data-block-id="${prevBlock.id}"]`);
        if (ta) {
            ta.focus({ preventScroll: true });
            ta.selectionStart = ta.selectionEnd = mergePoint;
            autoGrowTextarea(ta);
        }
    });
}

function handleAudioLabelEdited(blockId, value) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const block = note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.label = value;
    scheduleNoteSave(note);
}

// Voice note numbers are permanent: given once (new recordings get the
// next number in that note) and never changed by moving or deleting.
// Older voice notes without a number get one, in their current order.
function nextVoiceNumber(note) {
    return (note.blocks || []).reduce((m, b) => (b.type === 'audio' && b.voiceNo > m ? b.voiceNo : m), 0) + 1;
}
function assignVoiceNumbers(note) {
    let next = nextVoiceNumber(note);
    (note.blocks || []).forEach(b => { if (b.type === 'audio' && !b.voiceNo) b.voiceNo = next++; });
}

// --- MARKERS on a voice note: pinpoint moments (e.g. "something at 0:26")
// Stored as block.markers = [{ t: seconds, label }], sorted by time.
function audioLengthOf(block) {
    const el = document.getElementById(`audio-${block.id}`);
    if (el && isFinite(el.duration) && el.duration > 0) return el.duration;
    return block.duration || 0;
}
function findCurrentAudioBlock(blockId) {
    const note = notesData.find(n => n.id === currentNoteId);
    return note ? { note, block: note.blocks.find(b => b.id === blockId) } : {};
}
function addAudioMarker(blockId) {
    const { note, block } = findCurrentAudioBlock(blockId);
    if (!block) return;
    const el = document.getElementById(`audio-${blockId}`);
    const t = el ? Math.round((el.currentTime || 0) * 10) / 10 : 0;
    block.markers = (block.markers || []).filter(m => Math.abs(m.t - t) >= 0.5); // no duplicates at the same spot
    block.markers.push({ t, label: '' });
    block.markers.sort((a, b) => a.t - b.t);
    scheduleNoteSave(note);
    const wrap = document.querySelector(`.note-audio-block[data-block-id="${blockId}"]`);
    if (wrap) renderAudioMarkers(wrap, block, t);
    if (navigator.vibrate) navigator.vibrate(15);
}
function removeAudioMarker(blockId, index) {
    const { note, block } = findCurrentAudioBlock(blockId);
    if (!block || !block.markers) return;
    block.markers.splice(index, 1);
    scheduleNoteSave(note);
    const wrap = document.querySelector(`.note-audio-block[data-block-id="${blockId}"]`);
    if (wrap) renderAudioMarkers(wrap, block);
}
function jumpToAudioMarker(blockId, t) {
    const el = document.getElementById(`audio-${blockId}`);
    if (!el) return;
    el.currentTime = t;
    const seek = document.getElementById(`seek-${blockId}`);
    if (seek) seek.value = t;
    if (el.paused) toggleAudioBlockPlay(blockId);
}
function handleAudioMarkerLabel(blockId, index, value) {
    const { note, block } = findCurrentAudioBlock(blockId);
    if (!block || !block.markers || !block.markers[index]) return;
    block.markers[index].label = value;
    scheduleNoteSave(note);
}
function renderAudioMarkers(wrap, block, focusT) {
    const list = wrap.querySelector('.note-audio-markers');
    const ticks = wrap.querySelector('.note-audio-marker-ticks');
    const markers = block.markers || [];
    const len = audioLengthOf(block);
    if (ticks) {
        ticks.innerHTML = len > 0 ? markers.map(m => `<span class="note-audio-tick" style="left:${Math.min(100, (m.t / len) * 100)}%"></span>`).join('') : '';
    }
    if (!list) return;
    list.innerHTML = markers.map((m, i) => `
        <div class="note-audio-marker">
            <button type="button" class="note-audio-marker-time" onclick="jumpToAudioMarker('${block.id}', ${m.t})" title="Play from here">📍 ${formatAudioDuration(m.t)}</button>
            <input type="text" class="note-audio-marker-label" value="${escapeHtml(m.label || '')}" placeholder="What happens here?" oninput="handleAudioMarkerLabel('${block.id}', ${i}, this.value)">
            <button type="button" class="note-audio-marker-del" onclick="removeAudioMarker('${block.id}', ${i})" title="Remove marker" aria-label="Remove marker">×</button>
        </div>`).join('');
    if (typeof focusT === 'number') {
        const idx = markers.findIndex(m => m.t === focusT);
        const input = idx >= 0 ? list.querySelectorAll('.note-audio-marker-label')[idx] : null;
        if (input && window.matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true }); // computer: ready to type; phone: don't pop the keyboard
    }
}

// Text written next to a photo
function handleImageSideText(blockId, el) {
    autoGrowAudioMemo(el);
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const block = note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.sideText = el.value;
    scheduleNoteSave(note);
}

// The short note written under a voice note ("good for the chorus")
function handleAudioMemoEdited(blockId, el) {
    autoGrowAudioMemo(el);
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const block = note.blocks.find(b => b.id === blockId);
    if (!block) return;
    block.memo = el.value;
    scheduleNoteSave(note);
}
function autoGrowAudioMemo(el) {
    el.style.height = 'auto';
    if (el.scrollHeight > 0) el.style.height = el.scrollHeight + 'px';
}

// Swaps a block with its neighbor in the array - the "move it around"
// control for repositioning a recording (or a paragraph) relative to
// what's next to it. Works the same for text and audio blocks.
function moveBlock(blockId, direction) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const idx = note.blocks.findIndex(b => b.id === blockId);
    const newIdx = idx + direction;
    if (idx === -1 || newIdx < 0 || newIdx >= note.blocks.length) return;

    [note.blocks[idx], note.blocks[newIdx]] = [note.blocks[newIdx], note.blocks[idx]];
    renderNoteBlocks(note);
    scheduleNoteSave(note);
}

// Renamed from the old deleteBlock(blockId) - it was accidentally sharing
// its name with the calendar's deleteBlock(dateKey, index) above, and since
// function declarations later in the file win, this one was silently
// shadowing that one everywhere the calendar tried to delete a block.
//
// Now a thin wrapper around the unified block-selection system above
// (selectBlock + deleteSelectedBlocks) - selects just this one block and
// deletes it, so every existing call site (the text/audio blocks' own
// persistent delete buttons) keeps working exactly as before, unchanged.
function deleteNoteBlock(blockId) {
    selectedBlockIds = [blockId];
    return deleteSelectedBlocks();
}

// Belt-and-suspenders: don't leave the mic hot if the tab closes mid-recording.
window.addEventListener('beforeunload', () => {
    stopNoteRecordingIfActive();
    releaseNoteRecordingStreamForGood();
});

// "+ New" makes a blank note, drops it at the top of the list, selects
// it, and focuses the title field - no category prompt, no confirm step.
// You just start typing and it's saved a moment later.
function createNote() {
    const notebook = (activeNotebookFilter && activeNotebookFilter !== NO_NOTEBOOK) ? activeNotebookFilter : '';
    // Auto-title new notes inside a notebook as "Notebook N" (Coding 1,
    // Coding 2, ...) so notes in a group are pre-organized without typing
    // - still just a starting title, fully editable like any other.
    let title = '';
    if (notebook) {
        const countInNotebook = notesData.filter(n => n.notebook === notebook).length;
        title = `${notebook} ${countInNotebook + 1}`;
    }

    const note = {
        id: 'note_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        title,
        category: '',
        notebook,
        blocks: [{ id: genBlockId(), type: 'text', content: '' }],
        createdAt: Date.now(),
        updatedAt: Date.now()
    };

    notesData.unshift(note);
    saveNotesData();
    selectNote(note.id);

    const titleInput = document.getElementById('note-title-input');
    if (titleInput) {
        titleInput.focus();
        titleInput.select();
    }
}

function saveNotebooks() {
    localStorage.setItem('notesNotebooks', JSON.stringify(notesNotebooks));
}

// Renders the notebook picker dropdown: "All Notes" plus every notebook
// that's ever been created, kept in sync with activeNotebookFilter.
function renderNotebookSelector() {
    const datalist = document.getElementById('notebook-list');
    if (datalist) {
        datalist.innerHTML = notesNotebooks.map(nb => `<option value="${escapeHtml(nb)}"></option>`).join('');
    }

    const panel = document.getElementById('notebook-filter-panel');
    if (panel) {
        const items = [{ value: '', label: t('notes.allNotesOption') }]
            .concat(notesNotebooks.map(nb => ({ value: nb, label: nb })));
        panel.innerHTML = items.map(item => `
            <button type="button" class="${item.value === activeNotebookFilter ? 'active' : ''}" onclick="handleNotebookFilterChange('${item.value.replace(/'/g, "\\'")}'); closeNotebookFilterDropdown();">${escapeHtml(item.label)}</button>
        `).join('');
    }

    const delBtn = document.getElementById('notebook-del-menu-item');
    if (delBtn) delBtn.style.display = (activeNotebookFilter && activeNotebookFilter !== NO_NOTEBOOK) ? 'flex' : 'none';
}

// The "Notebooks" trigger button + the panel it opens - a plain click
// showing every notebook, instead of a native <select> with its own
// dropdown arrow.
function toggleNotebookFilterDropdown() {
    const panel = document.getElementById('notebook-filter-panel');
    const trigger = document.getElementById('notebook-filter-trigger');
    if (!panel) return;
    const opening = !panel.classList.contains('open');
    panel.classList.toggle('open', opening);
    if (trigger) trigger.classList.toggle('open', opening);
}
function closeNotebookFilterDropdown() {
    document.getElementById('notebook-filter-panel')?.classList.remove('open');
    document.getElementById('notebook-filter-trigger')?.classList.remove('open');
}
document.addEventListener('click', (e) => {
    const panel = document.getElementById('notebook-filter-panel');
    const trigger = document.getElementById('notebook-filter-trigger');
    if (!panel || !panel.classList.contains('open')) return;
    if (!panel.contains(e.target) && e.target !== trigger) closeNotebookFilterDropdown();
});

function handleNotebookFilterChange(value) {
    activeNotebookFilter = value;
    localStorage.setItem('activeNotebookFilter', activeNotebookFilter);
    renderNotesList();
    renderNotebookSelector(); // refresh which item shows as active in the panel
}

// Prompts for a new notebook name (e.g. "Coding") and switches the list to
// it. Notes created while it's active get auto-numbered into it.
function toggleNewNotebookInput(forceState) {
    const row = document.getElementById('new-notebook-row');
    const input = document.getElementById('new-notebook-input');
    if (!row) return;
    const opening = forceState !== undefined ? forceState : row.style.display === 'none';
    row.style.display = opening ? 'flex' : 'none';
    if (opening && input) {
        input.value = '';
        input.focus();
    }
}

function submitNewNotebook() {
    const input = document.getElementById('new-notebook-input');
    if (!input) return;
    const trimmed = input.value.trim();
    if (!trimmed) {
        toggleNewNotebookInput(false);
        return;
    }

    if (!notesNotebooks.includes(trimmed)) {
        notesNotebooks.push(trimmed);
        saveNotebooks();
    }

    activeNotebookFilter = trimmed;
    localStorage.setItem('activeNotebookFilter', activeNotebookFilter);
    notesBrowseMode = 'notes';
    toggleNewNotebookInput(false);
    renderNotebookSelector();
    renderNotesList();
}

// Deletes a notebook grouping itself (not the notes in it - they just lose
// their notebook tag and fall back into "All Notes").
async function deleteCurrentNotebook() {
    if (!activeNotebookFilter || activeNotebookFilter === NO_NOTEBOOK) return;
    const ok = await showConfirmDialog(`Delete the notebook "${activeNotebookFilter}"? Notes inside it will stay, just ungrouped.`);
    if (!ok) return;

    const removed = activeNotebookFilter;
    notesNotebooks = notesNotebooks.filter(nb => nb !== removed);
    notesData.forEach(n => { if (n.notebook === removed) n.notebook = ''; });
    saveNotebooks();
    saveNotesData();

    activeNotebookFilter = '';
    localStorage.setItem('activeNotebookFilter', '');
    renderNotebookSelector();
    renderNotesList();
}

function handleNotesSearch(value) {
    notesSearchQuery = (value || '').trim().toLowerCase();
    if (notesSearchQuery) notesListVisible = true; // searching = show the results
    renderNotesList();
}

// The note list itself is collapsed by default (see notesListVisible)
// so opening the Notes tab doesn't necessarily dump the full list on
// screen every time - press "Show Notes" to reveal it, remembered
// across sessions via localStorage the same way notesSortMode is.
let notesListVisible = false; // closed when Nabu opens - tap the "All notes" header (or a notebook / search) to open it
function toggleNotesListVisible() {
    notesListVisible = !notesListVisible;
    applyNotesListVisibility();
    renderNotesListLabel();
}
function openNotesList() {
    if (notesListVisible) return;
    notesListVisible = true;
    applyNotesListVisibility();
    renderNotesListLabel();
}
// The "▸ ALL NOTES (55)" header above the list doubles as its open/close button
function renderNotesListLabel(count) {
    const listLabel = document.getElementById('notes-list-label');
    if (!listLabel) return;
    if (typeof count === 'number') listLabel.dataset.count = count;
    const name = activeNotebookFilter === NO_NOTEBOOK ? noNotebookLabel() : activeNotebookFilter ? t('notes.notesInLabel', { name: activeNotebookFilter }) : t('notes.allNotesOption');
    const n = listLabel.dataset.count;
    listLabel.innerHTML = `<span class="notes-list-chevron">${notesListVisible ? '▾' : '▸'}</span> ${escapeHtml(name)}${n !== undefined ? ` <span class="notes-list-count">(${n})</span>` : ''}`;
    listLabel.classList.add('notes-list-label-toggle');
    listLabel.setAttribute('role', 'button');
    listLabel.title = notesListVisible ? 'Hide the notes' : 'Show the notes';
    if (!listLabel._toggleBound) {
        listLabel._toggleBound = true;
        listLabel.addEventListener('click', toggleNotesListVisible);
    }
}
function applyNotesListVisibility() {
    const list = document.getElementById('notes-list');
    const btn = document.getElementById('notes-show-toggle-btn');
    if (list) list.style.display = notesListVisible ? '' : 'none';
    if (btn) {
        btn.classList.toggle('open', notesListVisible);
        const label = btn.querySelector('span[data-i18n]');
        if (label) {
            label.setAttribute('data-i18n', notesListVisible ? 'notes.hideNotes' : 'notes.showNotes');
            label.textContent = t(notesListVisible ? 'notes.hideNotes' : 'notes.showNotes');
        }
    }
}

function toggleNotesBrowseMode() {
    notesBrowseMode = notesBrowseMode === 'notebooks' ? 'notes' : 'notebooks';
    updateNotesBrowseModeLabel();
    renderNotesList();
}

// The old Notes | Notebooks switch is gone - the sidebar now always
// shows the notebook list ("All notes" + each notebook) above the notes,
// so there's no separate mode to keep in sync. Kept as a no-op-ish
// helper because other code still calls it.
function updateNotesBrowseModeLabel() {
    notesBrowseMode = 'notes';
}

// Kept for compatibility with older calls: 'notes' = show all notes.
function setNotesMode(mode) {
    if (mode === 'notes') {
        activeNotebookFilter = '';
        localStorage.setItem('activeNotebookFilter', '');
    }
    notesBrowseMode = 'notes';
    renderNotesList();
    renderNotebookSelector();
}

// Kept for compatibility - the sidebar's "+ New note" calls createNote()
// directly now, and "+ New notebook" has its own link.
function handleNotesAddClick() {
    createNote();
}

function selectNotebookFilter(nb) {
    notesListVisible = true; // picking a notebook = you want to see its notes
    activeNotebookFilter = nb || '';
    localStorage.setItem('activeNotebookFilter', activeNotebookFilter);
    renderNotesList();
    renderNotebookSelector();
}

// The folder-style notebook list at the top of the sidebar: "All notes"
// first, then every notebook, each with its note count. The selected one
// is highlighted, so you always know which notes you're looking at.
function renderNotebooksSidebar() {
    const wrap = document.getElementById('notes-notebooks-list');
    if (!wrap) return;
    // If the remembered notebook was deleted (or came from another
    // device), fall back to "All notes" instead of an empty list.
    if (activeNotebookFilter && activeNotebookFilter !== NO_NOTEBOOK && !notesNotebooks.includes(activeNotebookFilter)) {
        activeNotebookFilter = '';
        localStorage.setItem('activeNotebookFilter', '');
    }
    const rows = [{ value: '', label: t('notes.allNotesOption'), count: notesData.length, color: null },
                  { value: NO_NOTEBOOK, label: noNotebookLabel(), count: notesData.filter(n => !n.notebook).length, color: null }]
        .concat([...notesNotebooks].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true })).map((nb, i) => ({ // A-Z, numbered
            value: nb,
            label: `${i + 1}. ${nb}`,
            count: notesData.filter(n => n.notebook === nb).length,
            color: getNoteColor(nb)
        })));
    wrap.innerHTML = '';
    rows.forEach(row => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'notes-notebook-row' + (row.value === activeNotebookFilter ? ' active' : '');
        const icon = row.value === NO_NOTEBOOK
            ? `<span class="notes-notebook-dot notes-notebook-dot-none"></span>`
            : row.value
            ? `<span class="notes-notebook-dot" style="background:${row.color};"></span>`
            : `<svg class="notes-notebook-all-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>`;
        btn.innerHTML = `${icon}<span class="notes-notebook-name">${escapeHtml(row.label)}</span><span class="notes-notebook-count">${row.count}</span>`;
        btn.addEventListener('click', () => selectNotebookFilter(row.value));
        // Drop a note onto a notebook to move it there (desktop drag).
        btn.addEventListener('dragover', (e) => {
            if (!draggedNoteId) return;
            e.preventDefault();
            btn.classList.add('note-drop-target');
        });
        btn.addEventListener('dragleave', () => btn.classList.remove('note-drop-target'));
        btn.addEventListener('drop', (e) => {
            e.preventDefault();
            btn.classList.remove('note-drop-target');
            const note = notesData.find(n => n.id === draggedNoteId);
            draggedNoteId = null;
            const target = row.value === NO_NOTEBOOK ? '' : row.value;
            if (!note || (note.notebook || '') === target) return;
            note.notebook = target;
            note.updatedAt = Date.now();
            saveNotesData();
            if (note.id === currentNoteId) {
                const nbInput = document.getElementById('note-category-input');
                if (nbInput) nbInput.value = target;
            }
            renderNotesList();
        });
        wrap.appendChild(btn);
    });
}

// Small sort menu opened from the ⇅ icon inside the search box.
function toggleNotesSortMenu(e) {
    if (e) e.stopPropagation();
    document.getElementById('notes-sort-menu')?.classList.toggle('open');
}
function closeNotesSortMenu() {
    document.getElementById('notes-sort-menu')?.classList.remove('open');
}
document.addEventListener('click', (e) => {
    const menu = document.getElementById('notes-sort-menu');
    if (menu && menu.classList.contains('open') && !menu.contains(e.target)) closeNotesSortMenu();
});

function renderNotesList() {
    const list = document.getElementById('notes-list');
    const badge = document.getElementById('notes-count-badge');
    if (!list) return;

    applyNotesListVisibility();
    updateNotesBrowseModeLabel();
    document.getElementById('notes-sort-alpha-btn')?.classList.toggle('active', notesSortMode === 'alpha');
    document.getElementById('notes-sort-custom-btn')?.classList.toggle('active', notesSortMode === 'custom');

    if (badge) badge.innerText = notesData.length;

    renderNotebooksSidebar();
    renderNotesListLabel();
    document.getElementById('notes-sort-btn')?.classList.toggle('sorted-alpha', notesSortMode === 'alpha');

    let visibleNotes = notesData;
    if (activeNotebookFilter === NO_NOTEBOOK) {
        visibleNotes = visibleNotes.filter(n => !n.notebook);
    } else if (activeNotebookFilter) {
        visibleNotes = visibleNotes.filter(n => n.notebook === activeNotebookFilter);
    }
    if (notesSearchQuery) {
        visibleNotes = visibleNotes.filter(n => {
            const title = (n.title || '').toLowerCase();
            if (title.includes(notesSearchQuery)) return true;
            if (getNotePreviewText(n).toLowerCase().includes(notesSearchQuery)) return true;
            // also the notes written on voice notes ("chorus", "verse"...)
            return (n.blocks || []).some(b => b.type === 'audio' && ((b.memo || '') + ' ' + (b.label || '') + ' ' + (b.markers || []).map(m => m.label || '').join(' ')).toLowerCase().includes(notesSearchQuery));
        });
    }
    // Automatic order:
    //  - inside a notebook: by number/title (1, 2, 3 ... 10 - real number order)
    //  - All notes: most recently used first (opened or edited)
    if (activeNotebookFilter && activeNotebookFilter !== NO_NOTEBOOK) {
        // #76 newest first: highest number at the top, the first one at the bottom
        visibleNotes = [...visibleNotes].sort((a, b) =>
            (b.title || 'Untitled note').localeCompare(a.title || 'Untitled note', undefined, { sensitivity: 'base', numeric: true })
            || ((b.createdAt || 0) - (a.createdAt || 0))
        );
    } else {
        const opened = getNotesLastOpenedMap();
        const used = (n) => Math.max(n.updatedAt || 0, opened[n.id] || 0);
        visibleNotes = [...visibleNotes].sort((a, b) => used(b) - used(a));
    }
    notesLastVisible = visibleNotes; // #104 the cards view shows these same notes
    const lastOpenedId = (() => { try { return localStorage.getItem('lastOpenedNoteId'); } catch (_) { return null; } })();
    const openedMapForList = getNotesLastOpenedMap(); // #77

    if (badge) badge.innerText = visibleNotes.length;
    renderNotesListLabel(visibleNotes.length);

    // Refreshing the list must never move the page (it's rebuilt after
    // pasting a photo, saving, etc.): keep its height while rebuilding
    // and restore the exact scroll position.
    const listKeepPage = window.scrollY;
    const listScroller = (typeof findScrollParent === 'function') ? findScrollParent(list) : null;
    const listKeepInner = listScroller ? listScroller.scrollTop : 0;
    const listKeepOwn = list.scrollTop;
    list.style.minHeight = list.offsetHeight + 'px';
    const restoreListScroll = () => {
        if (window.scrollY !== listKeepPage) window.scrollTo(0, listKeepPage);
        if (listScroller && listScroller.scrollTop !== listKeepInner) listScroller.scrollTop = listKeepInner;
        if (list.scrollTop !== listKeepOwn) list.scrollTop = listKeepOwn;
    };
    setTimeout(() => { list.style.minHeight = ''; }, 0);

    list.innerHTML = '';

    if (visibleNotes.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'notes-empty-msg';
        if (notesData.length === 0) {
            empty.innerText = t('notes.emptyNoNotes');
        } else if (notesSearchQuery) {
            empty.innerText = t('notes.emptySearch');
        } else {
            empty.innerText = t('notes.emptyNotebook');
        }
        list.appendChild(empty);
        return;
    }

    // Dragging to reorder only makes unambiguous sense when the list
    // shown IS notesData's own order, unfiltered and unsorted -
    // otherwise "drop it here" wouldn't map cleanly back onto where it
    // actually belongs in the underlying array.
    const canDragReorder = false; // the order is automatic now (see above)

    visibleNotes.forEach(note => {
        const item = document.createElement('div');
        item.className = 'note-list-item';
        const emptyNote = isNoteEmpty(note); // #108
        if (emptyNote) item.classList.add('note-is-empty');
        if (note.id === currentNoteId) item.classList.add('active');
        if (note.id === lastOpenedId) item.classList.add('last-opened');

        // The "miniature" (this row) picks up the note's custom page
        // color as a soft tint + matching border, same as the full page.
        // Falls back to the category color when no page color is set.
        if (note.color) {
            item.style.borderLeftColor = note.color;
            item.style.background = `color-mix(in srgb, ${note.color} 16%, var(--card-bg))`;
        } else {
            item.style.borderLeftColor = getNoteColor(note.notebook);
        }

        const dateLabel = new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        // #77 when this note was last opened (date + hour)
        const openedAt = (openedMapForList || {})[note.id];
        const openedLabel = openedAt ? new Date(openedAt).toLocaleString(currentLang === 'es' ? 'es' : undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
        const voiceCount = getNoteVoiceCount(note);
        const voiceBadge = voiceCount > 0
            ? `<div class="note-list-item-voice-badge">🎙️ ${voiceCount} voice note${voiceCount > 1 ? 's' : ''}</div>`
            : '';
        const photoCount = getNoteImageCount(note);
        const photoBadge = photoCount > 0
            ? `<div class="note-list-item-photo-badge">📷 ${photoCount} photo${photoCount > 1 ? 's' : ''}</div>`
            : '';

        // Notebook now lives here on the miniature instead of as a field
        // inside the open note (desktop still also shows the field in the
        // open note) - tap it to move the note to a different notebook
        // without having to open it first. Used to point at note.category
        // (colored/autocompleted the same as the calendar's own activity
        // categories, which never made sense for a note) - now reflects
        // which actual notebook the note belongs to.
        const notebookColor = getNoteColor(note.notebook);
        const notebookLabel = note.notebook ? escapeHtml(note.notebook) : '+ notebook';
        const categoryBadge = `<button type="button" class="note-list-item-category${note.notebook ? '' : ' note-list-item-category-empty'}" style="color:${notebookColor}; border-color:${notebookColor};" onclick="event.stopPropagation(); openNoteNotebookPicker('${note.id}')" title="Set notebook">${notebookLabel}</button>`;

        item.innerHTML = `
            <div class="note-list-item-title">${formatNoteListTitle(note.title)}</div>
            ${note.id === lastOpenedId ? `<div class="note-list-item-last-opened">${currentLang === 'es' ? 'Última abierta' : 'Last opened'}</div>` : ''}
            ${openedLabel ? `<div class="note-list-item-opened-at">👁 ${currentLang === 'es' ? 'Abierta' : 'Opened'} ${escapeHtml(openedLabel)}</div>` : ''}
            ${emptyNote ? `<div class="note-empty-row"><span class="note-empty-tag">${currentLang === 'es' ? 'Vacía' : 'Empty'}</span><button type="button" class="note-empty-del" title="${currentLang === 'es' ? 'Mover a la papelera' : 'Move to Trash'}" onclick="event.stopPropagation(); deleteNoteFromGrid('${note.id}')">🗑 ${currentLang === 'es' ? 'Borrar' : 'Delete'}</button></div>` : ''}
            <div class="note-list-item-preview">${escapeHtml(getNotePreviewText(note))}</div>
            ${voiceBadge}
            ${photoBadge}
            <div class="note-list-item-footer">
                ${categoryBadge}
                <div class="note-list-item-date">${dateLabel}</div>
            </div>
        `;

        item.addEventListener('click', () => selectNote(note.id));

        // Always draggable, so a note can be dropped onto a notebook in
        // the list above (see renderNotebooksSidebar). Reordering by
        // dropping onto another note still only works when canDragReorder.
        item.draggable = true;
        item.addEventListener('dragstart', (e) => {
            draggedNoteId = note.id;
            item.classList.add('dragging');
            if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = 'move';
                try { e.dataTransfer.setData('text/plain', note.id); } catch (_) {}
            }
        });
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            draggedNoteId = null;
            document.querySelectorAll('#notes-section .note-drop-target').forEach(el => el.classList.remove('note-drop-target'));
        });
        if (canDragReorder) {
            item.addEventListener('dragover', (e) => {
                if (!draggedNoteId || draggedNoteId === note.id) return;
                e.preventDefault();
                item.classList.add('note-drop-target');
            });
            item.addEventListener('dragleave', () => {
                item.classList.remove('note-drop-target');
            });
            item.addEventListener('drop', (e) => {
                e.preventDefault();
                item.classList.remove('note-drop-target');
                if (!draggedNoteId || draggedNoteId === note.id) return;
                reorderNote(draggedNoteId, note.id);
                draggedNoteId = null;
            });
        }

        list.appendChild(item);
    });
    restoreListScroll();
}

function handleNotesSortChange(value) {
    notesSortMode = value;
    localStorage.setItem('notesSortMode', value);
    renderNotesList();
}

// Moves a note to sit right where another one was dropped on, in
// notesData's own underlying order - only reachable while "My order"
// is selected and the list isn't filtered/searched (see
// canDragReorder above), so the indices always line up 1:1 with what's
// on screen.
function reorderNote(sourceId, targetId) {
    const fromIdx = notesData.findIndex(n => n.id === sourceId);
    const toIdx = notesData.findIndex(n => n.id === targetId);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;
    const [moved] = notesData.splice(fromIdx, 1);
    notesData.splice(toIdx, 0, moved);
    saveNotesData();
    renderNotesList();
}

// Opens the notebook-picker modal for a given note - a proper dropdown of
// existing notebooks (plus a field to create a new one) instead of a
// plain prompt() asking you to remember/retype a name exactly.
let notebookPickerNoteId = null;
function openNoteNotebookPicker(noteId) {
    const note = notesData.find(n => n.id === noteId);
    if (!note) return;
    notebookPickerNoteId = noteId;

    const select = document.getElementById('notebook-picker-select');
    const newInput = document.getElementById('notebook-picker-new-input');
    if (select) {
        select.innerHTML = '<option value="">No notebook</option>' +
            notesNotebooks.map(nb => `<option value="${escapeHtml(nb)}">${escapeHtml(nb)}</option>`).join('');
        select.value = notesNotebooks.includes(note.notebook) ? note.notebook : '';
    }
    if (newInput) newInput.value = '';

    const modal = document.getElementById('notebook-picker-modal');
    if (modal) modal.style.display = 'flex';
}

function closeNotebookPickerModal() {
    notebookPickerNoteId = null;
    const modal = document.getElementById('notebook-picker-modal');
    if (modal) modal.style.display = 'none';
}

function saveNotebookPickerModal() {
    const note = notesData.find(n => n.id === notebookPickerNoteId);
    if (!note) { closeNotebookPickerModal(); return; }

    const select = document.getElementById('notebook-picker-select');
    const newInput = document.getElementById('notebook-picker-new-input');
    const newName = newInput ? newInput.value.trim() : '';
    const chosen = newName || (select ? select.value : '');

    if (newName && !notesNotebooks.includes(newName)) {
        notesNotebooks.push(newName);
        saveNotebooks();
        renderNotebookSelector();
    }

    note.notebook = chosen;
    note.updatedAt = Date.now();

    if (note.id === currentNoteId) {
        const catInput = document.getElementById('note-category-input');
        if (catInput) catInput.value = note.notebook || '';
    }

    saveNotesData();
    renderNotesList();
    closeNotebookPickerModal();
}

// Loads a note into the right-hand editing pane. Flushes any pending
// autosave from whichever note was open before, so switching notes right
// after typing never loses the last few keystrokes.
// List display only (the real title is unchanged): a title ending in a
// number, like "2026 Freestyle Day 3", shows the number first -
// "3 – 2026 Freestyle Day" - so long names never hide which one it is.
// When each note was last opened on this device (for "most recently used first")
function getNotesLastOpenedMap() {
    try { return JSON.parse(localStorage.getItem('notesLastOpenedAt') || '{}') || {}; } catch (_) { return {}; }
}

function formatNoteListTitle(title) {
    if (!title) return 'Untitled note';
    const m = title.match(/^(.*\S)[\s\-–#]+(\d+)$/);
    if (!m) return escapeHtml(title);
    return `<span class="note-list-item-num">${m[2]}</span> – ${escapeHtml(m[1])}`;
}

function selectNote(id) {
    flushNoteSave();
    // Only actually stop a recording if this is a genuine switch to a
    // DIFFERENT note. This same function gets called with the note
    // that's already open every time the 20-second cloud sync below
    // refreshes it (applyCloudSnapshot re-populates the open note from
    // the fresh copy rather than closing it) - that used to stop-and-save
    // whatever was recording every single time, which is the actual
    // reason a voice note could get cut off anywhere from a couple of
    // seconds to ~20 seconds in, at an inconsistent point each time
    // depending on exactly when in that 20-second cycle you hit record.
    if (id !== currentNoteId) {
        stopNoteRecordingIfActive(); // release the mic if we were mid-recording on a different note
    }

    const note = notesData.find(n => n.id === id);
    if (!note) return;
    currentNoteId = id;
    try {
        localStorage.setItem('lastOpenedNoteId', id);
        const opened = getNotesLastOpenedMap();
        opened[id] = Date.now();
        localStorage.setItem('notesLastOpenedAt', JSON.stringify(opened));
    } catch (_) {}
    lastFocusedBlockId = null;
    updateGlobalUndoBtn(); // now that currentNoteId changed, the floating undo/redo should reflect THIS note's history, not whatever was active before

    document.getElementById('note-title-input').value = note.title || '';
    autoGrowNoteTitle();
    requestAnimationFrame(autoGrowNoteTitle); // again once the editor is visible
    document.getElementById('note-category-input').value = note.notebook || '';
    const createdLabel = document.getElementById('note-created-label');
    if (createdLabel) {
        const created = note.createdAt ? new Date(note.createdAt) : null;
        createdLabel.textContent = created && !isNaN(created) ? 'Created ' + created.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    }
    renderNoteBlocks(note);

    const indicator = document.getElementById('note-saved-indicator');
    if (indicator) indicator.classList.remove('visible');

    const emptyState = document.getElementById('notes-empty-state');
    const editor = document.getElementById('notes-editor');
    if (emptyState) emptyState.style.display = 'none';
    if (editor) editor.style.display = 'flex';

    applyNotePageColor(note);
    renderNoteColorSwatches();
    setVoiceStatus('');

    setMobileNotesView('detail'); // no-op on desktop; on phone, switches from the list to this note

    renderNotesList(); // re-render so the clicked item picks up '.active'
}

function flushNoteSave() {
    // A brand-new notebook name typed in the inline field only used to
    // get registered on blur/Enter (commitNoteNotebook via onchange) -
    // fine on desktop, but several mobile navigation paths (like the
    // "←" back button) swap views without ever firing a real blur, so
    // the name stuck to that one note but never made it into the master
    // notebooks list. flushNoteSave runs on every one of those "leaving
    // the note" paths already, so committing it here catches all of
    // them.
    commitNoteNotebook();
    if (noteSaveDebounceTimer) {
        clearTimeout(noteSaveDebounceTimer);
        noteSaveDebounceTimer = null;
        saveNotesData();
    }
    flushCloudSync();
}

// Autosaves the title/category the moment they change; block edits
// (typing in a text block, recording, moving, deleting) go through
// scheduleNoteSave directly. There's no Save button on purpose - write
// something and it stays, delete something and it stays deleted.
function handleNoteEdited() {
    if (!currentNoteId) return;
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;

    note.title = document.getElementById('note-title-input').value;
    note.notebook = document.getElementById('note-category-input').value.trim();

    scheduleNoteSave(note);
}

// Registers a newly-typed notebook name into the master list (the one
// the notebook filter dropdown and every note's own Notebook field
// autocomplete from) once you're actually done typing it - on blur or
// Enter, not on every keystroke. Registering on every keystroke (the
// old behavior) meant typing a brand-new name like "Coding" letter by
// letter silently added "C", "Co", "Cod"... as separate half-typed
// notebooks along the way, which is why the notebook list looked like
// it wasn't working right.
// The title box wraps onto extra lines instead of cutting long names
// off, so "Freestyle Day 1" vs "Freestyle Day 2" is always readable.
function autoGrowNoteTitle() {
    const t = document.getElementById('note-title-input');
    if (!t) return;
    t.style.height = 'auto';
    if (t.scrollHeight > 0) t.style.height = `${t.scrollHeight}px`; // 0 = not on screen yet; leave it auto
}
window.addEventListener('resize', autoGrowNoteTitle);

// Menu option (used on phone, where the notebook box next to the title
// is hidden): type the notebook name to move the open note there.
function moveCurrentNoteToNotebook() {
    if (!currentNoteId) { alert('Open a note first.'); return; }
    const input = document.getElementById('note-category-input');
    if (!input) return;
    const choices = notesNotebooks.length ? `\n\nYour notebooks: ${notesNotebooks.join(', ')}` : '';
    const answer = prompt(`Move this note to which notebook? (leave empty for none)${choices}`, input.value || '');
    if (answer === null) return; // cancelled
    input.value = answer.trim();
    handleNoteEdited();
    commitNoteNotebook();
}

function commitNoteNotebook() {
    if (!currentNoteId) return;
    const input = document.getElementById('note-category-input');
    const notebookValue = input ? input.value.trim() : '';
    if (notebookValue && !notesNotebooks.includes(notebookValue)) {
        notesNotebooks.push(notebookValue);
        saveNotebooks();
        renderNotebookSelector();
    }
}

// Shared debounced save used by every kind of edit (title, category, any
// block) so we're not hitting localStorage/cloud sync on every keystroke.
function scheduleNoteSave(note) {
    note.updatedAt = Date.now();

    const indicator = document.getElementById('note-saved-indicator');
    if (indicator) {
        indicator.innerText = 'Saving…';
        indicator.classList.add('visible');
    }

    clearTimeout(noteSaveDebounceTimer);
    noteSaveDebounceTimer = setTimeout(() => {
        saveNotesData();
        noteSaveDebounceTimer = null;
        renderNotesList(); // keeps the sidebar's title/preview/date live while staying selected
        if (indicator) {
            indicator.innerText = 'Saved';
            setTimeout(() => indicator.classList.remove('visible'), 1200);
        }
    }, 500);
}

async function deleteCurrentNote() {
    if (!currentNoteId) return;
    const ok = await showConfirmDialog('Move this note to Trash? You can restore it for 30 days.');
    if (!ok) return;

    stopNoteRecordingIfActive();
    pushNotesUndoSnapshot();
    const deletedNote = notesData.find(n => n.id === currentNoteId);
    if (deletedNote) {
        if (deletedNote.blocks) deletedNote.blocks.forEach(b => { if (b.type === 'audio') releaseAudioObjectUrl(b.id); });
        // Media is NOT deleted here anymore - the whole note (and its
        // photos/voice notes) moves to Trash intact, only actually
        // removed from Storage on permanent delete or after 30 days.
        pushToTrash({ type: 'note', data: JSON.parse(JSON.stringify(deletedNote)), noteTitle: deletedNote.title || 'Untitled note' });
    }
    notesData = notesData.filter(n => n.id !== currentNoteId);
    saveNotesData();
    currentNoteId = null;

    const emptyState = document.getElementById('notes-empty-state');
    const editor = document.getElementById('notes-editor');
    if (editor) editor.style.display = 'none';
    if (emptyState) emptyState.style.display = 'flex';

    applyNotePageColor(null);
    setMobileNotesView('list'); // no-op on desktop; on phone, nothing left to show in the detail pane
    renderNotesList();
}

// Belt-and-suspenders: if the tab is closed/refreshed while an autosave
// is still pending (within the 500ms debounce window), flush it so the
// last few keystrokes aren't lost.
window.addEventListener('beforeunload', flushNoteSave);

// --- SUPABASE AUTH & DATA SYNC ---

let currentUser = null;
let currentAccessToken = null; // kept in sync in handleAuthSession - needed synchronously by emergencySaveOnExit below, which can't await an async getSession() call during page unload
let isLoadingCloudData = false; // guards against re-uploading data while we're mid-download
let cloudSyncTimer = null;
let cloudDirty = false; // true when this device has edits that haven't been pushed to the cloud with Save yet
let lastLocalSaveAt = 0; // Date.now() of our own last successful cloud save - used to ignore the realtime echo of our own writes, see subscribeToRealtimeSync() below
let realtimeChannel = null;

// Bundles everything worth syncing into one payload for the `app_data` column.
function buildSyncPayload() {
    return { timeData, backlogItems, categoryGoals, customCategoryColors, notesData, notesNotebooks, boardProjects, trashedItems, manualCategories, hiddenCategories, stepProjects, habits, habitLog, studyMaps };
}

// Debounced cloud save — called from every existing local save function so
// nothing new has to remember to sync; it just piggybacks on saves that
// already happen. `immediate` skips the debounce (used for the one-time
// "upload my existing device data" migration).
// --- TWO SAVE MODES ---
// Notes: MANUAL. They only go to the cloud when you press Save (or
//   Ctrl/Cmd+S). Until then they're kept on this device, with a backup
//   that survives page reloads (see writeUnsavedNotesBackup).
// Everything else (calendar, log, backlog, Kanban, goals, categories):
//   AUTOMATIC, a couple of seconds after each change.
// The automatic save sends the notes exactly as they were at the last
// cloud load/save (notesCloudSnapshot), so it never pushes half-written
// notes and never overwrites the cloud's notes with anything else.
let notesCloudSnapshot = null;   // { notesData, notesNotebooks, trashedItems } as last loaded from / saved to the cloud
let notesCloudDirty = false;     // notes changed on this device but not saved with Save yet
const AUTO_SAVE_DELAY_MS = 2500;

function takeNotesCloudSnapshot(source) {
    notesCloudSnapshot = JSON.parse(JSON.stringify({
        notesData: source.notesData || [],
        notesNotebooks: source.notesNotebooks || [],
        trashedItems: source.trashedItems || []
    }));
}

function buildAutoSavePayload() {
    if (!notesCloudSnapshot) return null; // cloud never loaded on this device - not safe to auto-save
    const payload = buildSyncPayload();
    payload.notesData = notesCloudSnapshot.notesData;
    payload.notesNotebooks = notesCloudSnapshot.notesNotebooks;
    payload.trashedItems = notesCloudSnapshot.trashedItems;
    return payload;
}

function refreshCloudDirtyFlag() {
    cloudDirty = notesCloudDirty || !!cloudSyncTimer;
}

async function runAutoSaveNow() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = null;
    if (!currentUser || isLoadingCloudData || sessionOverridden) { refreshCloudDirtyFlag(); return; }
    const payload = buildAutoSavePayload();
    if (!payload) { refreshCloudDirtyFlag(); return; }
    // Read the cloud's CURRENT notes right before saving and keep them
    // untouched, so an automatic save from this device can never
    // overwrite notes saved from another device in the meantime.
    try {
        const cloud = await loadUserData(currentUser.id);
        if (cloud) {
            payload.notesData = cloud.notesData || [];
            payload.notesNotebooks = cloud.notesNotebooks || [];
            payload.trashedItems = cloud.trashedItems || [];
        }
    } catch (err) {
        console.error('Auto-save skipped - could not read the cloud first:', err.message || err);
        queueCloudSync(); // try again in a moment
        return;
    }
    return saveUserData(currentUser.id, payload, { includesNotes: false });
}

function queueCloudSync(immediate, opts) {
    if (!currentUser || isLoadingCloudData || sessionOverridden) return;

    if (immediate) {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = null;
        return saveUserData(currentUser.id, buildSyncPayload(), { includesNotes: true });
    }

    if (opts && opts.notes) {
        // Notes: manual save only.
        notesCloudDirty = true;
        refreshCloudDirtyFlag();
        return;
    }

    // Everything else: automatic, debounced.
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(runAutoSaveNow, AUTO_SAVE_DELAY_MS);
    refreshCloudDirtyFlag();
}

// Forces any pending debounced cloud save to happen right now instead of
// waiting out its timer. This matters a lot on phones: switching apps,
// locking the screen, or closing the tab commonly freezes JS timers
// immediately, so a normal setTimeout-based save can simply never fire -
// which is exactly what looked like "changes on my phone never reach my
// desktop." Called from visibilitychange/pagehide below.
function flushCloudSync() {
    // Notes stay manual. Only a pending automatic save (calendar, Kanban,
    // etc.) is sent right away instead of waiting out its timer.
    if (cloudSyncTimer) runAutoSaveNow();
}

// Page closing/reloading: a normal fetch gets cut off, so a pending
// automatic save goes out with keepalive instead (notes excluded).
function flushAutoSaveOnExit() {
    if (!cloudSyncTimer) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = null;
    const payload = buildAutoSavePayload();
    if (payload) emergencySaveOnExit(payload);
}

// A save built specifically to survive the page actually closing/
// refreshing, unlike flushCloudSync above. The normal save path
// (saveUserData -> supabase-js's .upsert(), a plain fetch()) routinely
// gets aborted by the browser the instant navigation/unload starts -
// most browsers don't wait for in-flight requests once a page starts
// closing. That's the real explanation for "sometimes it doesn't save
// unless I press the manual Save button" and "refreshing loses the last
// change": the debounced autosave was still in flight (or hadn't even
// started yet) at the exact moment of refresh/close, and got cut off
// with no error and no chance to retry.
//
// `keepalive: true` is the browser API built exactly for this - it
// tells the browser to let this specific request finish even after the
// page starts unloading. It comes with a small trade-off (browsers cap
// keepalive request bodies around 64KB), so this fires ALONGSIDE the
// normal flush below, not instead of it: on a fast connection the
// normal save usually still wins the race and this becomes a no-op
// duplicate (harmless), and on a slow one or a large payload over the
// cap, at least one of the two has a real shot at landing instead of
// neither.
function emergencySaveOnExit(payloadOverride) {
    // CRITICAL: must match queueCloudSync's guard exactly. The app starts
    // blank locally and only fills in with real data once the cloud
    // fetch finishes (isLoadingCloudData tracks that window) - firing a
    // save before that finishes would upload the still-blank local state
    // and overwrite the real data in the cloud with emptiness. This
    // check was missing here (present in queueCloudSync, not here) and
    // is exactly the kind of bug that causes "I logged in and all my
    // data is gone."
    if (!currentUser || !currentAccessToken || isLoadingCloudData || sessionOverridden) return;
    try {
        const payload = payloadOverride || buildSyncPayload();
        const body = JSON.stringify([{ user_id: currentUser.id, app_data: payload }]);
        fetch(`${SUPABASE_URL}/rest/v1/user_data?on_conflict=user_id`, {
            method: 'POST',
            keepalive: true,
            headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${currentAccessToken}`,
                'Prefer': 'resolution=merge-duplicates'
            },
            body
        }).catch(() => {}); // best-effort - nothing more useful to do with an error during unload
    } catch (err) {
        // e.g. payload over the keepalive size cap - non-fatal, the
        // normal flushCloudSync() call alongside this is still in play.
        console.error('Emergency exit save could not be started (non-fatal):', err.message || err);
    }
}

// True for the whole span between clicking a password-reset email link
// and actually setting the new password - updateAuthUI() checks this
// to avoid showing the normal "Logged in as..." view on top of the
// reset form, since the temporary recovery session Supabase attaches
// during this flow otherwise looks just like an ordinary login to the
// rest of the app.
let isPasswordRecoveryFlow = false;

function updateAuthUI(user) {
    const label = document.getElementById('auth-btn-label');
    const guestView = document.getElementById('auth-guest-view');
    const userView = document.getElementById('auth-user-view');
    const userEmail = document.getElementById('auth-user-email');
    const avatar = document.getElementById('user-avatar-circle');

    if (isPasswordRecoveryFlow) {
        if (guestView) guestView.style.display = 'none';
        if (userView) userView.style.display = 'none';
        return;
    }

    if (user) {
        if (label) label.innerText = 'Synced';
        if (guestView) guestView.style.display = 'none';
        if (userView) userView.style.display = 'block';
        if (userEmail) userEmail.innerText = user.email;
        if (avatar) {
            avatar.innerText = (user.email || '?').trim().charAt(0).toUpperCase();
            avatar.classList.add('logged-in');
        }
    } else {
        if (label) label.innerText = 'Account';
        if (guestView) guestView.style.display = 'block';
        if (userView) userView.style.display = 'none';
        if (avatar) avatar.classList.remove('logged-in');
    }
}

// Runs whenever Supabase reports a login, logout, or an existing session
// being restored on page load.
async function handleAuthSession(session) {
    currentUser = session ? session.user : null;
    currentAccessToken = session ? session.access_token : null;
    updateAuthUI(currentUser);
    refreshBetaAccess(); // #88
    if (!currentUser) {
        unsubscribeFromRealtimeSync();
        setProStatus(null);
        // #69 Not logged in: wipe anything painted from the last account.
        // (If this was only a momentary hiccup, the real login event that
        // follows loads the account again.)
        clearScreenForGuest(!hasStoredLogin());
        return;
    }
    refreshProStatus(); // in the background - never delays loading your data

    isLoadingCloudData = true;
    let cloudData;
    try {
        cloudData = await loadUserData(currentUser.id);
    } catch (err) {
        // No signal (or the server didn't answer): show the copy saved on
        // this phone, view-only. isLoadingCloudData stays TRUE on purpose,
        // so nothing can be saved over the real cloud data until we're
        // back online and the page reloads with fresh data.
        const offlineCopy = await readOfflineSnapshot(currentUser.id);
        if (!offlineCopy) throw err;
        applyCloudSnapshot(offlineCopy);
        enterOfflineViewMode();
        return;
    }
    if (cloudData) saveOfflineSnapshot(currentUser.id, cloudData);

    if (cloudData) {
        // This account already has cloud data — it takes over on this device.
        applyCloudSnapshot(cloudData);
    } else {
        // First time this account has ever logged in anywhere — offer to
        // upload whatever's already on this device instead of starting empty.
        const hasLocalData = Object.keys(timeData).length > 0 || backlogItems.length > 0 || notesData.length > 0;
        if (hasLocalData && await showConfirmDialog('We found existing activity data on this device. Upload it to your new account?', { confirmLabel: 'Upload', danger: false })) {
            isLoadingCloudData = false;
            await queueCloudSync(true);
            isLoadingCloudData = true;
        }
    }

    isLoadingCloudData = false;
    subscribeToRealtimeSync();
    claimActiveSession();
}

// --- SINGLE ACTIVE SESSION (WhatsApp-Web style) ---
// Without this, opening the account in two tabs/devices at once is
// dangerous in a very specific way: an old/stale tab that hasn't pulled
// recent changes can still save, and that save wins - silently
// overwriting whatever the OTHER, more current tab had. This closes
// that gap the same way WhatsApp Web does: only one tab is ever the
// "active" one. Opening a new one takes over immediately, and the tab
// that just got displaced is locked out of saving until it explicitly
// says "use here" - so a stale tab can never silently clobber a
// fresher one again.
//
// Piggybacks on the existing Realtime subscription already watching
// this account's user_data row (see subscribeToRealtimeSync below)
// rather than a second channel/table - active_session_id is just
// another column on that same row, so an ordinary update to your real
// data doesn't touch it, and claiming a session doesn't touch your real
// data either.
let mySessionId = null;
let sessionOverridden = false; // true once another tab has taken over - blocks this tab from saving until "Use here instead" is clicked

function generateSessionId() {
    return (crypto.randomUUID ? crypto.randomUUID() : (Date.now() + '-' + Math.random().toString(36).slice(2)));
}

// Claims this tab as the one active session for the account. Called on
// every login/page load (last-opened tab always wins, same as WhatsApp
// Web) and again if you click "Use here instead" after being displaced.
//
// REQUIRES this one-time SQL (Supabase dashboard -> SQL Editor):
//   alter table user_data add column if not exists active_session_id text;
async function claimActiveSession() {
    if (!currentUser) return;
    mySessionId = generateSessionId();
    sessionOverridden = false;
    hideSessionTakeoverOverlay();
    lastLocalSaveAt = Date.now(); // reuses the existing "ignore the echo of our own write" window in the Realtime handler below, so claiming doesn't trigger a needless self-pull
    try {
        await supabaseClient.from('user_data').update({ active_session_id: mySessionId }).eq('user_id', currentUser.id);
    } catch (err) {
        // Almost certainly means the active_session_id column doesn't
        // exist yet (see the SQL above) - fails safe: this tab just
        // won't enforce single-session locking rather than breaking
        // anything else.
        console.error('Could not claim active session (non-fatal - is the active_session_id column set up?):', err);
    }
}

function showSessionTakeoverOverlay() {
    return; // devices no longer lock each other out (saves merge safely)
    sessionOverridden = true;
    const overlay = document.getElementById('session-takeover-overlay');
    if (overlay) overlay.classList.add('visible');
}

function hideSessionTakeoverOverlay() {
    const overlay = document.getElementById('session-takeover-overlay');
    if (overlay) overlay.classList.remove('visible');
}

// "Use here instead" - reclaims the session (displacing whatever tab
// currently holds it) and pulls the truly latest data first, since this
// tab may have been sitting locked-out and stale for a while.
async function useSessionHere() {
    await claimActiveSession();
    await pullLatestCloudData();
    showSaveToast("You're active here now", false);
    setTimeout(() => showSaveToast('', false), 2000);
}

// --- CROSS-DEVICE PUSH SYNC ---
// Without this, one device only ever learns about another device's
// changes when IT does something (tab regains focus, etc.) - so a save
// on the phone could sit there until the desktop tab happened to be
// touched again. This subscribes to Supabase Realtime for this account's
// own row in `user_data`, so the moment any device saves, every other
// open, logged-in tab hears about it within roughly a second and pulls
// it in automatically via the same safe pullLatestCloudData() path used
// for tab-focus resync (which flushes any local pending edits first, so
// it doesn't stomp on something being actively typed on THIS device).
//
// NOTE: this requires Realtime to be turned on for the `user_data` table
// in the Supabase project (Database → Replication) - it's a project
// setting, not something this code can turn on by itself. Without it,
// nothing breaks; devices simply fall back to syncing on tab focus/save,
// same as before.
function subscribeToRealtimeSync() {
    if (!currentUser) return;
    unsubscribeFromRealtimeSync();

    realtimeChannel = supabaseClient
        .channel('user_data_sync_' + currentUser.id)
        .on('postgres_changes', {
            event: 'UPDATE',
            schema: 'public',
            table: 'user_data',
            filter: `user_id=eq.${currentUser.id}`
        }, (payload) => {
            const newRow = payload.new || {};

            // Another tab/device just claimed the active session (opened
            // fresh, or clicked "Use here instead") - this tab is now the
            // stale one. Show the takeover overlay instead of pulling
            // data normally; showSessionTakeoverOverlay() also sets
            // sessionOverridden, which blocks this tab from saving until
            // it explicitly reclaims via useSessionHere().
            // (The old "only one device at a time" lock is off: saves now
            // merge safely, so every device can keep working.)
            if (mySessionId && newRow.active_session_id && newRow.active_session_id !== mySessionId && newRow.app_data === undefined) return;

            // Ignore the echo of our OWN save landing back through
            // Realtime a moment later - otherwise every save would
            // immediately re-trigger a redundant fetch of the data we
            // just wrote. Widened from 2s to 6s: on a slower connection
            // the echo can genuinely take longer than 2s to arrive, and
            // once outside that window this was pulling fresh data (and
            // re-rendering the whole page) moments after you'd already
            // resumed typing - which is what a mobile keyboard rapidly
            // dismissing and reappearing while typing actually was.
            if (Date.now() - lastLocalSaveAt < 6000) return;
            // Never change what's on screen by itself - just say so.
            if (!isActivelyTypingSomewhere() && !noteRecordingIsActive) {
                showSaveToast('Saved from another device - reload to see it', false);
            }
        })
        .subscribe();
}

function unsubscribeFromRealtimeSync() {
    if (realtimeChannel) {
        supabaseClient.removeChannel(realtimeChannel);
        realtimeChannel = null;
    }
}

// Overwrites in-memory + local state with a cloud snapshot and re-renders
// everything. Shared by the initial login/page-load path and by
// pullLatestCloudData (tab-resume re-sync) below.
function applyCloudSnapshot(cloudData) {
    syncBase = deepCopy(cloudData); // what the cloud had - used to tell what THIS device changes later
    // Never let a cloud copy wipe notes that were edited on this device
    // but not saved yet: merge in the backup (survives reloads) and the
    // notes currently in memory, keeping whichever copy is newer.
    let recoveredNotesCount = 0;
    takeNotesCloudSnapshot(cloudData); // what the cloud really has, before merging local notes in
    if (currentUser) {
        let localNotes = [];
        let backupNotebooks = [];
        try {
            const raw = localStorage.getItem(notesBackupKey());
            if (raw) {
                const backup = JSON.parse(raw);
                localNotes = backup.notes || [];
                backupNotebooks = backup.notebooks || [];
            }
        } catch (_) {}
        if (notesCloudDirty) localNotes = localNotes.concat(notesData);
        if (localNotes.length) {
            const result = mergeNewerLocalNotes(cloudData.notesData, localNotes);
            recoveredNotesCount = result.changedCount;
            if (recoveredNotesCount > 0) {
                cloudData = Object.assign({}, cloudData, {
                    notesData: result.notes,
                    notesNotebooks: [...new Set([...(cloudData.notesNotebooks || []), ...backupNotebooks])]
                });
            }
        }
    }

    timeData = cloudData.timeData || {};
    backlogItems = cloudData.backlogItems || [];
    categoryGoals = cloudData.categoryGoals || {};
    customCategoryColors = cloudData.customCategoryColors || {};
    notesData = cloudData.notesData || [];
    notesNotebooks = cloudData.notesNotebooks || [];
    boardProjects = cloudData.boardProjects || [];
    stepProjects = cloudData.stepProjects || []; // #139
    studyMaps = mpUnion(studyMaps, cloudData.studyMaps || []); // #214 keeps maps saved here but not yet in the cloud
    habits = cloudData.habits || []; habitLog = cloudData.habitLog || {}; // #164
    trashedItems = cloudData.trashedItems || [];
    // manualCategories previously only lived in localStorage (this is
    // the first version that syncs it to the cloud too) - merge rather
    // than overwrite, so anyone who already added categories locally
    // before this update doesn't lose them the moment cloud data (which
    // won't have them yet) loads in.
    const localManualCategories = JSON.parse(localStorage.getItem('manualCategories') || '[]');
    manualCategories = [...new Set([...localManualCategories, ...(cloudData.manualCategories || [])])];
    hiddenCategories = cloudData.hiddenCategories || [];

    localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
    localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
    localStorage.setItem('categoryGoals', JSON.stringify(categoryGoals));
    localStorage.setItem('customCategoryColors', JSON.stringify(customCategoryColors));
    localStorage.setItem('notesData', JSON.stringify(notesData));
    localStorage.setItem('notesNotebooks', JSON.stringify(notesNotebooks));
    localStorage.setItem('boardProjects', JSON.stringify(boardProjects));
    localStorage.setItem('stepProjects', JSON.stringify(stepProjects));
    localStorage.setItem('studyMaps', JSON.stringify(studyMaps));
    localStorage.setItem('habits', JSON.stringify(habits)); localStorage.setItem('habitLog', JSON.stringify(habitLog));
    localStorage.setItem('trashedItems', JSON.stringify(trashedItems));
    localStorage.setItem('manualCategories', JSON.stringify(manualCategories));
    localStorage.setItem('hiddenCategories', JSON.stringify(hiddenCategories));

    // Refreshes the instant-load cache (see hydrateInstantlyFromLastKnownCache
    // near the bottom of this file) so the NEXT time this same account
    // opens the app, it can paint immediately with what's current as of
    // right now, instead of last time's snapshot.
    if (currentUser) {
        try {
            localStorage.setItem('lastCloudUserId', currentUser.id);
            localStorage.setItem('cloudCache_' + currentUser.id, JSON.stringify({
                timeData, backlogItems, categoryGoals, customCategoryColors,
                notesData, notesNotebooks, boardProjects, trashedItems, hiddenCategories
            }));
        } catch (err) {
            // Quota exceeded or similar - non-fatal, this cache is purely
            // an optimization; the real cloud data is what actually
            // matters and is unaffected.
            console.error('Could not refresh instant-load cache (non-fatal):', err);
        }
    }

    if (currentUser) {
        if (recoveredNotesCount > 0) {
            // Recovered notes aren't in the cloud yet - keep them backed
            // up and flag them as unsaved until Save succeeds.
            notesCloudDirty = true;
            refreshCloudDirtyFlag();
            writeUnsavedNotesBackup();
            showSaveToast(recoveredNotesCount === 1
                ? 'Recovered 1 unsaved note - press Save to keep it in the cloud'
                : `Recovered ${recoveredNotesCount} unsaved notes - press Save to keep them in the cloud`, false);
            setTimeout(() => showSaveToast('', false), 6000);
        } else {
            notesCloudDirty = false;
            refreshCloudDirtyFlag();
            setNotesCloudBaseline(Date.now());
            clearUnsavedNotesBackup();
        }
    }

    purgeExpiredTrash(); // quietly cleans out anything past the 30-day window, and its media, on every fresh load

    refreshApp();
    renderNotebookSelector();

    // If a note is open, re-populate it from the fresh copy instead of
    // just closing it - selectNote() re-reads title/blocks/category from
    // the (possibly now-different) note object. If it was deleted on the
    // other device, fall back to the empty state instead of erroring.
    if (currentNoteId) {
        const stillExists = notesData.some(n => n.id === currentNoteId);
        if (stillExists) {
            selectNote(currentNoteId);
        } else {
            currentNoteId = null;
            const emptyState = document.getElementById('notes-empty-state');
            const editor = document.getElementById('notes-editor');
            if (emptyState) emptyState.style.display = 'flex';
            if (editor) editor.style.display = 'none';
            renderNotesList();
        }
    }
}

// Re-syncs with the cloud whenever the tab regains focus/visibility -
// coming back from another app, unlocking the phone, alt-tabbing back.
// Pending edits are flushed FIRST so nothing local gets clobbered, then
// the latest cloud copy is pulled in - this is what makes an edit made on
// one device show up on another without a manual refresh, and it's the
// counterpart to the flush-on-hide handlers below.
async function pullLatestCloudData() {
    if (!currentUser || isLoadingCloudData) return;

    flushNoteSave(); // local-only now

    isLoadingCloudData = true;
    try {
        const cloudData = await loadUserData(currentUser.id);
        if (cloudData) {
            if (syncBase) mergeFromCloud(cloudData); // keep this device's unsaved changes
            else applyCloudSnapshot(cloudData);
        }
    } finally {
        isLoadingCloudData = false;
    }
}

// Phones commonly freeze JS timers the instant a tab is backgrounded, so a
// setTimeout-based debounce (note autosave, cloud sync) can simply never
// fire if the user switches apps or locks the screen right after typing -
// which is exactly what looked like "changes on my phone never reach my
// desktop." visibilitychange fires synchronously before that freeze, so
// flushing here is far more reliable than beforeunload alone (which mobile
// browsers barely fire for app-switch/home-button cases).
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        flushNoteSave(); // notes: saves to this device only
        flushAutoSaveOnExit(); // everything else: send a pending automatic save now (phones may freeze or reload the tab)
        // A recording in progress KEEPS GOING when you switch tabs/windows
        // or minimize (like a normal voice recorder app). Only when nothing
        // is recording do we let go of the mic while backgrounded.
        if (!noteRecordingIsActive) {
            releaseNoteRecordingStreamForGood();
        }
    } else if (document.visibilityState === 'visible' && noteRecordingIsActive) {
        // Back in the tab: make sure nothing paused the capture while away
        // (the browser/OS can suspend audio contexts in the background),
        // and re-take the screen wake lock, which the browser drops
        // whenever the page is hidden.
        if (noteRecordingAudioContext && noteRecordingAudioContext.state !== 'running') {
            noteRecordingAudioContext.resume().catch(() => {});
        }
        if (!noteRecordingWakeLock) acquireNoteRecordingWakeLock();
        if (noteRecordingKeepAliveAudio && noteRecordingKeepAliveAudio.paused) {
            noteRecordingKeepAliveAudio.play().catch(() => {});
        }
    }
    // No automatic cloud pull when the tab becomes visible anymore: it
    // could replace what's on screen with an older cloud copy.
});
window.addEventListener('pagehide', () => {
    flushNoteSave(); // notes: this device only
    flushAutoSaveOnExit();
});
// If there are edits not pushed to the cloud yet, the browser asks before
// the tab closes/reloads (the local copy survives either way).
window.addEventListener('beforeunload', (e) => {
    flushAutoSaveOnExit();
    if (notesCloudDirty && currentUser) { e.preventDefault(); e.returnValue = ''; } // only unsaved NOTES need a warning now
});

// Catches the case visibilitychange above doesn't: two devices open and
// BOTH left visible the whole time (e.g. this app up on a desktop
// monitor while a phone is used to snap a photo into a note). Without
// this, the desktop tab would only ever notice that photo after being
// backgrounded and refocused, or manually reloaded - which is exactly
// what looked like "I uploaded it on my phone but it's not showing up
// on my desktop." This polls every 20 seconds while the tab is
// actually visible (paused otherwise, so a backgrounded tab isn't
// hammering the network for no reason) and pulls in whatever the other
// device saved since - not truly instant, but never more than 20
// seconds behind instead of "not until something else happens to
// refresh it."
//
// Critically, this SKIPS entirely while you're actively typing
// anywhere (a note's text, its title, the notebook field, any input).
// applyCloudSnapshot() re-renders the whole page, which means
// recreating the exact textarea you're typing into from scratch -
// harmless if you're not touching it, but it resets your cursor
// position and, worse, can land mid-keystroke on a phone's predictive-
// text/autocomplete composition and eat whatever you'd just typed.
// That's what "the page jumps and what I was writing gets deleted"
// actually was: this pull firing every 20 seconds during a normal
// multi-minute writing session. Skipping while an input has focus
// means it simply waits for the NEXT 20-second tick after you pause or
// move on, rather than ever interrupting a live edit.
function isActivelyTypingSomewhere() {
    const active = document.activeElement;
    return !!(active && (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT' || active.isContentEditable));
}

// (The 20-second background cloud poll was removed: it was the source of
// notes being overwritten and voice recordings being cut. Reload the page,
// or log in again, to pull the latest cloud copy.)

function openAuthModal() {
    const modal = document.getElementById('auth-modal');
    const errorEl = document.getElementById('auth-error-msg');
    if (errorEl) errorEl.style.display = 'none';
    // Always reopens on the normal login/signup view, not wherever the
    // modal was last left (e.g. mid password-reset) - the recovery flow
    // below opens its own view explicitly when it actually needs to.
    if (!currentUser) showAuthGuestView();
    if (modal) modal.style.display = 'block';
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.style.display = 'none';
    // Closing without finishing the reset still leaves a valid
    // (recovery) session behind - from here on treat it like any other
    // login rather than leaving the account modal stuck hiding the
    // normal "Logged in as..." view indefinitely.
    if (isPasswordRecoveryFlow) {
        isPasswordRecoveryFlow = false;
        updateAuthUI(currentUser);
    }
}

function showAuthError(message) {
    const el = document.getElementById('auth-error-msg');
    if (!el) return;
    el.innerText = message;
    el.style.display = 'block';
}

// Switches between the three logged-out views (normal login/signup,
// "send me a reset link", and "set a new password") - only one is ever
// visible at a time, all living in the same modal.
function showAuthGuestView() {
    const guestView = document.getElementById('auth-guest-view');
    const forgotView = document.getElementById('auth-forgot-view');
    const resetView = document.getElementById('auth-reset-password-view');
    if (guestView) guestView.style.display = 'block';
    if (forgotView) forgotView.style.display = 'none';
    if (resetView) resetView.style.display = 'none';
}
function showAuthForgotView() {
    const guestView = document.getElementById('auth-guest-view');
    const forgotView = document.getElementById('auth-forgot-view');
    const resetView = document.getElementById('auth-reset-password-view');
    if (guestView) guestView.style.display = 'none';
    if (forgotView) forgotView.style.display = 'block';
    if (resetView) resetView.style.display = 'none';
    const msg = document.getElementById('auth-forgot-msg');
    if (msg) msg.style.display = 'none';
    // Carries over whatever was already typed on the login screen, so
    // someone who tried logging in, failed, and clicked "Forgot
    // password?" doesn't have to retype their email.
    const prefill = document.getElementById('auth-email-input')?.value.trim();
    const forgotInput = document.getElementById('auth-forgot-email-input');
    if (forgotInput && prefill) forgotInput.value = prefill;
}
function showAuthResetPasswordView() {
    const guestView = document.getElementById('auth-guest-view');
    const forgotView = document.getElementById('auth-forgot-view');
    const resetView = document.getElementById('auth-reset-password-view');
    if (guestView) guestView.style.display = 'none';
    if (forgotView) forgotView.style.display = 'none';
    if (resetView) resetView.style.display = 'block';
    const modal = document.getElementById('auth-modal');
    if (modal) modal.style.display = 'block';
}

// Step 1 of the reset flow: emails a link. redirectTo brings them back
// to this exact page (not some other URL) with a temporary recovery
// session Supabase attaches automatically - the PASSWORD_RECOVERY
// branch in onAuthStateChange further down is what actually notices
// that and opens the "set a new password" view when they land back
// here.
async function handleForgotPasswordClick() {
    const email = document.getElementById('auth-forgot-email-input').value.trim();
    const msg = document.getElementById('auth-forgot-msg');
    if (!email) {
        msg.style.color = 'var(--danger)';
        msg.innerText = 'Enter your email first.';
        msg.style.display = 'block';
        return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
    });

    // Deliberately shows the same success message whether or not that
    // email actually has an account - confirming "no account with that
    // email" here would let anyone check which emails are registered,
    // just by trying them.
    if (error) {
        msg.style.color = 'var(--danger)';
        msg.innerText = error.message;
    } else {
        msg.style.color = 'var(--text)';
        msg.innerText = "If an account exists for that email, a reset link is on its way - check your inbox (and spam folder).";
    }
    msg.style.display = 'block';
}

// Step 2: only reachable via the emailed link (see PASSWORD_RECOVERY
// below), which is what gives Supabase the temporary session this
// needs - updateUser() here just sets the new password on it.
async function handleSetNewPasswordClick() {
    const pw = document.getElementById('auth-new-password-input').value;
    const pwConfirm = document.getElementById('auth-new-password-confirm-input').value;
    const msg = document.getElementById('auth-reset-msg');

    if (!pw || pw.length < 6) {
        msg.innerText = 'Password must be at least 6 characters.';
        msg.style.display = 'block';
        return;
    }
    if (pw !== pwConfirm) {
        msg.innerText = "Those passwords don't match.";
        msg.style.display = 'block';
        return;
    }

    const { error } = await supabaseClient.auth.updateUser({ password: pw });
    if (error) {
        msg.innerText = error.message;
        msg.style.display = 'block';
        return;
    }

    msg.style.display = 'none';
    document.getElementById('auth-new-password-input').value = '';
    document.getElementById('auth-new-password-confirm-input').value = '';
    // The recovery flow is done - let updateAuthUI show the normal
    // "Logged in as..." view from here on, same as any other login.
    isPasswordRecoveryFlow = false;
    updateAuthUI(currentUser);
    closeAuthModal();
    showSaveToast('Password updated - you\'re logged in.', false);
}

async function handleLoginClick() {
    const email = document.getElementById('auth-email-input').value.trim();
    const password = document.getElementById('auth-password-input').value;
    if (!email || !password) return showAuthError('Enter both email and password.');

    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) return showAuthError(error.message);

    closeAuthModal();
}

async function handleSignUpClick() {
    const email = document.getElementById('auth-email-input').value.trim();
    const password = document.getElementById('auth-password-input').value;
    if (!email || !password) return showAuthError('Enter both email and password.');
    if (password.length < 6) return showAuthError('Password must be at least 6 characters.');

    const { data, error } = await supabaseClient.auth.signUp({ email, password });
    if (error) return showAuthError(error.message);

    if (data.session) {
        closeAuthModal();
    } else {
        showAuthError('Account created — check your email to confirm it, then log in.');
    }
}

async function logOutUser() {
    const loggedOutUserId = currentUser ? currentUser.id : null;
    await supabaseClient.auth.signOut();
    unsubscribeFromRealtimeSync();

    // Wipe what's showing on THIS device — otherwise the previous account's
    // activities would stay visible to whoever uses this browser/computer next.
    // (Nothing is lost: it's already safely saved in their cloud account and
    // will reappear the next time they log back in, on any device.)
    currentUser = null;
    updateAuthUI(null);
    timeData = {};
    backlogItems = [];
    categoryGoals = {};
    customCategoryColors = {};
    notesData = [];
    notesNotebooks = [];
    boardProjects = [];
    stepProjects = [];
    studyMaps = [];
    habits = []; habitLog = {};
    activeBoardProject = '';
    activeNotebookFilter = '';
    notesUndoStack = [];
    notesRedoStack = [];
    trashedItems = [];
    mySessionId = null;
    sessionOverridden = false;
    hideSessionTakeoverOverlay();
    currentNoteId = null;

    localStorage.removeItem('flexibleTimeData');
    localStorage.removeItem('backlogItems');
    localStorage.removeItem('categoryGoals');
    localStorage.removeItem('customCategoryColors');
    localStorage.removeItem('notesData');
    localStorage.removeItem('notesNotebooks');
    localStorage.removeItem('boardProjects');
    localStorage.removeItem('stepProjects');
    localStorage.removeItem('studyMaps');
    localStorage.removeItem('habits'); localStorage.removeItem('habitLog');
    localStorage.removeItem('activeBoardProject');
    localStorage.removeItem('activeNotebookFilter');

    // Also clear the instant-load cache (see hydrateInstantlyFromLastKnownCache
    // near the bottom of this file) - without this, the next person to
    // open the app on this same device/browser would briefly flash this
    // account's data on screen for a moment before the real (correctly
    // empty, logged-out) state took over, which is exactly the kind of
    // shared-computer privacy slip the wipe above already exists to
    // prevent for everything else.
    if (loggedOutUserId) {
        localStorage.removeItem('cloudCache_' + loggedOutUserId);
    }
    localStorage.removeItem('lastCloudUserId');

    // Reset the notes pane itself, not just the underlying data - otherwise
    // whatever note was open stays visible on screen until something else
    // triggers a re-render.
    renderNotebookSelector();
    renderNotesList();
    const notesEmptyState = document.getElementById('notes-empty-state');
    const notesEditor = document.getElementById('notes-editor');
    if (notesEmptyState) notesEmptyState.style.display = 'flex';
    if (notesEditor) notesEditor.style.display = 'none';

    closeAuthModal();
    refreshApp();
}

// Load user data from Supabase table
async function loadUserData(userId) {
  // Time limit: if Supabase never answers (bad connection, server
  // hiccup), throw instead of waiting forever. The error is caught in
  // bootAppWithSession, which hides the loading overlay and shows the
  // error banner. Throwing (rather than returning null) matters: null
  // would be treated as "brand-new account" and could offer to upload
  // this device's data over the real cloud data. isLoadingCloudData
  // also stays true after a throw, so no save can overwrite the cloud.
  const LOAD_TIMEOUT_MS = 12000;
  const query = supabaseClient
    .from('user_data')
    .select('app_data')
    .eq('user_id', userId)
    .single();
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Timed out loading your data from the cloud - check your connection and refresh.')), LOAD_TIMEOUT_MS)
  );
  const { data, error } = await Promise.race([query, timeout]);

  if (error && error.code !== 'PGRST116') {
    // A real failure (no signal, server down) - NOT "this account has no
    // data yet". Returning null here would be read as a brand-new empty
    // account, and a later save could then overwrite the real cloud data.
    console.error("Fetch error:", error.message);
    throw new Error(error.message || 'Could not load your data from the cloud.');
  }
  return data ? data.app_data : null;
}

// Save or sync user data to Supabase table
async function saveUserData(userId, payload, opts) {
  const includesNotes = !opts || opts.includesNotes !== false;
  const saveStartedAt = Date.now(); // edits made while this save is in flight stay newer than the baseline, so they stay backed up
  // Merge with what's in the cloud right now: only what THIS device changed
  // (compared with the last copy it got from the cloud) replaces the cloud's
  // version; everything else keeps what other devices saved.
  const localSnapshotForBase = deepCopy(payload);
  let cloudNow = null;
  if (syncBase) {
    try { cloudNow = await loadUserData(userId); }
    catch (err) {
      console.error('Save postponed - could not read the cloud first:', err.message || err);
      return { data: null, error: { message: 'failed' } };
    }
  }
  if (cloudNow) payload = mergeSyncPayload(syncBase, payload, cloudNow, includesNotes);
  const { data, error } = await supabaseClient
    .from('user_data')
    .upsert(
      { user_id: userId, app_data: payload },
      { onConflict: 'user_id' }
    );
  if (!error) {
    // What this device had when it saved. Next time, only changes made
    // after this point count as "changed here" - so things other devices
    // saved (which this screen doesn't show until you reload) are kept,
    // never erased. Nothing on screen is changed by the save.
    syncBase = deepCopy(localSnapshotForBase);
  }

  if (error) {
    console.error("Sync error:", error.message);
    // Previously only the manual Save button surfaced a failure - the
    // silent background autosave (the normal path for almost every
    // edit) gave zero indication when it failed, so a real problem
    // (network blip, expired session, etc.) was only ever discovered
    // by manually pressing Save later, or worse, not until the change
    // was already gone. Now any failed save says so, the same way,
    // regardless of what triggered it.
    showSaveToast(t('sync.saveFailed'), false);
    lastCloudSyncOk = false;
  } else {
    lastLocalSaveAt = Date.now();
    if (includesNotes) {
      takeNotesCloudSnapshot(payload);
      notesCloudDirty = notesData.some(n => (n.updatedAt || 0) > saveStartedAt); // edited again while saving?
      setNotesCloudBaseline(saveStartedAt);
      writeUnsavedNotesBackup(); // keeps only notes edited during the save; clears the backup otherwise
    }
    refreshCloudDirtyFlag();
    lastCloudSyncOk = true;
    maybeAutoBackupToDropbox();
  }
  return { data, error };
}
// Tracks whether the MOST RECENT save actually reached the cloud -
// read by the photo/voice-note status messages (see
// insertAudioBlockAfterFocus and the photo equivalent) so they can say
// specifically whether that photo or recording is now available on
// your other devices too, or only saved on this one for now. General
// text edits don't announce this on every keystroke - it'd be a nag -
// but the two actions people actually asked to be sure crossed devices
// (photos, voice notes) say it plainly every time.
let lastCloudSyncOk = true;

// --- NOTE MEDIA STORAGE (Supabase Storage) ---
// Photos and voice notes used to be embedded as base64 text directly
// inside a note's `blocks` array - simple to write, but that base64
// rides along on EVERY save: into localStorage (a few MB quota on most
// phones, which is exactly what "Storage is full" further up in this
// file is about), and into the cloud sync payload (the Postgres
// `app_data` column - the 500MB database, not the 1GB file storage
// Supabase actually provides for exactly this). A user with well under
// 20 photos can fill localStorage this way. This section moves the
// actual files to a Storage bucket instead, so a note only ever carries
// a short URL (plus the storage path, so it can be cleaned up on
// delete) - see uploadNoteMediaBlob below, and migrateBase64MediaToStorage
// further down for pulling existing base64 photos/voice notes out of
// old notes automatically.
//
// REQUIRES a Storage bucket named 'note-media' to exist in this
// Supabase project (Storage -> New bucket -> name it exactly
// "note-media" -> Public bucket: on), plus RLS policies letting a
// logged-in user read/write/delete only their own folder inside it.
const NOTE_MEDIA_BUCKET = 'note-media';

// Guests (no account) have nowhere to upload to - callers fall back to
// the old base64-in-place behavior when this is false.
function canUseCloudMediaStorage() {
    return !!currentUser;
}

// Uploads a Blob to this user's own folder in the bucket and returns
// { url, path } - or null if it couldn't (no account, offline, bucket
// missing/misconfigured), so callers can fall back to storing the photo
// or recording locally instead of losing it outright.
async function uploadNoteMediaBlob(blob, ext) {
    if (!canUseCloudMediaStorage()) return { url: null, path: null, error: null }; // guest - not an error, just nowhere to upload to
    const path = `${currentUser.id}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    try {
        const { error } = await supabaseClient.storage
            .from(NOTE_MEDIA_BUCKET)
            .upload(path, blob, { contentType: blob.type || undefined, upsert: false });
        if (error) throw error;
        const { data } = supabaseClient.storage.from(NOTE_MEDIA_BUCKET).getPublicUrl(path);
        return { url: data.publicUrl, path, error: null };
    } catch (err) {
        const message = err?.message || err?.error_description || String(err);
        console.error('Media upload failed, falling back to local storage for this item:', message);
        return { url: null, path: null, error: message };
    }
}

// Fire-and-forget delete of a stored file - called whenever a photo or
// voice-note block (or a whole note containing one) is deleted, so
// removed media doesn't just sit in the bucket forever burning through
// the 1GB quota for files nobody can even see anymore.
function deleteNoteMediaPath(path) {
    if (!path) return;
    supabaseClient.storage.from(NOTE_MEDIA_BUCKET).remove([path]).catch(err => {
        console.error('Could not delete stored media (non-fatal, safe to ignore):', err.message || err);
    });
}

// Reads a Blob into a base64 data URL - the guest/offline fallback path
// for photos and voice notes (same format they were always stored in
// before Storage existed).
function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read that file.'));
        reader.readAsDataURL(blob);
    });
}

// --- MANUAL SAVE (Save button + Ctrl/Cmd+S) ---
// The debounced autosave (queueCloudSync) already runs constantly in the
// background, but it's invisible - there was no way to actually know
// "yes, everything is saved right now." This gives a direct, on-demand
// save with visible confirmation: flushes any pending note edit and any
// pending debounced cloud sync immediately (skipping their timers
// entirely) and shows a toast once it's actually landed in the cloud.
let manualSaveInFlight = false;
let manualSaveAgain = false;
async function manualSave() {
    // Already saving: remember the tap and save again right after, so
    // changes made meanwhile are included (no tap is ever ignored)
    if (manualSaveInFlight) { manualSaveAgain = true; showSaveToast('Saving…', true); return; }

    if (!currentUser) {
        showSaveToast('Log in to save your data', false);
        openAuthModal();
        return;
    }

    if (isLoadingCloudData) {
        // Data is still being refreshed from the cloud (e.g. right after
        // coming back to the app on a phone). Saving now could upload a
        // half-loaded state, so wait for it to finish (up to 15s) and then
        // save - instead of silently ignoring the tap like before.
        if (offlineViewMode) { showSaveToast('Offline - changes can\u2019t be saved right now', false); return; }
        showSaveToast('Saving…', true);
        const t0 = Date.now();
        while (isLoadingCloudData && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 200));
        if (isLoadingCloudData) { showSaveToast('Still loading your data - try again in a moment', false); return; }
    }

    if (sessionOverridden) {
        // This tab has been displaced by a newer one elsewhere - saving
        // from here would risk overwriting whatever that tab has done
        // since. showSessionTakeoverOverlay() already put up the "active
        // elsewhere" screen; this is just the save-button-specific echo
        // of the same protection.
        showSaveToast('This tab is no longer active - see the notice on screen', false);
        setTimeout(() => showSaveToast('', false), 2500);
        return;
    }

    manualSaveInFlight = true;
    showSaveToast('Saving…', true);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); // commit whatever is being typed

    let error = null;
    try {
        flushNoteSave();
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = null;
        // A weak phone connection could leave the save hanging forever,
        // which made later taps do nothing - give up after 20s instead.
        const result = await Promise.race([
            saveUserData(currentUser.id, buildSyncPayload()),
            new Promise(resolve => setTimeout(() => resolve({ error: { message: 'timeout' } }), 20000))
        ]);
        error = result && result.error;
    } catch (err) {
        error = err || { message: 'failed' };
    } finally {
        manualSaveInFlight = false;
    }
    if (!error) {
        showSaveToast('Saved ✓', false);
    } else if (error.message === 'timeout' || error.message === 'failed') {
        showSaveToast('Couldn\u2019t reach the server - check your connection and tap Save again', false);
    }
    // Other errors: saveUserData() already showed the failure toast.
    if (manualSaveAgain) { manualSaveAgain = false; manualSave(); }
}

let saveToastHideTimer = null;
function showSaveToast(message, sticky) {
    const toast = document.getElementById('save-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');

    clearTimeout(saveToastHideTimer);
    if (!sticky) {
        saveToastHideTimer = setTimeout(() => {
            toast.classList.remove('visible');
        }, 2200);
    }
}

// Ctrl+S / Cmd+S triggers the same manual save instead of the browser's
// own "Save Page As…" dialog. Explicitly excludes Shift so this doesn't
// also fire (alongside the Dropbox shortcut below) when Ctrl+Shift+S is
// pressed - without this check both used to trigger together, with two
// save toasts competing on screen.
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        manualSave();
    }
});

// Ctrl+Shift+S / Cmd+Shift+S triggers an immediate Dropbox backup - kept
// as a distinct shortcut from plain Ctrl+S (which saves to the Supabase
// account, not Dropbox) so the two don't get confused with each other.
// Does nothing if Dropbox isn't linked yet - backupNowToDropbox() already
// handles that case with its own clear toast message.
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (!getDropboxRefreshToken()) {
            showSaveToast('Link Dropbox first (see the backup section)', false);
            setTimeout(() => showSaveToast('', false), 2500);
            return;
        }
        backupNowToDropbox();
    }
});

// --- PINCH-ZOOM / DOUBLE-TAP-ZOOM PREVENTION (mobile "app feel") ---
// This used to be handled by `touch-action: manipulation` on html/body in
// the CSS. That worked for blocking zoom, but had a nasty side effect on
// iOS Safari: declaring touch-action anywhere near the top of the page
// can suppress horizontal touch-scrolling for elements nested inside it,
// even ones with their own explicit "allow sideways scrolling" rule -
// which is exactly what was silently breaking left/right dragging on the
// big weekly calendar. This gets the same "can't pinch or double-tap to
// zoom" app-like feel a different way, without setting touch-action at
// that top level at all, so it can no longer interfere with anything
// further down the tree.
document.addEventListener('gesturestart', (e) => e.preventDefault()); // Safari's pinch-zoom gesture

let lastGlobalTouchEndTime = 0;
let globalTouchMoved = false;
let globalTouchStartPt = null;
document.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    globalTouchStartPt = t ? { x: t.clientX, y: t.clientY } : null;
    globalTouchMoved = false;
}, { passive: true });
document.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (t && globalTouchStartPt && (Math.abs(t.clientX - globalTouchStartPt.x) > 8 || Math.abs(t.clientY - globalTouchStartPt.y) > 8)) globalTouchMoved = true;
}, { passive: true });
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    // A scroll/swipe is not a tap - it must never make the NEXT tap look
    // like a double-tap (that used to swallow the tap you make right after
    // scrolling, so the cursor never landed where you touched).
    if (globalTouchMoved) { lastGlobalTouchEndTime = 0; return; }
    // Never block taps inside text you can type in: those place the cursor.
    const el = e.target;
    const inText = el && el.closest && el.closest('textarea, input, [contenteditable="true"], select');
    if (!inText && now - lastGlobalTouchEndTime < 300) {
        e.preventDefault(); // a quick double-tap elsewhere - block the zoom
    }
    lastGlobalTouchEndTime = inText ? 0 : now;
}, { passive: false });

// --- BIG CALENDAR: mouse drag-to-scroll (desktop/DevTools) ---
// Real touch input on the calendar is now left entirely to the browser's
// own native scrolling (see the CSS - no touch-action restriction on
// .visual-matrix-container, same as it already works at tablet/desktop
// widths, complete with the native scrollbar). Earlier attempts here
// tried to take touch scrolling over with custom JS because native
// scrolling seemed unreliable on phones - but the same container, same
// overflow-x:auto, works fine natively at wider viewports, which means
// it was never the browser that was the problem. This is now scoped to
// mouse input only (pointerType === 'mouse'), purely so a plain mouse
// drag also scrolls the calendar - handy for testing in DevTools and for
// anyone using the app with a mouse/trackpad on desktop. Real touch
// pointers are ignored here on purpose so this never competes with the
// native touch-scrolling handling them.
//
// - A gesture starting on a .visual-block or its resize-handle is left
//   alone entirely so this never fights with dragging or resizing a
//   block.
// - The first ~6px of movement decides the gesture's direction once;
//   horizontal takes over scrollLeft, vertical is left alone.
// - setPointerCapture keeps the drag tracking even if the cursor moves
//   outside the container's box mid-drag.
// - Attached once, directly on the static .visual-matrix-container
//   element in the HTML (not inside renderVisualMatrix, which reruns on
//   every refresh and would otherwise stack duplicate listeners).
function setupBigCalendarHorizontalScroll() {
    const container = document.querySelector('.visual-matrix-container');
    if (!container) return;

    let activePointerId = null;
    let isDown = false;
    let startX = 0, startY = 0, startScrollLeft = 0;
    let direction = null; // 'x' | 'y' | null (undecided for this gesture)
    const DIRECTION_LOCK_PX = 6;

    const endGesture = () => {
        if (direction === 'x') container.classList.remove('matrix-drag-scrolling');
        isDown = false;
        activePointerId = null;
        direction = null;
    };

    container.addEventListener('pointerdown', (e) => {
        // Mouse only - real touch/pen input is left to the browser's own
        // native scrolling (see CSS comment above).
        if (e.pointerType !== 'mouse') return;
        if (calendarBlockGestureActive) return;
        // A block or its resize handle owns its own drag/resize gesture -
        // don't also start a scroll attempt on top of it.
        if (e.target.closest('.visual-block') || e.target.closest('.resize-handle')) return;
        // Only the primary mouse button initiates a drag-scroll; right
        // click / middle click should behave normally.
        if (e.button !== 0) return;

        isDown = true;
        activePointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        startScrollLeft = container.scrollLeft;
        direction = null;
    });

    container.addEventListener('pointermove', (e) => {
        if (!isDown || e.pointerId !== activePointerId) return;
        if (calendarBlockGestureActive) { endGesture(); return; }

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!direction) {
            if (Math.abs(dx) < DIRECTION_LOCK_PX && Math.abs(dy) < DIRECTION_LOCK_PX) return;
            direction = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
            if (direction === 'x') {
                // Capture so we keep receiving pointermove even if the
                // cursor/finger drifts outside the container mid-drag.
                try { container.setPointerCapture(activePointerId); } catch (_) {}
                container.classList.add('matrix-drag-scrolling');
            }
        }

        if (direction === 'x') {
            // Manually driving scrollLeft - stop the browser from also
            // trying to interpret this as text selection, a page
            // bounce/refresh gesture, or its own native panning.
            e.preventDefault();
            container.scrollLeft = startScrollLeft - dx;
        }
        // direction === 'y': don't touch anything, don't preventDefault -
        // vertical passes straight through and scrolls the page normally.
    });

    container.addEventListener('pointerup', endGesture);
    container.addEventListener('pointercancel', endGesture);
}
setupBigCalendarHorizontalScroll();

// --- ONE-TIME MIGRATION: base64 photos/voice notes -> Storage ---
// Notes saved before uploadNoteMediaBlob existed still have their
// photos/voice notes sitting as raw base64 data: URLs right inside
// notesData - which is exactly what fills up localStorage's few-MB
// quota after well under 20 photos, throwing "Storage is full" on every
// further edit. This pulls every such block out to the Storage bucket
// in the background, the same way a brand new photo/recording is
// handled now, and swaps in the resulting URL - so existing notes get
// the same fix retroactively instead of only new ones. Runs once after
// boot, only for logged-in users (guests have nowhere to upload to),
// and saves once at the end rather than after every single block so it
// doesn't spam the cloud sync mid-migration.
let mediaMigrationRunning = false;
async function migrateBase64MediaToStorage() {
    if (!currentUser || mediaMigrationRunning) return;

    const pending = [];
    notesData.forEach(note => {
        ensureNoteBlocks(note);
        note.blocks.forEach(block => {
            if (block.type !== 'image' && block.type !== 'audio') return;
            const field = block.type === 'image' ? 'imageData' : 'audioData';
            const value = block[field];
            if (typeof value === 'string' && value.startsWith('data:') && !block.storagePath) {
                pending.push(block);
            }
        });
    });
    if (!pending.length) return;

    mediaMigrationRunning = true;
    let migratedCount = 0;
    for (const block of pending) {
        try {
            const field = block.type === 'image' ? 'imageData' : 'audioData';
            const dataUrl = block[field];
            const blob = await (await fetch(dataUrl)).blob();
            const ext = block.type === 'image'
                ? 'jpg'
                : (blob.type.indexOf('wav') !== -1 ? 'wav' : blob.type.indexOf('mpeg') !== -1 ? 'mp3' : blob.type.indexOf('mp4') !== -1 ? 'm4a' : 'webm');
            const uploaded = await uploadNoteMediaBlob(blob, ext);
            if (uploaded.url) {
                block[field] = uploaded.url;
                block.storagePath = uploaded.path;
                migratedCount++;
            }
            // If upload failed, the block is just left as base64 for
            // now - it'll be retried next boot.
        } catch (err) {
            console.error('Could not migrate a media block to Storage (left as-is, will retry next load):', err.message || err);
        }
    }
    mediaMigrationRunning = false;

    if (migratedCount > 0) {
        const openNote = notesData.find(n => n.id === currentNoteId);
        if (openNote) renderNoteBlocks(openNote);
        saveNotesData(); // both localStorage and the cloud stop carrying the old base64 copies
    } else if (pending.length > 0) {
        // Found old photos/voice notes to migrate but couldn't upload a
        // single one - almost always means the 'note-media' bucket
        // doesn't exist yet, or its RLS policies are missing/wrong.
        // Surfacing this clearly is the whole point: without it, this
        // fails silently forever and the only symptom is the mystery
        // "Storage is full" message coming back.
        setVoiceStatus(`⚠️ ${pending.length} older photo${pending.length > 1 ? 's/voice notes' : '/voice note'} couldn't move to cloud storage - check the note-media bucket setup in Supabase.`);
        setTimeout(() => setVoiceStatus(''), 6000);
    }
}

// Boots the app exactly once with whatever session state won the race
// below - loads the cloud data (if any), renders everything, then
// reveals the page.
async function bootAppWithSession(session) {
    if (didInitialBoot) return;
    didInitialBoot = true;

    try {
        await handleAuthSession(session);
        refreshApp();
        applyTranslations(); // re-paint the just-loaded dynamic content (calendar, notes, Kanban) in the current language
        refreshCardStartTimeSuggestion(); // real data just loaded - make sure the suggested Start Time reflects it, not the pre-load default
        renderNotebookSelector();
        initBacklogPanel();
        updateDropboxUI();
        renderTrashModal(); // just to sync the header badge count - the modal itself stays hidden
        if (pendingFirstDropboxBackup) {
            // Real data has now actually loaded (we're past
            // handleAuthSession above) - safe to take the first backup
            // now, bypassing the normal 15-minute rate limit just this
            // once so linking Dropbox doesn't feel like it silently did
            // nothing.
            pendingFirstDropboxBackup = false;
            backupNowToDropbox();
        }
        if (!offlineViewMode) migrateBase64MediaToStorage(); // needs the network
        // Real data (or its confirmed absence, for a genuine first-time
        // guest) has now actually loaded - safe to decide whether this
        // is a fresh install that should see the walkthrough.
        maybeAutoStartWalkthrough();
    } catch (err) {
        // Whatever just went wrong (a bad data shape, a Supabase hiccup,
        // anything) - without this, an error here used to leave the
        // whole page stuck behind the loading overlay forever with zero
        // indication why, since nothing after the failing line ever ran,
        // including the code that hides the overlay. That's the worst
        // possible failure mode for a page load, so no matter what
        // breaks above, the overlay below is now guaranteed to still
        // come down, and the actual error is now visible instead of
        // silently swallowed as an uncaught promise rejection.
        console.error('Error during app boot:', err);
        showBootErrorBanner(err);
    }

    const overlay = document.getElementById('initial-load-overlay');
    if (overlay) overlay.classList.add('hidden');
}

// Shown only if bootAppWithSession above actually caught something - a
// dismissible banner explaining the app may be showing incomplete data,
// with the real error underneath for anyone who needs to report it
// (visible in place of a silent infinite spinner, which gave no way to
// even know something had gone wrong, let alone what).
function showBootErrorBanner(err) {
    const existing = document.getElementById('boot-error-banner');
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.id = 'boot-error-banner';
    banner.className = 'boot-error-banner';
    banner.innerHTML = `
        <div class="boot-error-banner-text">
            ⚠️ Something went wrong loading your data. The app may be showing incomplete or empty information - try refreshing. If this keeps happening, screenshot this message.
            <div class="boot-error-banner-detail">${escapeHtml(err && err.message ? err.message : String(err))}</div>
        </div>
        <button type="button" class="boot-error-banner-close" onclick="this.parentElement.remove()">✕</button>
    `;
    document.body.appendChild(banner);
}


// Two independent paths race to boot the app - didInitialBoot above
// guarantees only the winner actually runs it, so running both is safe:
//
// 1) getSession() explicitly asks "what's the session RIGHT NOW" - this
//    is the purpose-built way to check current auth state on load, and
//    the more reliable of the two in practice.
// 2) onAuthStateChange's first callback is SUPPOSED to carry the same
//    restored session, but its exact timing relative to the session
//    finishing its restore from storage isn't always consistent -
//    occasionally it can fire as if logged out for a moment before
//    correcting itself. Previously that alone decided the very first
//    paint: a mistimed null session rendered a genuinely blank page,
//    and nothing was watching for the correction to trigger a re-render
//    - so the page just sat blank until something else (like clicking a
//    date on the mini calendar) happened to call refreshApp() again and
//    the real data finally appeared. Kept here now purely as a fallback
//    in case getSession() is ever slower or fails outright, not as the
//    thing actually deciding what gets painted first.
let didInitialBoot = false;

// Paints the app INSTANTLY from whatever this exact account last saw,
// before the real auth check + cloud fetch even resolves - this is
// what actually fixes a slow-feeling load on a phone: without it, the
// loading overlay stayed up for the entire network round-trip (auth
// check, then a separate fetch for the data itself) before anything
// appeared at all, which on a slower mobile connection is genuinely
// noticeable. This cache is deliberately separate from the
// "ALWAYS START BLANK" wipe above - that one exists to stop a GUEST
// device from ever showing stale data with no account behind it; this
// one only ever fires for a specific, already-known account id, and
// gets silently overwritten the moment the real fetch below completes
// (see the cache-writing side of this in applyCloudSnapshot) - so it's
// never the source of truth, just a instant first paint while the real
// one is still in flight. If the account logged out or switched since
// the cache was written, the real fetch corrects it a moment later
// exactly like it always did.
// #69 True only if this browser still holds a login (Supabase keeps it
// under a key like "sb-<project>-auth-token").
function hasStoredLogin() {
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i) || '';
            if (k.startsWith('sb-') && k.endsWith('-auth-token') && localStorage.getItem(k)) return true;
        }
    } catch (_) {}
    return false;
}
// #69 Not logged in = blank screen. Clears everything shown on screen
// (the account's data stays safe in the cloud).
function clearScreenForGuest(forgetCache) {
    timeData = {}; backlogItems = []; categoryGoals = {}; customCategoryColors = {};
    notesData = []; notesNotebooks = []; boardProjects = []; stepProjects = []; studyMaps = []; habits = []; habitLog = {}; trashedItems = []; hiddenCategories = [];
    try { currentNoteId = null; } catch (_) {}
    if (forgetCache) {
        try {
            const last = localStorage.getItem('lastCloudUserId');
            if (last) localStorage.removeItem('cloudCache_' + last);
            localStorage.removeItem('lastCloudUserId');
        } catch (_) {}
    }
}

function hydrateInstantlyFromLastKnownCache() {
    try {
        const lastUserId = localStorage.getItem('lastCloudUserId');
        if (!lastUserId) return;
        if (!hasStoredLogin()) { clearScreenForGuest(true); return; } // #69 logged out: never show the old account
        const cached = localStorage.getItem('cloudCache_' + lastUserId);
        if (!cached) return;
        const data = JSON.parse(cached);
        timeData = data.timeData || {};
        backlogItems = data.backlogItems || [];
        categoryGoals = data.categoryGoals || {};
        customCategoryColors = data.customCategoryColors || {};
        notesData = data.notesData || [];
        notesNotebooks = data.notesNotebooks || [];
        boardProjects = data.boardProjects || [];
        stepProjects = data.stepProjects || [];
        studyMaps = data.studyMaps || [];
        habits = data.habits || []; habitLog = data.habitLog || {};
        trashedItems = data.trashedItems || [];
        hiddenCategories = data.hiddenCategories || [];
        refreshApp();
        const overlay = document.getElementById('initial-load-overlay');
        if (overlay) overlay.classList.add('hidden');
    } catch (err) {
        // Corrupt/outdated cache shape - harmless to skip; the real
        // fetch below still runs normally and paints everything
        // correctly a moment later regardless.
        console.error('Could not paint instant-load cache (non-fatal):', err);
    }
}
hydrateInstantlyFromLastKnownCache();

// The actual safety net the comments above refer to: if boot hasn't
// taken the loading overlay down after 15 seconds (getSession() hung,
// a script error, anything), take it down anyway and explain why,
// instead of spinning forever.
setTimeout(() => {
    const overlay = document.getElementById('initial-load-overlay');
    if (overlay && !overlay.classList.contains('hidden')) {
        overlay.classList.add('hidden');
        try {
            showBootErrorBanner(new Error('Loading took too long - check your connection and refresh.'));
        } catch (e) { console.error(e); }
    }
}, 15000);

supabaseClient.auth.getSession().then(({ data }) => {
    bootAppWithSession(data.session);
}).catch((err) => {
    // getSession() itself failed outright (not just slow) - boot as a
    // guest rather than waiting out the 6-second safety net below for
    // no reason when we already know this path won't recover on its own.
    console.error('getSession() failed:', err);
    bootAppWithSession(null);
});

supabaseClient.auth.onAuthStateChange((event, session) => {
    // Landed here via the password-reset email link - Supabase has
    // already verified the link and attached a temporary session by
    // this point, so this just needs to show the "set a new password"
    // form rather than going through the normal boot/login flow.
    if (event === 'PASSWORD_RECOVERY') {
        isPasswordRecoveryFlow = true;
        showAuthResetPasswordView();
    }
    if (!didInitialBoot) {
        bootAppWithSession(session);
        return;
    }
    // Boot already happened - this is a real subsequent change (login,
    // logout, token refresh).
    //
    // IMPORTANT: Supabase fires events for the SAME logged-in user all
    // the time - TOKEN_REFRESHED roughly every hour, and SIGNED_IN again
    // whenever the tab regains focus. Calling handleAuthSession() for
    // those reloaded the cloud copy and replaced everything on screen
    // with it, wiping any note/recording not yet saved with Save (this
    // app is manual-save-only, so the cloud copy is usually older). That
    // was the "the page refreshed by itself and my recording vanished"
    // bug. Now, for the same user, only the token is updated - the data
    // on screen is never touched. A full reload happens only when the
    // user actually changes (real login, logout, or a different account).
    const newUserId = session && session.user ? session.user.id : null;
    const oldUserId = currentUser ? currentUser.id : null;
    if (newUserId && newUserId === oldUserId) {
        currentUser = session.user;
        currentAccessToken = session.access_token;
        return;
    }
    handleAuthSession(session);
});

// Safety net: if Supabase never calls back at all (offline, a blocked
// request, or literally any other reason both paths above never fired)
// the page would otherwise be stuck behind the loading overlay forever.
// Routes through the same protected bootAppWithSession as everything
// else above, rather than duplicating the render/overlay-hide steps
// unprotected here too.
setTimeout(() => {
    bootAppWithSession(null);
}, 6000);

// Restore the collapsed/expanded state of the filters + category legend
// panel above the big calendar from last time (defaults to collapsed).
(function initPlannerHeaderState() {
    const panel = document.getElementById('planner-header-collapsible');
    const btn = document.getElementById('planner-header-toggle-btn');
    if (!panel) return;
    const wasExpanded = localStorage.getItem('plannerHeaderExpanded') === '1';
    if (wasExpanded) {
        panel.classList.add('expanded');
        if (btn) btn.classList.add('open');
    }
})();

// --- MOBILE: horizontal scroll on the big calendar ---
// The grid only ever renders one week's worth of day columns, and on a
// phone those don't all fit - so the calendar container scrolls
// natively (overflow-x: auto + touch-action: pan-x, in the CSS): put a
// finger down anywhere inside it and drag, and the browser's own
// built-in touch-scrolling moves it left/right, same as scrolling any
// other content up/down. A custom JS-driven version of this was tried
// here at one point (manually tracking touch position and setting
// scrollLeft) but proved less reliable across real phones than just
// letting the browser handle it, so it's been removed in favor of plain
// native scrolling. Since the grid is only ever one week wide, dragging
// past the last visible day simply stops at that edge - it never bleeds
// into another week on its own. To actually change weeks, use the
// ◀ Week / Week ▶ buttons below the calendar (shiftPlannerWeek), same
// as on desktop.

// NOTE: the initial initBacklogPanel()/refreshApp()/renderNotebookSelector()
// call used to happen unconditionally right here on every script load.
// It's now handled inside the onAuthStateChange bootstrap above instead,
// so a logged-in user's first paint already has their real cloud data in
// it instead of a flash of empty state - see the comment there.
// --- MOBILE BOTTOM NAV ---
// On phone-width screens the page stops being one long scroll and
// becomes a set of single-purpose tabs - Timer / Log / Plan / Stats /
// Notes - switched with a fixed bottom bar, like a native app. Every
// top-level section carries data-mobile-section="..." in the HTML;
// showing a tab just means hiding every OTHER section with that
// attribute and un-hiding the one that matches. Desktop/tablet widths
// are untouched - the nav bar stays hidden and nothing here changes
// what's visible.
const MOBILE_NAV_BREAKPOINT = '(max-width: 768px)';
const MOBILE_NAV_STORAGE_KEY = 'mobileActiveSection';
let currentMobileSection = localStorage.getItem(MOBILE_NAV_STORAGE_KEY) || 'log';

function isMobileNavViewport() {
    return window.matchMedia(MOBILE_NAV_BREAKPOINT).matches;
}

function setMobileSection(section) {
    document.getElementById('all-sessions-details-section')?.classList.remove('shown-on-demand'); // #159
    const isTabSwitch = !!section && section !== currentMobileSection;
    // Leaving Notes for a different tab means genuinely done recording
    // for now - release the mic right away instead of waiting out the
    // idle timer, so the phone's "mic in use" indicator doesn't linger
    // once you've moved on to the calendar, Kanban, etc.
    if (isTabSwitch && currentMobileSection === 'notes' && section !== 'notes') {
        releaseNoteRecordingStreamForGood();
    }
    if (section) {
        currentMobileSection = section;
        localStorage.setItem(MOBILE_NAV_STORAGE_KEY, section);
    }
    document.documentElement.dataset.msec = currentMobileSection; // #177
    if (!isMobileNavViewport()) return;

    document.querySelectorAll('[data-mobile-section]').forEach(el => {
        el.classList.toggle('mobile-section-hidden', el.dataset.mobileSection !== currentMobileSection);
    });
    document.querySelectorAll('.mobile-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === currentMobileSection);
    });

    updateMobileHeaderVisibility();
    updateMobileNavGlassPosition();
    layoutTimerPageForMobile();
    updateGlobalUndoBtn();

    // Only jump to the top when the person actually tapped a different
    // tab - not on every call. Mobile browsers fire a `resize` event
    // whenever the address bar collapses/expands while scrolling,
    // which was calling this on every scroll and yanking the page back
    // to the top before it could settle at the bottom.
    if (isTabSwitch) window.scrollTo(0, 0);
}

// Locks the Timer page to exactly the remaining viewport space (screen
// height minus header minus bottom nav) with no page-level scroll -
// only .today-strip-grid inside it scrolls. Deliberately based on
// window.innerHeight (the actual viewport size) rather than any
// scroll-position-relative measurement like getBoundingClientRect,
// which is what made an earlier version of this kind of calculation
// unstable - viewport size only changes on a real resize/orientation
// change/address-bar collapse, not on every scroll.
function layoutTimerPageForMobile() {
    const wrap = document.getElementById('timer-page-flex-wrap');
    if (!wrap) return;

    const onTimerMobile = isMobileNavViewport() && currentMobileSection === 'timer';
    document.body.classList.toggle('timer-page-locked', onTimerMobile);

    if (!onTimerMobile) {
        wrap.style.height = '';
        sizeSplitArea();
        return;
    }

    const header = document.querySelector('.header-container');
    const nav = document.getElementById('mobile-bottom-nav');
    const headerHeight = (header && !header.classList.contains('mobile-header-hidden')) ? header.getBoundingClientRect().height : 0;
    const navHeight = nav ? nav.getBoundingClientRect().height : 0;
    const bodyStyles = getComputedStyle(document.body);
    const bodyPadding = parseFloat(bodyStyles.paddingTop) + parseFloat(bodyStyles.paddingBottom);

    const available = Math.floor(window.innerHeight - headerHeight - navHeight - bodyPadding - 16); // 16px breathing room
    if (available > 200) { // sanity floor
        wrap.style.height = `${available}px`;
    }

    sizeSplitArea();

    // <details> elements are unreliable at propagating a flex-shrink
    // constraint down to their own content in some browser engines - so
    // rather than depend on that cascade working correctly, measure the
    // real remaining space directly and set the grid's height
    // explicitly. This is what actually makes "only the grid scrolls"
    // work reliably, regardless of how any given browser handles
    // <details> internally.
    const bottom = document.getElementById('timer-page-bottom');
    const grid = document.querySelector('#timer-page-bottom .today-strip-grid');
    const summary = document.querySelector('#timer-page-bottom .details-summary');
    const visibleLiveBar = [...document.querySelectorAll('#timer-page-bottom .live-timer-bar')].find(b => getComputedStyle(b).display !== 'none');
    if (bottom && grid) {
        const bottomRect = bottom.getBoundingClientRect();
        const summaryHeight = summary ? summary.getBoundingClientRect().height : 0;
        const liveBarHeight = visibleLiveBar ? visibleLiveBar.getBoundingClientRect().height + 10 : 0; // +10 for its own margin-bottom
        const contentPadding = 40; // .details-content's own top+bottom padding
        // #153 also leave room for the totals row under the calendar
        // ("engineering math · 1h 46m") and the floating 💾 ↺ ↻ buttons,
        // so neither ends up hidden behind the bottom bar
        const sumEl = document.getElementById('today-strip-sum');
        const sumHeight = sumEl && sumEl.offsetParent ? sumEl.getBoundingClientRect().height + 12 : 0;
        const fab = document.getElementById('ghost-save-btn')?.parentElement;
        const fabRect = fab && !fab.classList.contains('mgu-collapsed') && fab.getClientRects().length && getComputedStyle(fab).display !== 'none' ? fab.getBoundingClientRect() : null; // #157 folded away = no room needed
        const fabOverlap = fabRect && fabRect.height ? Math.max(0, bottomRect.bottom - fabRect.top) : 0;
        const gridAvailable = Math.floor(bottomRect.height - summaryHeight - liveBarHeight - contentPadding - sumHeight - fabOverlap);
        // #156 look B: the calendar reaches down to just above the floating
        // buttons; "Show/Hide totals" sits on the left, beside them
        let gridTarget = gridAvailable;
        if (document.documentElement.classList.contains('beta-rail')) {
            const gTop = grid.getBoundingClientRect().top;
            const floor = Math.min(bottomRect.bottom - 14, fabRect && fabRect.height ? fabRect.top - 6 : Infinity);
            gridTarget = Math.floor(floor - gTop - sumHeight);
        }
        if (gridTarget > 100) {
            grid.style.height = `${gridTarget}px`;
        }
    }
}
window.addEventListener('resize', () => { if (currentMobileSection === 'timer') layoutTimerPageForMobile(); });

// Phone Timer page only: on the first Split the Chronometer card opens
// up to its full size - room for 10 split rows - and new splits fill
// that space. Past 10 the list scrolls. The Today section below always
// keeps at least TODAY_MIN_PX of space.
const SPLIT_VISIBLE_MAX = 10;
const TODAY_MIN_PX = 130;
function sizeSplitArea() {
    const wrap = document.getElementById('timer-page-flex-wrap');
    const top = document.getElementById('timer-page-top');
    const sc = document.getElementById('split-container');
    if (!wrap || !top || !sc) return;

    const reset = () => {
        top.style.flex = ''; top.style.height = '';
        sc.style.flex = ''; sc.style.height = ''; sc.style.minHeight = '';
    };
    const onTimerMobile = isMobileNavViewport() && currentMobileSection === 'timer';
    const rows = sc.querySelectorAll('tbody tr');
    if (!onTimerMobile || !wrap.classList.contains('has-splits') || rows.length === 0) { reset(); return; }

    // Height of the header + room for 10 rows (opens fully on the first split)
    const head = sc.querySelector('thead');
    const rowH = rows[0].offsetHeight || 23;
    const listH = (head ? head.offsetHeight : 0) + rowH * SPLIT_VISIBLE_MAX + 2; // +2 container border

    sc.style.flex = 'none';
    sc.style.minHeight = '0';
    sc.style.height = `${listH}px`;
    top.style.height = '';
    top.style.flex = '0 0 auto'; // take exactly what the card needs

    // Never squeeze Today below its minimum - shrink the list instead
    const wrapH = wrap.clientHeight;
    const maxTop = wrapH - TODAY_MIN_PX - 10; // 10 = gap between sections
    if (wrapH > 0 && top.offsetHeight > maxTop) {
        const extra = top.offsetHeight - maxTop;
        sc.style.height = `${Math.max(60, listH - extra)}px`;
    }
}

// Slides the frosted-glass highlight (.mobile-nav-glass) to sit exactly
// behind whichever tab is currently active, by measuring that button's
// real position/width and moving the glass element there with a CSS
// transform - one shared element animating between positions, rather
// than a background color swap on each button (which wouldn't have any
// "sliding" motion to it at all).
// Slides the frosted-glass highlight (.mobile-nav-glass) to sit exactly
// behind whichever tab is currently active, by measuring that button's
// real position and moving the glass element there with a CSS
// transform - one shared element animating between positions, rather
// than a background color swap on each button.
//
// IMPORTANT for performance: width is set here but deliberately NOT
// included in the CSS transition (see .mobile-nav-glass), and only
// actually changes on first positioning or a real resize - never on a
// plain tab switch. All 6 tabs are equal width by design (flex: 1 in
// the nav), so there's never a real reason to re-animate it between
// switches. Combining a width transition with backdrop-filter (already
// one of the more expensive things a browser renders) was forcing a
// full layout recalculation on every frame of every tab switch, which
// is what was actually causing the visible lag - not the glass blur by
// itself. Tab switching now moves via transform alone, which the
// browser can composite on the GPU without touching layout at all.
function updateMobileNavGlassPosition() {
    const nav = document.getElementById('mobile-bottom-nav');
    const glass = document.getElementById('mobile-nav-glass');
    const activeBtn = document.querySelector('.mobile-tab-btn.active');
    if (!nav || !glass || !activeBtn) return;

    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetX = btnRect.left - navRect.left;

    // Only touches width if it's actually different from last time
    // (first call, or a real resize) - never on an ordinary tab switch,
    // so switching tabs is a pure, cheap transform animation.
    const targetWidth = `${btnRect.width}px`;
    if (glass.style.width !== targetWidth) glass.style.width = targetWidth;

    glass.style.transform = `translateX(${offsetX}px)`;
    glass.classList.add('positioned');
}
window.addEventListener('resize', () => { if (isMobileNavViewport()) updateMobileNavGlassPosition(); });

// On phone widths, the "Lodge Time Budgeter" title bar (Home / Account
// / Theme buttons) only shows on the Timer tab - everywhere else it was
// just eating space above content that's already switched by the tab
// bar. Desktop/tablet keeps it on every "page", unchanged - this class
// only has any effect inside the max-width:768px media query in the CSS.
function updateMobileHeaderVisibility() {
    const header = document.querySelector('.header-container');
    if (!header) return;
    const isMobile = document.body.classList.contains('mobile-nav-mode');
    header.classList.toggle('mobile-header-hidden', isMobile && currentMobileSection !== 'timer');
}

// Fades out the header icon row's "swipe for more" edge hint once
// you've scrolled close enough to the end that there's nothing left to
// reveal - otherwise it would keep implying more content past the last
// button forever. See .header-actions-wrap::after in the CSS.
function updateHeaderActionsScrollHint() {
    const wrap = document.getElementById('header-actions-wrap');
    const row = document.getElementById('header-actions');
    if (!wrap || !row) return;
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    wrap.classList.toggle('at-scroll-end', atEnd);
}
(function setupHeaderActionsScrollHint() {
    const row = document.getElementById('header-actions');
    if (!row) return;
    row.addEventListener('scroll', updateHeaderActionsScrollHint, { passive: true });
    window.addEventListener('resize', updateHeaderActionsScrollHint);
    updateHeaderActionsScrollHint();
})();

// Prevents the native <details> collapse behavior on tab-controlled
// sections while in mobile-nav mode - otherwise tapping a section's
// header (still visible as a plain label) would collapse its content
// even though a bottom-nav tab is what controls visibility now.
function preventDetailsToggleInMobileNav(e) {
    if (document.body.classList.contains('mobile-nav-mode')) {
        e.preventDefault();
    }
}

// Tracks whether the page was last laid out in mobile-nav mode or not,
// so refreshMobileNavForViewport can skip all its work (including the
// section refresh above) unless the viewport has actually crossed the
// 768px breakpoint. Without this, the mobile browser's address bar
// showing/hiding while you scroll fires plain `resize` events with no
// real width change, and re-running the mobile-nav setup on every one
// of those is what caused the page to keep snapping back to the top.
let lastMobileNavViewportState = null;

function refreshMobileNavForViewport() {
    const isMobile = isMobileNavViewport();
    if (isMobile === lastMobileNavViewportState) return;
    lastMobileNavViewportState = isMobile;

    const nav = document.getElementById('mobile-bottom-nav');
    if (isMobile) {
        document.body.classList.add('mobile-nav-mode');
        if (nav) nav.style.display = 'flex';
        // A section could have been collapsed via its native <details>
        // toggle before the viewport shrank down to mobile width -
        // force every tab-controlled section back open so the tab bar
        // always has something to show.
        document.querySelectorAll('[data-mobile-section]').forEach(el => {
            if (el.tagName === 'DETAILS' && !el.open) el.open = true;
        });
        setMobileSection();
    } else {
        document.body.classList.remove('mobile-nav-mode');
        if (nav) nav.style.display = 'none';
        document.querySelectorAll('[data-mobile-section]').forEach(el => {
            el.classList.remove('mobile-section-hidden');
        });
    }
    updateMobileHeaderVisibility();
}

document.querySelectorAll('[data-mobile-section]').forEach(el => {
    if (el.tagName === 'DETAILS') {
        const summary = el.querySelector(':scope > summary.details-summary');
        if (summary) summary.addEventListener('click', preventDetailsToggleInMobileNav);
    }
});

window.addEventListener('resize', refreshMobileNavForViewport);
refreshMobileNavForViewport();
setMobileNotesView('list'); // starting screen for the mobile Notes tab - the full list, not a note
refreshCardStartTimeSuggestion(); // Log Time card opens in Hours mode by default - give Start Time a sensible first value
applyTranslations(); // paint the static UI in the saved/detected language immediately, before auth/cloud data even arrives

// --- FIRST-TIME WALKTHROUGH / REPLAYABLE TOUR ---
// Auto-starts once for a genuinely fresh install (see
// maybeAutoStartWalkthrough below, called at the very end of this file);
// anyone with existing data never sees it unprompted. Always reachable
// again afterward via the ❓ Help button in the header.
const walkthroughSteps = [
    {
        titleKey: 'walkthrough.step1Title',
        textKey: 'walkthrough.step1Text'
    },
    {
        target: '.live-timer-bar',
        mobileSection: 'timer',
        titleKey: 'walkthrough.step2Title',
        textKey: 'walkthrough.step2Text'
    },
    {
        target: '#today-strip-section',
        mobileSection: 'timer',
        titleKey: 'walkthrough.step3Title',
        textKey: 'walkthrough.step3Text'
    },
    {
        target: '#planner-section',
        mobileSection: 'plan',
        titleKey: 'walkthrough.step4Title',
        textKey: 'walkthrough.step4Text'
    },
    {
        target: '#log-time-card',
        mobileSection: 'log',
        titleKey: 'walkthrough.step5Title',
        textKey: 'walkthrough.step5Text'
    },
    {
        target: '#kanban-section',
        mobileSection: 'board',
        titleKey: 'walkthrough.step6Title',
        textKey: 'walkthrough.step6Text'
    },
    {
        target: '#notes-section',
        mobileSection: 'notes',
        titleKey: 'walkthrough.step7Title',
        textKey: 'walkthrough.step7Text'
    },
    {
        target: '#goals-section',
        mobileSection: 'stats',
        titleKey: 'walkthrough.step8Title',
        textKey: 'walkthrough.step8Text'
    },
    {
        titleKey: 'walkthrough.step9Title',
        textKey: 'walkthrough.step9Text'
    }
];

let walkthroughIndex = 0;

function startWalkthrough() {
    walkthroughIndex = 0;
    showWalkthroughStep(0);
}

function clearWalkthroughSpotlight() {
    document.querySelectorAll('.walkthrough-spotlight').forEach(el => el.classList.remove('walkthrough-spotlight'));
}

// A couple of elements (the live timer bar, the mobile bottom nav
// items) exist twice in the DOM - once for desktop, once for mobile -
// with CSS hiding whichever one doesn't apply. This picks whichever
// copy is actually on screen right now, falling back to the first
// match if neither is (e.g. mid-layout-shift).
function getVisibleWalkthroughTarget(selector) {
    const matches = document.querySelectorAll(selector);
    for (const el of matches) {
        if (el.offsetParent !== null) return el;
    }
    return matches[0] || null;
}

function positionWalkthroughPopover(targetEl) {
    const pop = document.getElementById('walkthrough-popover');
    if (!pop) return;

    if (!targetEl) {
        pop.style.transform = 'translate(-50%, -50%)';
        pop.style.top = '50%';
        pop.style.left = '50%';
        return;
    }

    pop.style.transform = 'none';
    const rect = targetEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;

    let top = rect.bottom + margin;
    if (top + popRect.height > window.innerHeight - margin) {
        top = rect.top - popRect.height - margin;
    }
    top = Math.max(margin, Math.min(top, window.innerHeight - popRect.height - margin));

    let left = rect.left;
    left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
}

function showWalkthroughStep(i) {
    const step = walkthroughSteps[i];
    if (!step) { endWalkthrough(); return; }
    clearWalkthroughSpotlight();
    walkthroughIndex = i;

    // Switch to the right mobile tab first, and make sure a desktop
    // <details> section is actually open, so the target is guaranteed
    // to exist on screen before we try to point at it.
    if (step.mobileSection && isMobileNavViewport()) {
        setMobileSection(step.mobileSection);
    }

    let targetEl = null;
    if (step.target) {
        targetEl = getVisibleWalkthroughTarget(step.target);
        if (targetEl) {
            const detailsAncestor = targetEl.closest('details');
            if (detailsAncestor && !detailsAncestor.open) detailsAncestor.open = true;
        }
    }

    const overlay = document.getElementById('walkthrough-overlay');
    const pop = document.getElementById('walkthrough-popover');
    const progress = document.getElementById('walkthrough-progress');
    const title = document.getElementById('walkthrough-title');
    const text = document.getElementById('walkthrough-text');
    const backBtn = document.getElementById('walkthrough-back-btn');
    const nextBtn = document.getElementById('walkthrough-next-btn');

    if (progress) progress.innerText = t('walkthrough.stepOf', { current: i + 1, total: walkthroughSteps.length });
    if (title) title.innerText = t(step.titleKey);
    if (text) text.innerText = t(step.textKey);
    if (backBtn) backBtn.disabled = i === 0;
    if (nextBtn) nextBtn.innerText = i === walkthroughSteps.length - 1 ? t('walkthrough.done') : t('walkthrough.next');

    if (overlay) overlay.style.display = targetEl ? 'none' : 'block';
    if (pop) pop.style.display = 'block';

    if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('walkthrough-spotlight');
        // scrollIntoView is async, so measuring right away would grab
        // the popover's pre-scroll position - give it a beat to land.
        setTimeout(() => positionWalkthroughPopover(targetEl), 260);
    } else {
        positionWalkthroughPopover(null);
    }
}

function walkthroughNext() {
    if (walkthroughIndex >= walkthroughSteps.length - 1) {
        endWalkthrough();
    } else {
        showWalkthroughStep(walkthroughIndex + 1);
    }
}

function walkthroughBack() {
    if (walkthroughIndex > 0) showWalkthroughStep(walkthroughIndex - 1);
}

function endWalkthrough() {
    clearWalkthroughSpotlight();
    document.getElementById('walkthrough-overlay')?.style.setProperty('display', 'none');
    document.getElementById('walkthrough-popover')?.style.setProperty('display', 'none');
    localStorage.setItem('walkthroughDone', '1');
}

window.addEventListener('resize', () => {
    const pop = document.getElementById('walkthrough-popover');
    if (!pop || pop.style.display === 'none') return;
    const step = walkthroughSteps[walkthroughIndex];
    const targetEl = step && step.target ? getVisibleWalkthroughTarget(step.target) : null;
    positionWalkthroughPopover(targetEl);
});

// Only ever auto-starts for a genuinely fresh install with no data at
// all - anyone who already has entries, backlog items, notes, or goals
// is treated as an existing user and gets marked "done" immediately
// instead, so updating to this version never surprises them with an
// unrequested tour. New users still get it exactly once; everyone can
// always replay it from the Help button regardless. Called from
// bootAppWithSession() once real data has actually finished loading -
// calling it any earlier would see the still-empty in-memory defaults
// for EVERY user, new or not, since the real data only arrives
// asynchronously after Supabase auth resolves.
function maybeAutoStartWalkthrough() {
    if (localStorage.getItem('walkthroughDone')) return;
    const hasExistingData =
        Object.keys(timeData || {}).length > 0 ||
        (backlogItems && backlogItems.length > 0) ||
        (notesData && notesData.length > 0) ||
        Object.keys(categoryGoals || {}).length > 0;
    if (hasExistingData) {
        localStorage.setItem('walkthroughDone', '1');
        return;
    }
    startWalkthrough();
}


// Tapping outside the note's paragraphs hides the active paragraph's controls
document.addEventListener('click', (e) => {
    if (!e.target.closest('.note-text-block-wrap')) {
        document.querySelectorAll('.note-text-block-wrap.block-active').forEach(w => w.classList.remove('block-active'));
    }
});


// =========================================================
// OFFLINE COPY + VIEW-ONLY MODE (installed app without signal)
// A copy of your data is kept on this device (IndexedDB - roomier than
// localStorage). It's refreshed every time data loads from the cloud
// and whenever the app goes to the background. With no signal, the app
// shows that copy read-only; saving is blocked (isLoadingCloudData stays
// true) so an offline device can never overwrite the real cloud data.
// =========================================================
var offlineViewMode = false;

function openOfflineDb() {
    return new Promise((resolve, reject) => {
        if (!('indexedDB' in window)) { reject(new Error('no indexedDB')); return; }
        const req = indexedDB.open('nabu-offline', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('snapshots');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function saveOfflineSnapshot(userId, data) {
    try {
        const db = await openOfflineDb();
        const tx = db.transaction('snapshots', 'readwrite');
        tx.objectStore('snapshots').put({ savedAt: Date.now(), data: JSON.parse(JSON.stringify(data)) }, userId);
    } catch (_) { /* best effort - never blocks the app */ }
}

async function readOfflineSnapshot(userId) {
    try {
        const db = await openOfflineDb();
        return await new Promise((resolve) => {
            const req = db.transaction('snapshots', 'readonly').objectStore('snapshots').get(userId);
            req.onsuccess = () => resolve(req.result ? req.result.data : null);
            req.onerror = () => resolve(null);
        });
    } catch (_) { return null; }
}

// Keep the device copy current with edits made during this session
// (only when data really loaded - never while offline or mid-load).
function refreshOfflineSnapshotFromMemory() {
    if (!currentUser || isLoadingCloudData || offlineViewMode || sessionOverridden) return;
    try { saveOfflineSnapshot(currentUser.id, buildSyncPayload()); } catch (_) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') refreshOfflineSnapshotFromMemory(); });
window.addEventListener('pagehide', refreshOfflineSnapshotFromMemory);

function enterOfflineViewMode() {
    offlineViewMode = true;
    document.body.classList.add('offline-view-mode');
    if (document.getElementById('offline-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'offline-banner';
    banner.className = 'offline-banner';
    banner.innerHTML = '📴 <b>Offline</b> – view only. Changes made now won’t be saved. Nabu will refresh when you’re back online.';
    document.body.appendChild(banner);
}

window.addEventListener('online', () => {
    if (offlineViewMode) location.reload(); // back online: load the real, fresh data
});

// =========================================================
// INSTALLABLE APP: background script + install banner
// =========================================================
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('nabu-sw.js').catch(err => console.warn('Service worker not registered:', err));
    });
}

var isStandaloneApp = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
var deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    // Android/Chrome: keep the browser's install prompt for our own button
    e.preventDefault();
    deferredInstallPrompt = e;
    showInstallBanner('android');
});

function showInstallBanner(kind) {
    if (isStandaloneApp()) return;
    try { if (localStorage.getItem('installBannerDismissed') === '1') return; } catch (_) {}
    if (document.getElementById('install-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'install-banner';
    banner.className = 'install-banner';
    const text = kind === 'android'
        ? '📲 <b>Install Nabu</b> on your phone for the full app experience.'
        : '📲 <b>Install Nabu:</b> tap <b>Share</b> <span class="install-share-icon">⬆︎</span> then <b>Add to Home Screen</b>.';
    banner.innerHTML = `
        <div class="install-banner-text">${text}</div>
        ${kind === 'android' ? '<button type="button" class="install-banner-btn" id="install-banner-btn">Install</button>' : ''}
        <button type="button" class="install-banner-close" aria-label="Close">✕</button>`;
    document.body.appendChild(banner);
    banner.querySelector('.install-banner-close').addEventListener('click', () => {
        try { localStorage.setItem('installBannerDismissed', '1'); } catch (_) {}
        banner.remove();
    });
    const btn = banner.querySelector('#install-banner-btn');
    if (btn) btn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch (_) {}
        deferredInstallPrompt = null;
        banner.remove();
    });
}

// iPhone/iPad Safari has no install prompt - show the how-to instead
(function maybeShowIosInstallBanner() {
    const ua = navigator.userAgent || '';
    const isIos = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    if (isIos && isSafari && !isStandaloneApp()) setTimeout(() => showInstallBanner('ios'), 3000);
})();


// =========================================================
// PAYMENTS (Paddle) - Upgrade to Pro
// Public values only: the client-side token and price IDs are meant to
// be visible in website code. Secret keys never go here.
// Switch PADDLE_ENV to 'production' (with the live token and live price
// IDs) once Paddle approves the account.
// =========================================================
var PADDLE_ENV = 'sandbox';
var PADDLE_CLIENT_TOKEN = 'test_5200e1025850bdfe448391ebcbb';
var PADDLE_PRICES = {
    monthly: 'pri_01m7vmy1z2ncjpz65391yjnnxq', // US$4.99 / month
    yearly: 'pri_01m7vmyngd8m3bzmbktdbjagzm'   // US$39.99 / year
};
var paddleReady = false;

function initPaddle() {
    if (paddleReady || !window.Paddle) return;
    try {
        if (PADDLE_ENV === 'sandbox') window.Paddle.Environment.set('sandbox');
        window.Paddle.Initialize({ token: PADDLE_CLIENT_TOKEN, eventCallback: handlePaddleEvent });
        paddleReady = true;
    } catch (err) {
        console.warn('Paddle could not start:', err);
    }
}
// In case the Paddle script finished loading before this file ran
if (window.Paddle) initPaddle();

function handlePaddleEvent(event) {
    if (!event || !event.name) return;
    if (event.name === 'checkout.completed') {
        closeUpgradeModal();
        showUpgradeNotice('🎉 Thank you! Your payment went through. Activating Nabu Pro…');
        waitForProActivation();
    }
}

function openUpgradeModal(reason) {
    if (document.getElementById('upgrade-modal')) return;
    if (typeof reason !== 'string') reason = ''; // called from a click: no reason
    const modal = document.createElement('div');
    modal.id = 'upgrade-modal';
    modal.className = 'upgrade-modal-overlay';
    modal.innerHTML = `
        <div class="upgrade-modal" role="dialog" aria-label="Upgrade to Nabu Pro">
            <button type="button" class="upgrade-close" aria-label="Close" onclick="closeUpgradeModal()">✕</button>
            ${reason ? `<div class="upgrade-reason">🔒 ${escapeHtml(reason)}</div>` : ''}
            <div class="upgrade-title">⭐ Nabu Pro</div>
            <div class="upgrade-sub">Unlimited notes, voice notes and photos, unlimited Kanban projects, and backups &amp; exports.</div>
            <button type="button" class="upgrade-plan" onclick="startProCheckout('yearly')">
                <span class="upgrade-plan-name">Yearly <span class="upgrade-save">−33%</span></span>
                <span class="upgrade-plan-price">US$39.99 <small>/ year</small></span>
            </button>
            <button type="button" class="upgrade-plan" onclick="startProCheckout('monthly')">
                <span class="upgrade-plan-name">Monthly</span>
                <span class="upgrade-plan-price">US$4.99 <small>/ month</small></span>
            </button>
            <div class="upgrade-fine">Cancel anytime. Payments are handled securely by Paddle. <a href="pricing.html" target="_blank">Compare plans</a> · <a href="terms.html" target="_blank">Terms</a></div>
        </div>`;
    modal.addEventListener('click', (e) => { if (e.target === modal) closeUpgradeModal(); });
    document.body.appendChild(modal);
}

function closeUpgradeModal() {
    document.getElementById('upgrade-modal')?.remove();
}

function startProCheckout(plan) {
    // Pro is tied to the account, so you need to be logged in first
    if (!currentUser) {
        closeUpgradeModal();
        showUpgradeNotice('Log in or create an account first, then tap Upgrade to Pro again.');
        if (typeof openAuthModal === 'function') openAuthModal();
        return;
    }
    if (offlineViewMode || !navigator.onLine) {
        showUpgradeNotice('You need an internet connection to upgrade.');
        return;
    }
    initPaddle();
    if (!paddleReady) {
        showUpgradeNotice('The payment window is still loading - try again in a few seconds.');
        return;
    }
    closeUpgradeModal();
    window.Paddle.Checkout.open({
        items: [{ priceId: PADDLE_PRICES[plan], quantity: 1 }],
        customer: { email: currentUser.email },
        // lets Paddle's notifications say exactly which Nabu account paid
        customData: { user_id: currentUser.id },
        settings: {
            displayMode: 'overlay',
            theme: document.body.classList.contains('light-theme') ? 'dark' : 'light'
        }
    });
}

function showUpgradeNotice(message) {
    document.getElementById('upgrade-notice')?.remove();
    const n = document.createElement('div');
    n.id = 'upgrade-notice';
    n.className = 'upgrade-notice';
    n.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" aria-label="Close" onclick="this.parentElement.remove()">✕</button>`;
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 8000);
}


// =========================================================
// PRO STATUS - read from the "subscriptions" table, which only the
// paddle-webhook function (server side) can write. Users can only read
// their own row, so nobody can make themselves Pro from the browser.
// =========================================================
// Paddle's customer portal (cancel, change card, invoices). Public link
// from Paddle -> Settings -> Customer portal. Empty until it's set.
var PADDLE_CUSTOMER_PORTAL_URL = 'https://sandbox-customer-portal.paddle.com/cpl_01m7vmqkzr6marpxd3c5h5qfqb'; // sandbox - replace with the live portal link when going live
var PRO_STATUSES = ['active', 'trialing', 'past_due']; // past_due: keep access while Paddle retries the card
var proSubscription; // undefined = not checked yet, null = no subscription

function isProUser() {
    return !!(proSubscription && PRO_STATUSES.includes(proSubscription.status));
}

async function refreshProStatus() {
    if (!currentUser || offlineViewMode) return isProUser();
    try {
        const { data, error } = await supabaseClient
            .from('subscriptions')
            .select('status, plan, current_period_end')
            .eq('user_id', currentUser.id)
            .maybeSingle();
        if (error) throw error;
        setProStatus(data || null);
    } catch (err) {
        console.warn('Could not check Pro status:', err && err.message ? err.message : err);
    }
    return isProUser();
}

function setProStatus(sub) {
    proSubscription = sub;
    const pro = isProUser();
    document.body.classList.toggle('is-pro', pro);
    const btn = document.getElementById('upgrade-pro-btn');
    if (btn) {
        const label = btn.querySelector('span:last-child');
        const trialDays = !pro ? trialDaysLeft() : 0;
        if (label) label.textContent = pro ? 'Pro · Manage subscription' : (trialDays > 0 ? `Upgrade to Pro · Trial: ${trialDays} day${trialDays === 1 ? '' : 's'} left` : 'Upgrade to Pro');
        btn.title = pro ? 'Your Nabu Pro subscription' : 'Upgrade to Nabu Pro';
        btn.onclick = pro ? openManageSubscription : openUpgradeModal;
    }
    const avatar = document.getElementById('user-avatar-circle');
    if (avatar) avatar.classList.toggle('avatar-pro', pro);
    if (sub !== null || currentUser) maybeShowTrialNotice();
}

// Right after paying, Paddle's notification takes a few seconds to
// reach the server - check every 3 seconds for up to a minute.
async function waitForProActivation() {
    for (let i = 0; i < 20; i++) {
        await new Promise(r => setTimeout(r, 3000));
        if (await refreshProStatus()) {
            showUpgradeNotice('⭐ You’re now Nabu Pro. Thank you for supporting Nabu!');
            return;
        }
    }
    showUpgradeNotice('Your payment went through. Pro is taking longer than usual to activate - it will show up shortly, or reopen Nabu in a minute.');
}

function openManageSubscription() {
    const sub = proSubscription || {};
    const renew = sub.current_period_end ? new Date(sub.current_period_end).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : null;
    const planLabel = sub.plan === 'yearly' ? 'Yearly · US$39.99' : sub.plan === 'monthly' ? 'Monthly · US$4.99' : 'Pro';
    const statusNote = sub.status === 'past_due'
        ? '<div class="manage-warn">⚠️ Your last payment didn’t go through. Please update your card to keep Pro.</div>'
        : '';
    const portalBtn = PADDLE_CUSTOMER_PORTAL_URL
        ? `<a class="upgrade-plan manage-portal-btn" href="${PADDLE_CUSTOMER_PORTAL_URL}" target="_blank" rel="noopener">Cancel, change card or see invoices →</a>`
        : `<div class="upgrade-fine">To cancel or change your card, use the link in the receipt email from Paddle, or write to <a href="mailto:defytheoddsfractal@gmail.com">defytheoddsfractal@gmail.com</a>.</div>`;
    document.getElementById('upgrade-modal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'upgrade-modal';
    modal.className = 'upgrade-modal-overlay';
    modal.innerHTML = `
        <div class="upgrade-modal" role="dialog" aria-label="Your Nabu Pro subscription">
            <button type="button" class="upgrade-close" aria-label="Close" onclick="closeUpgradeModal()">✕</button>
            <div class="upgrade-title">⭐ You’re Nabu Pro</div>
            <div class="upgrade-sub">Plan: <b>${planLabel}</b>${renew ? `<br>Renews on <b>${renew}</b>` : ''}</div>
            ${statusNote}
            ${portalBtn}
        </div>`;
    modal.addEventListener('click', (e) => { if (e.target === modal) closeUpgradeModal(); });
    document.body.appendChild(modal);
}

// Check again when coming back to the app (e.g. after cancelling in the portal)
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && currentUser) refreshProStatus();
});


// =========================================================
// FREE PLAN LIMITS + 14-DAY TRIAL
// Nothing is ever deleted: over the limit you keep everything, you just
// can't add more until you upgrade. Pro (or the trial) removes the limits.
// =========================================================
var FREE_NOTES_LIMIT = 20;
var FREE_BOARD_PROJECTS_LIMIT = 1;
var TRIAL_DAYS = 14;
var TRIAL_LAUNCH_DATE = Date.parse('2026-11-20T00:00:00Z'); // accounts older than this get their 14 days from launch

function trialEndsAt() {
    if (!currentUser) return 0;
    const created = Date.parse(currentUser.created_at || '') || Date.now();
    return Math.max(created, TRIAL_LAUNCH_DATE) + TRIAL_DAYS * 24 * 60 * 60 * 1000;
}
function trialDaysLeft() {
    const ms = trialEndsAt() - Date.now();
    return ms > 0 ? Math.ceil(ms / (24 * 60 * 60 * 1000)) : 0;
}
function hasProAccess() {
    return isProUser() || trialDaysLeft() > 0;
}

// Once a day, remind trial users how many days are left
function maybeShowTrialNotice() {
    if (!currentUser || isProUser()) return;
    const days = trialDaysLeft();
    const key = 'trialNoticeShown:' + new Date().toDateString();
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch (_) { return; }
    if (days > 0) {
        showUpgradeNotice(`⭐ You're on the free Nabu Pro trial: ${days} day${days === 1 ? '' : 's'} left.`);
    }
}

// Wraps an existing feature so free users get the Upgrade window instead.
// `blocked` decides, per call, whether this particular use needs Pro.
function requirePro(fnName, reason, blocked) {
    const original = window[fnName];
    if (typeof original !== 'function') return;
    window[fnName] = function (...args) {
        const isBlocked = blocked ? blocked.apply(this, args) : true;
        if (!isBlocked) return original.apply(this, args);
        const decide = () => {
            if (hasProAccess()) return original.apply(this, args);
            const why = typeof reason === 'function' ? reason() : reason;
            if (!currentUser) {
                showUpgradeNotice(why + ' Log in to start your free 14-day Pro trial.');
                if (typeof openAuthModal === 'function') openAuthModal();
            } else {
                openUpgradeModal(why);
            }
        };
        // Pro status still loading (first seconds after opening): check first
        if (currentUser && proSubscription === undefined && !offlineViewMode) return refreshProStatus().then(decide);
        return decide();
    };
}

requirePro('createNote', `The free plan includes up to ${FREE_NOTES_LIMIT} notes.`, () => notesData.length >= FREE_NOTES_LIMIT);
requirePro('duplicateCurrentNote', `The free plan includes up to ${FREE_NOTES_LIMIT} notes.`, () => notesData.length >= FREE_NOTES_LIMIT);
requirePro('toggleNoteRecording', 'Voice notes are a Pro feature.', () => !noteRecordingIsActive); // stopping an active recording is always allowed
requirePro('triggerPhotoUpload', 'Photos are a Pro feature.');
requirePro('addPhotoFilesToCurrentNote', 'Photos are a Pro feature.');
requirePro('submitNewBoardProject', `The free plan includes ${FREE_BOARD_PROJECTS_LIMIT} Kanban project.`, () => {
    const input = document.getElementById('board-project-new-input');
    const name = input ? input.value.trim() : '';
    return !!name && !boardProjects.includes(name) && boardProjects.length >= FREE_BOARD_PROJECTS_LIMIT;
});
requirePro('exportData', 'Exports and backups are a Pro feature.');
requirePro('exportAllNotes', 'Exports and backups are a Pro feature.');
requirePro('exportCurrentNote', 'Exports and backups are a Pro feature.');
requirePro('linkDropboxAccount', 'Dropbox backups are a Pro feature.');
// Automatic (silent) Dropbox backups just skip quietly on the free plan
(function () {
    const original = window.backupNowToDropbox;
    if (typeof original !== 'function') return;
    window.backupNowToDropbox = function (silent, ...rest) {
        if (!hasProAccess()) {
            if (!silent) openUpgradeModal('Dropbox backups are a Pro feature.');
            return;
        }
        return original.call(this, silent, ...rest);
    };
})();


// =========================================================
// HOLD-TO-MOVE for voice notes and photos (works with a finger or mouse)
// Press and hold ~0.4s -> the block lifts (phone vibrates) -> drag up or
// down; a line shows where it will land and the page scrolls near the
// edges -> let go to drop it there. Moving the finger before the hold
// completes is treated as a normal scroll, so scrolling isn't affected.
// =========================================================
var noteBlockHoldDragActive = false;

// While a block is being dragged, stop the page from scrolling under the finger
document.addEventListener('touchmove', (e) => {
    if (noteBlockHoldDragActive) e.preventDefault();
}, { passive: false });

function findScrollParent(el) {
    for (let n = el && el.parentElement; n && n !== document.body; n = n.parentElement) {
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 4) return n;
    }
    return null; // the page itself scrolls
}
function scrollPosOf(scroller) { return scroller ? scroller.scrollTop : window.scrollY; }
// Scrolls the inner box if it can still move that way, otherwise the page
function scrollNotesBy(scroller, dy) {
    if (scroller) {
        const before = scroller.scrollTop;
        scroller.scrollTop += dy;
        if (scroller.scrollTop !== before) return;
    }
    window.scrollBy(0, dy);
}

// How a voice note / photo gets picked up:
//  - the grip (⋮⋮ / ⠿): drag right away, with a finger or a mouse
//  - mouse anywhere else on it: click-and-drag (a plain click still works)
//  - finger anywhere else on it: press and hold ~0.4s, then drag
//    (moving before that = normal scrolling)
function enableHoldToMoveBlock(wrap, target, block, shouldIgnore) {
    const HOLD_MS = 400, MOVE_CANCEL_PX = 8, MOUSE_START_PX = 6;
    target.style.webkitTouchCallout = 'none';
    target.addEventListener('contextmenu', (e) => { if (wrap.classList.contains('block-lifted') || wrap._holdTimer) e.preventDefault(); });

    target.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (shouldIgnore && shouldIgnore(e.target, e)) return;
        const onGrip = !!e.target.closest('.note-drag-grip');
        const isMouse = e.pointerType === 'mouse';
        const startX = e.clientX, startY = e.clientY;
        const pointerId = e.pointerId;
        let lifted = false, lastY = startY;
        let container = null, scroller = null, startScroll = 0, indicator = null, insertIdx = -1, rafId = 0;
        let splitTarget = null;

        const others = () => [...container.children].filter(el => el.dataset && el.dataset.blockId && el !== wrap);
        const placeIndicator = () => {
            const list = others();
            const cRect = container.getBoundingClientRect();
            splitTarget = null;
            let y = null;
            for (const el of list) { // over a multi-line text block: between its lines
                const ta = el.querySelector && el.querySelector('.note-text-block');
                if (!ta) continue;
                const r = el.getBoundingClientRect();
                if (lastY < r.top || lastY > r.bottom) continue;
                const bounds = textLineBoundaries(ta);
                let best = 0;
                for (let k = 1; k < bounds.length; k++) if (Math.abs(bounds[k] - lastY) < Math.abs(bounds[best] - lastY)) best = k;
                if (best > 0 && best < bounds.length - 1) { splitTarget = { blockId: el.dataset.blockId, line: best }; y = bounds[best]; }
                break;
            }
            if (!splitTarget) {
                insertIdx = list.length;
                for (let i = 0; i < list.length; i++) {
                    const r = list[i].getBoundingClientRect();
                    if (lastY < r.top + r.height / 2) { insertIdx = i; break; }
                }
                if (list.length === 0) y = cRect.top;
                else if (insertIdx < list.length) y = list[insertIdx].getBoundingClientRect().top - 3;
                else y = list[list.length - 1].getBoundingClientRect().bottom + 3;
            }
            indicator.style.top = `${y}px`;
            indicator.style.left = `${cRect.left}px`;
            indicator.style.width = `${cRect.width}px`;
        };
        const follow = () => {
            const dy = lastY - startY + (scrollPosOf(scroller) - startScroll);
            wrap.style.transform = `translateY(${dy}px)`;
            placeIndicator();
        };
        const autoScroll = () => {
            if (!lifted) return;
            const box = scroller ? scroller.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
            const narrow = window.innerWidth <= 768;
            const top = Math.max(box.top, 0) + 70;
            const bottom = Math.min(box.bottom, window.innerHeight) - (narrow ? 170 : 70); // phone: clear of the toolbar + nav
            let step = 0;
            if (lastY < top) step = -Math.min(30, Math.ceil((top - lastY) / 4) + 2);
            else if (lastY > bottom) step = Math.min(30, Math.ceil((lastY - bottom) / 4) + 2);
            if (step) { scrollNotesBy(scroller, step); follow(); }
            rafId = requestAnimationFrame(autoScroll);
        };

        const lift = () => {
            wrap._holdTimer = null;
            container = document.getElementById('note-blocks-container');
            if (!container || !wrap.isConnected) return cleanup();
            lifted = true;
            noteBlockHoldDragActive = true;
            scroller = findScrollParent(container);
            startScroll = scrollPosOf(scroller);
            if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
            wrap.classList.add('block-lifted');
            document.body.classList.add('note-block-dragging');
            indicator = document.createElement('div');
            indicator.className = 'note-block-drop-line';
            document.body.appendChild(indicator);
            if (navigator.vibrate && !isMouse) navigator.vibrate(30);
            follow();
            rafId = requestAnimationFrame(autoScroll);
        };

        const onMove = (ev) => {
            if (ev.pointerId !== pointerId) return;
            lastY = ev.clientY;
            if (!lifted) {
                const moved = Math.max(Math.abs(ev.clientX - startX), Math.abs(ev.clientY - startY));
                if (isMouse) { if (moved > MOUSE_START_PX) { ev.preventDefault(); lift(); } return; }
                if (moved > MOVE_CANCEL_PX) cleanup(); // finger moved before the hold: it's a scroll
                return;
            }
            ev.preventDefault();
            follow();
        };
        const onUp = (ev) => {
            if (ev.pointerId !== pointerId) return;
            const wasLifted = lifted;
            const dropIdx = insertIdx, dropSplit = splitTarget, dropY = lastY;
            cleanup();
            if (!wasLifted || ev.type === 'pointercancel') return;
            ev.preventDefault();
            if (dropSplit) moveNoteBlockIntoText(block.id, dropSplit.blockId, dropSplit.line, dropY);
            else if (dropIdx >= 0) moveNoteBlockToIndex(block.id, dropIdx, dropY);
        };
        const cleanup = () => {
            clearTimeout(wrap._holdTimer); wrap._holdTimer = null;
            cancelAnimationFrame(rafId);
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerup', onUp);
            document.removeEventListener('pointercancel', onUp);
            if (indicator) indicator.remove();
            wrap.classList.remove('block-lifted');
            document.body.classList.remove('note-block-dragging');
            wrap.style.transform = '';
            noteBlockHoldDragActive = false;
            if (lifted) { // swallow the click that follows a drop
                const stop = (ce) => { ce.stopPropagation(); ce.preventDefault(); };
                window.addEventListener('click', stop, { capture: true, once: true });
                setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 400);
            }
            lifted = false;
        };

        document.addEventListener('pointermove', onMove, { passive: false });
        document.addEventListener('pointerup', onUp);
        document.addEventListener('pointercancel', onUp);
        if (onGrip) { e.preventDefault(); lift(); }          // grip: drag right away
        else if (!isMouse) wrap._holdTimer = setTimeout(lift, HOLD_MS); // finger: hold first
        // mouse: starts as soon as it moves a few pixels (see onMove)
    });
}

// After a block moves, the note is redrawn - keep the page from jumping:
// put the moved block back exactly where it was dropped on screen.
function keepBlockAtScreenY(blockId, screenY) {
    if (typeof screenY !== 'number') return;
    const container = document.getElementById('note-blocks-container');
    const scroller = container ? findScrollParent(container) : null;
    const before = scrollPosOf(scroller);
    const settle = () => {
        const el = document.querySelector(`#note-blocks-container [data-block-id="${blockId}"]`);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const delta = (r.top + Math.min(r.height, 40) / 2) - screenY;
        if (Math.abs(delta) > 2) scrollNotesBy(scroller, delta);
    };
    // restore right away, then again once text boxes have resized
    if (scroller) scroller.scrollTop = before; else window.scrollTo(0, before);
    settle();
    requestAnimationFrame(() => requestAnimationFrame(settle));
}

// Where each line of a text block starts on screen (lines = the text's
// own line breaks, measured with wrapping exactly as displayed), plus
// where the block ends. Uses an invisible copy styled like the textarea.
function textLineBoundaries(ta) {
    const cs = getComputedStyle(ta);
    if (ta.isContentEditable) { // #84
        const text = ta.value;
        const starts = [0];
        for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1);
        const box = ta.getBoundingClientRect();
        const out = starts.map(p => {
            const pt = richPointAt(ta, p);
            const r = document.createRange();
            let rect = null;
            try { r.setStart(pt.node, pt.offset); r.collapse(true); rect = r.getClientRects()[0]; } catch (e) {}
            if (!rect || (!rect.top && !rect.height)) { const el = pt.node.nodeType === 1 ? pt.node : pt.node.parentElement; rect = el.getBoundingClientRect(); }
            return rect.top;
        });
        out[0] = box.top + parseFloat(cs.paddingTop || 0);
        out.push(box.bottom - parseFloat(cs.paddingBottom || 0));
        return out;
    }
    const mirror = document.createElement('div');
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'textTransform', 'wordSpacing'].forEach(k => { mirror.style[k] = cs[k]; });
    Object.assign(mirror.style, { position: 'absolute', visibility: 'hidden', left: '-9999px', top: '0', width: ta.clientWidth + 'px', boxSizing: 'border-box', whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak: 'break-word' });
    const lines = ta.value.split('\n');
    lines.forEach(line => {
        const d = document.createElement('div');
        d.textContent = line.length ? line : '\u200b';
        mirror.appendChild(d);
    });
    document.body.appendChild(mirror);
    const top = ta.getBoundingClientRect().top - ta.scrollTop;
    const bounds = [...mirror.children].map(d => top + d.offsetTop);
    bounds.push(top + mirror.scrollHeight - parseFloat(cs.paddingBottom || 0));
    mirror.remove();
    return bounds;
}

// Drops a block between two lines of a text block: the text is split at
// that line break and the block goes in between. Nothing is lost.
function moveNoteBlockIntoText(blockId, textBlockId, line, dropY) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note || !note.blocks || blockId === textBlockId) return;
    const from = note.blocks.findIndex(b => b.id === blockId);
    if (from === -1) return;
    const [moved] = note.blocks.splice(from, 1);
    const ti = note.blocks.findIndex(b => b.id === textBlockId);
    if (ti === -1) { note.blocks.splice(from, 0, moved); renderNoteBlocks(note); return; }
    const textBlock = note.blocks[ti];
    const lines = (textBlock.content || '').split('\n');
    const parts = richSplitBlock(textBlock, lines.slice(0, line).join('\n').length + 1); // #84
    const afterBlock = { id: genBlockId(), type: 'text', content: '' };
    richSetBlock(afterBlock, parts.after);
    richSetBlock(textBlock, parts.before);
    note.blocks.splice(ti + 1, 0, moved, afterBlock);
    scheduleNoteSave(note);
    renderNoteBlocks(note);
    keepBlockAtScreenY(blockId, dropY);
}

// Moves a block so it sits at position `index` among the OTHER blocks
function moveNoteBlockToIndex(blockId, index, dropY) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note || !note.blocks) return;
    const from = note.blocks.findIndex(b => b.id === blockId);
    if (from === -1) return;
    const [moved] = note.blocks.splice(from, 1);
    const to = Math.max(0, Math.min(index, note.blocks.length));
    note.blocks.splice(to, 0, moved);
    if (to === from) return; // dropped where it was - nothing to redraw
    scheduleNoteSave(note);
    renderNoteBlocks(note);
    keepBlockAtScreenY(blockId, dropY);
}


// =========================================================
// KEYBOARD SHORTCUTS - jump between sections (computer)
// Defaults: Alt+1 Chronometer, Alt+2 Calendar, Alt+3 Log, Alt+4 Stats,
// Alt+5 Kanban, Alt+6 Notes. Changeable in ☰ → Shortcuts (saved on this
// device).
// =========================================================
var SHORTCUT_SECTIONS = [
    { id: 'timer', label: '⏱️ Chronometer / Today', el: 'timer-page-flex-wrap' },
    { id: 'plan', label: '📅 Calendar (Plan)', el: 'planner-section' },
    { id: 'log', label: '📋 Log', el: 'summary-section' },
    { id: 'stats', label: '📊 Stats', el: 'analytics-details-section' },
    { id: 'board', label: '🗂️ Kanban', el: 'kanban-section' },
    { id: 'notes', label: '📝 Notes', el: 'notes-section' }
];
var DEFAULT_SHORTCUTS = { timer: 'Alt+1', plan: 'Alt+2', log: 'Alt+3', stats: 'Alt+4', board: 'Alt+5', notes: 'Alt+6' };
var shortcutCaptureFor = null; // section id currently waiting for a new key combo

function getShortcuts() {
    try {
        const saved = JSON.parse(localStorage.getItem('nabuShortcuts') || 'null');
        if (saved && typeof saved === 'object') return Object.assign({}, DEFAULT_SHORTCUTS, saved);
    } catch (_) {}
    return Object.assign({}, DEFAULT_SHORTCUTS);
}
function saveShortcuts(map) {
    try { localStorage.setItem('nabuShortcuts', JSON.stringify(map)); } catch (_) {}
}

// "Alt+1", "Ctrl+Shift+K"... from a key press (uses the physical key, so
// Alt+number works on every keyboard layout, including Mac)
function comboFromEvent(e) {
    let key = '';
    if (/^Digit\d$/.test(e.code)) key = e.code.slice(5);
    else if (/^Numpad\d$/.test(e.code)) key = e.code.slice(6);
    else if (/^Key[A-Z]$/.test(e.code)) key = e.code.slice(3);
    else if (/^F\d{1,2}$/.test(e.key)) key = e.key;
    else return null;
    const parts = [];
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (e.metaKey) parts.push('Cmd');
    if (!parts.length && !/^F\d/.test(key)) return null; // plain letters/numbers are for typing
    parts.push(key);
    return parts.join('+');
}

function goToSection(id) {
    const sec = SHORTCUT_SECTIONS.find(s => s.id === id);
    if (!sec) return;
    if (typeof isMobileNavViewport === 'function' && isMobileNavViewport() && typeof setMobileSection === 'function') {
        setMobileSection(id);
        return;
    }
    const el = document.getElementById(sec.el);
    if (!el) return;
    if (el.tagName === 'DETAILS' && !el.open) el.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('keydown', (e) => {
    if (shortcutCaptureFor) return; // the Shortcuts window is listening for a new combo
    const combo = comboFromEvent(e);
    if (!combo) return;
    const map = getShortcuts();
    const id = Object.keys(map).find(k => map[k] === combo);
    if (!id) return;
    e.preventDefault();
    goToSection(id);
});

function openShortcutsModal() {
    document.getElementById('shortcuts-modal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'shortcuts-modal';
    modal.className = 'upgrade-modal-overlay';
    modal.innerHTML = `
        <div class="upgrade-modal shortcuts-modal" role="dialog" aria-label="Keyboard shortcuts">
            <button type="button" class="upgrade-close" aria-label="Close" onclick="closeShortcutsModal()">✕</button>
            <div class="upgrade-title">⌨️ Shortcuts</div>
            <div class="upgrade-sub">Jump to a section with your keyboard. Click a shortcut, then press the new keys (for example Alt + a number).</div>
            <div class="shortcuts-list" id="shortcuts-list"></div>
            <button type="button" class="shortcuts-reset" onclick="resetShortcuts()">Reset to defaults</button>
        </div>`;
    modal.addEventListener('click', (e) => { if (e.target === modal) closeShortcutsModal(); });
    document.body.appendChild(modal);
    renderShortcutsList();
}
function closeShortcutsModal() {
    shortcutCaptureFor = null;
    document.getElementById('shortcuts-modal')?.remove();
}
function renderShortcutsList() {
    const list = document.getElementById('shortcuts-list');
    if (!list) return;
    const map = getShortcuts();
    list.innerHTML = SHORTCUT_SECTIONS.map(s => `
        <div class="shortcuts-row">
            <span>${s.label}</span>
            <button type="button" class="shortcuts-key${shortcutCaptureFor === s.id ? ' listening' : ''}" onclick="startShortcutCapture('${s.id}')">
                ${shortcutCaptureFor === s.id ? 'Press keys…' : (map[s.id] ? escapeHtml(map[s.id]) : '—')}
            </button>
        </div>`).join('');
}
function startShortcutCapture(id) {
    shortcutCaptureFor = id;
    renderShortcutsList();
}
function resetShortcuts() {
    shortcutCaptureFor = null;
    try { localStorage.removeItem('nabuShortcuts'); } catch (_) {}
    renderShortcutsList();
}
// While the Shortcuts window waits for keys: save the new combo
document.addEventListener('keydown', (e) => {
    if (!shortcutCaptureFor) return;
    if (e.key === 'Escape') { shortcutCaptureFor = null; renderShortcutsList(); e.preventDefault(); return; }
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return; // wait for the main key
    e.preventDefault();
    e.stopPropagation();
    const combo = comboFromEvent(e);
    if (!combo) return; // needs Ctrl/Alt/Cmd (or an F-key)
    const map = getShortcuts();
    Object.keys(map).forEach(k => { if (map[k] === combo) map[k] = ''; }); // a combo can only do one thing
    map[shortcutCaptureFor] = combo;
    saveShortcuts(map);
    shortcutCaptureFor = null;
    renderShortcutsList();
}, true);


// =========================================================
// REMINDERS
// - Push notifications (phone + computer, even with Nabu closed): the
//   server function "nabu-reminders" checks every minute.
// - In-app alarm: while Nabu is open, a sound + popup at the reminder
//   time that keeps ringing until "OK".
// Settings are per account (saved with each device's subscription) and
// kept on this device for the in-app alarm.
// =========================================================
var REMINDERS_FN_URL = SUPABASE_URL + '/functions/v1/nabu-reminders';
// General reminders are OFF by default: an activity only reminds you when
// you add a reminder to it (right-click → 🔔 Add reminder), unless you turn
// the general ones on in ☰ → Reminders.
var DEFAULT_REMINDER_SETTINGS = { enabled: false, before: 10, which: 'all', daily: false, dailyTime: '20:00', inApp: true, v: 2 };

function getReminderSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem('nabuReminderSettings') || '{}');
        // settings saved before general reminders became opt-in: start them off
        if (saved && saved.v !== 2) { delete saved.enabled; delete saved.daily; }
        return Object.assign({}, DEFAULT_REMINDER_SETTINGS, saved, { v: 2 });
    } catch (_) { return Object.assign({}, DEFAULT_REMINDER_SETTINGS); }
}
async function saveReminderSettings(settings) {
    try { localStorage.setItem('nabuReminderSettings', JSON.stringify(settings)); } catch (_) {}
    if (!currentUser) return;
    const { inApp, ...serverSettings } = settings;
    try {
        await supabaseClient.from('push_subscriptions')
            .update({ settings: serverSettings, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, updated_at: new Date().toISOString() })
            .eq('user_id', currentUser.id);
    } catch (err) { console.warn('Could not save reminder settings:', err); }
}

function urlB64ToUint8Array(b64) {
    const pad = '='.repeat((4 - (b64.length % 4)) % 4);
    const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
}

function pushSupported() {
    return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

// The background script may not be running (private browsing, first load):
// never wait more than a couple of seconds for it.
function swReady(ms = 2500) {
    return Promise.race([navigator.serviceWorker.ready, new Promise((_, rej) => setTimeout(() => rej(new Error('Background script not ready')), ms))]);
}
async function getDevicePushSubscription() {
    if (!pushSupported()) return null;
    try { const reg = await swReady(); return await reg.pushManager.getSubscription(); } catch (_) { return null; }
}

async function enablePushOnThisDevice() {
    if (!currentUser) { showUpgradeNotice('Log in first to turn on reminders.'); return false; }
    if (!pushSupported()) { showUpgradeNotice(isIosDevice() ? 'On iPhone, install Nabu on your Home Screen first (Share → Add to Home Screen), then open it from there.' : 'This browser can’t show notifications.'); return false; }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') { showUpgradeNotice('Notifications are blocked. Allow them for this site in your browser/phone settings, then try again.'); return false; }
    try {
        const res = await fetch(REMINDERS_FN_URL + '?action=vapid');
        const { publicKey } = await res.json();
        const reg = await swReady(8000);
        let sub = await reg.pushManager.getSubscription();
        if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(publicKey) });
        const json = sub.toJSON();
        const { inApp, ...serverSettings } = getReminderSettings();
        const { error } = await supabaseClient.from('push_subscriptions').upsert({
            endpoint: json.endpoint, user_id: currentUser.id, subscription: json,
            tz: Intl.DateTimeFormat().resolvedOptions().timeZone, settings: serverSettings, updated_at: new Date().toISOString()
        }, { onConflict: 'endpoint' });
        if (error) throw error;
        return true;
    } catch (err) {
        console.error('Could not turn on notifications:', err);
        showUpgradeNotice('Couldn’t turn on notifications right now - check your connection and try again.');
        return false;
    }
}

async function disablePushOnThisDevice() {
    const sub = await getDevicePushSubscription();
    if (!sub) return;
    try { await supabaseClient.from('push_subscriptions').delete().eq('endpoint', sub.endpoint); } catch (_) {}
    try { await sub.unsubscribe(); } catch (_) {}
}

async function sendTestNotification() {
    if (!currentUser) return;
    try {
        const { data } = await supabaseClient.auth.getSession();
        const token = data && data.session && data.session.access_token;
        const res = await fetch(REMINDERS_FN_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ action: 'test' }) });
        const out = await res.json();
        showUpgradeNotice(out.sent ? `Test sent to ${out.sent} device${out.sent === 1 ? '' : 's'} - it should appear in a few seconds.` : 'No device has notifications on yet.');
    } catch (err) {
        showUpgradeNotice('Couldn’t send the test - check your connection.');
    }
}

function isIosDevice() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

async function openRemindersModal() {
    document.getElementById('reminders-modal')?.remove();
    const s = getReminderSettings();
    const deviceOn = !!(await getDevicePushSubscription()) && typeof Notification !== 'undefined' && Notification.permission === 'granted';
    const iosNeedsInstall = isIosDevice() && !(window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone);
    const modal = document.createElement('div');
    modal.id = 'reminders-modal';
    modal.className = 'upgrade-modal-overlay';
    modal.innerHTML = `
        <div class="upgrade-modal reminders-modal" role="dialog" aria-label="Reminders">
            <button type="button" class="upgrade-close" aria-label="Close" onclick="document.getElementById('reminders-modal').remove()">✕</button>
            <div class="upgrade-title">🔔 Reminders</div>
            <div class="reminders-device">
                <div>${deviceOn ? '✅ Notifications are <b>on</b> for this device' : 'Notifications are <b>off</b> for this device'}</div>
                <button type="button" class="reminders-main-btn${deviceOn ? ' secondary' : ''}" id="reminders-device-btn">${deviceOn ? 'Turn off on this device' : 'Turn on notifications'}</button>
                ${iosNeedsInstall ? '<div class="reminders-hint">On iPhone, notifications only work when Nabu is installed: Share → Add to Home Screen, then open it from the icon.</div>' : ''}
                ${!currentUser ? '<div class="reminders-hint">Log in to use reminders.</div>' : ''}
            </div>
            <label class="reminders-row"><span>Remind me before an activity</span>
                <select id="rem-before">${[0, 5, 10, 15, 30].map(m => `<option value="${m}"${+s.before === m ? ' selected' : ''}>${m ? m + ' min before' : 'When it starts'}</option>`).join('')}</select>
            </label>
            <label class="reminders-row"><span>For</span>
                <select id="rem-which"><option value="all"${s.which === 'all' ? ' selected' : ''}>All activities</option><option value="planned"${s.which === 'planned' ? ' selected' : ''}>Only planned ones</option></select>
            </label>
            <label class="reminders-row"><span><input type="checkbox" id="rem-daily"${s.daily ? ' checked' : ''}> Remind me if I haven't logged anything by</span>
                <input type="time" id="rem-daily-time" value="${s.dailyTime}">
            </label>
            <label class="reminders-row"><span><input type="checkbox" id="rem-inapp"${s.inApp ? ' checked' : ''}> Alarm sound while Nabu is open</span></label>
            <label class="reminders-row"><span><input type="checkbox" id="rem-enabled"${s.enabled ? ' checked' : ''}> Remind me before <b>every</b> activity (not just the ones I choose)</span></label>
            ${deviceOn ? '<button type="button" class="shortcuts-reset" id="rem-test">Send a test notification</button>' : ''}
        </div>`;
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const readForm = () => ({
        v: 2,
        enabled: modal.querySelector('#rem-enabled').checked,
        before: +modal.querySelector('#rem-before').value,
        which: modal.querySelector('#rem-which').value,
        daily: modal.querySelector('#rem-daily').checked,
        dailyTime: modal.querySelector('#rem-daily-time').value || '20:00',
        inApp: modal.querySelector('#rem-inapp').checked
    });
    modal.querySelectorAll('select, input').forEach(el => el.addEventListener('change', () => saveReminderSettings(readForm())));
    modal.querySelector('#reminders-device-btn').addEventListener('click', async () => {
        if (deviceOn) await disablePushOnThisDevice(); else await enablePushOnThisDevice();
        openRemindersModal(); // refresh
    });
    modal.querySelector('#rem-test')?.addEventListener('click', sendTestNotification);
}

// ---- In-app alarm (while Nabu is open) ----
var alarmAudioCtx = null, alarmTimer = null;
function minutesOf(timeRange) {
    const m = typeof timeRange === 'string' && timeRange.match(/^(\d{1,2}):(\d{2})/);
    return m ? (+m[1]) * 60 + (+m[2]) : null;
}
function dueInAppAlarms(now = new Date()) {
    const s = getReminderSettings();
    if (s.inApp === false) return [];
    const date = formatDateKey(now);
    const mins = now.getHours() * 60 + now.getMinutes();
    const blocks = (typeof timeData !== 'undefined' && timeData[date]) || [];
    const out = [];
    for (const b of blocks) {
        if (!b || (b.liveTimer && !b.liveTimer.finished)) continue;
        // A reminder set on this activity (right-click → Add reminder) always
        // counts; otherwise the general setting from ☰ → Reminders applies.
        const own = b.remind !== undefined && b.remind !== null;
        if (!own && (!s.enabled || (s.which === 'planned' && b.type !== 'projected'))) continue;
        const before = own ? (+b.remind || 0) : (+s.before || 0);
        const start = minutesOf(b.timeRange);
        if (start === null) continue;
        const at = start - before;
        if (mins >= at && mins <= at + 5 && mins <= start + 1) {
            const name = (b.name && String(b.name).trim()) || b.category || 'Activity';
            out.push({ key: `${date}|${start}|${name}|${before}`, text: before ? `${name} starts in ${before} min (${b.timeRange.slice(0, 5)})` : `${name} starts now (${b.timeRange.slice(0, 5)})`, title: b.category || 'Nabu' });
        }
    }
    return out;
}
function startAlarmSound() {
    try {
        alarmAudioCtx = alarmAudioCtx || new (window.AudioContext || window.webkitAudioContext)();
        if (alarmAudioCtx.state === 'suspended') alarmAudioCtx.resume();
        let count = 0;
        const beep = () => {
            if (!alarmAudioCtx || count++ > 60) return stopAlarmSound(); // stops by itself after ~1 minute
            [0, 0.18].forEach(offset => {
                const o = alarmAudioCtx.createOscillator(), g = alarmAudioCtx.createGain();
                o.type = 'sine'; o.frequency.value = 880;
                g.gain.setValueAtTime(0.0001, alarmAudioCtx.currentTime + offset);
                g.gain.exponentialRampToValueAtTime(0.35, alarmAudioCtx.currentTime + offset + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, alarmAudioCtx.currentTime + offset + 0.15);
                o.connect(g).connect(alarmAudioCtx.destination);
                o.start(alarmAudioCtx.currentTime + offset); o.stop(alarmAudioCtx.currentTime + offset + 0.16);
            });
        };
        beep();
        alarmTimer = setInterval(beep, 1000);
    } catch (_) {}
}
function stopAlarmSound() { clearInterval(alarmTimer); alarmTimer = null; }
function showInAppAlarm(items) {
    if (document.getElementById('alarm-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'alarm-modal';
    modal.className = 'upgrade-modal-overlay';
    modal.innerHTML = `
        <div class="upgrade-modal alarm-modal" role="alertdialog" aria-label="Reminder">
            <div class="alarm-bell">⏰</div>
            ${items.map(i => `<div class="upgrade-title">${escapeHtml(i.title)}</div><div class="upgrade-sub">${escapeHtml(i.text)}</div>`).join('')}
            <button type="button" class="reminders-main-btn" id="alarm-ok">OK</button>
        </div>`;
    document.body.appendChild(modal);
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    startAlarmSound();
    modal.querySelector('#alarm-ok').addEventListener('click', () => { stopAlarmSound(); modal.remove(); });
}
function checkInAppAlarms() {
    const due = dueInAppAlarms();
    if (!due.length) return;
    let shown = {};
    try { shown = JSON.parse(localStorage.getItem('nabuAlarmShown') || '{}'); } catch (_) {}
    const fresh = due.filter(d => !shown[d.key]);
    if (!fresh.length) return;
    fresh.forEach(d => { shown[d.key] = Date.now(); });
    // forget old ones (older than 2 days)
    Object.keys(shown).forEach(k => { if (Date.now() - shown[k] > 2 * 864e5) delete shown[k]; });
    try { localStorage.setItem('nabuAlarmShown', JSON.stringify(shown)); } catch (_) {}
    showInAppAlarm(fresh);
}
setInterval(checkInAppAlarms, 15000);
// browsers only allow sound after the person has touched the page once
document.addEventListener('pointerdown', () => {
    try { alarmAudioCtx = alarmAudioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (alarmAudioCtx.state === 'suspended') alarmAudioCtx.resume(); } catch (_) {}
}, { once: true });


// ---- Reminder on one activity (right-click / double-tap → 🔔 Add reminder)
function openBlockReminderPicker() {
    if (!contextBlockInfo) return;
    const { dateKey, index } = contextBlockInfo;
    const content = document.querySelector('#block-context-menu .context-menu-content');
    const left = content ? content.style.left : '20px', top = content ? content.style.top : '100px';
    closeBlockContextMenu();
    const block = timeData[dateKey] && timeData[dateKey][index];
    if (!block) return;
    document.getElementById('block-reminder-picker')?.remove();
    const has = block.remind !== undefined && block.remind !== null;
    const picker = document.createElement('div');
    picker.id = 'block-reminder-picker';
    picker.className = 'context-menu-overlay';
    picker.style.display = 'block';
    const opts = [[0, 'When it starts'], [5, '5 min before'], [10, '10 min before'], [15, '15 min before'], [30, '30 min before'], [60, '1 hour before']];
    picker.innerHTML = `
        <div class="context-menu-content" style="left:${left}; top:${top};">
            <div class="context-palette-header"><span>🔔</span><span style="font-size:0.8rem;">Remind me</span></div>
            ${opts.map(([m, label]) => `<button class="context-menu-item${has && +block.remind === m ? ' reminder-picked' : ''}" data-min="${m}"><span>${has && +block.remind === m ? '✓' : ''}</span><span>${label}</span></button>`).join('')}
            ${has ? '<hr class="context-divider"><button class="context-menu-item delete-item" data-min="off"><span>🔕</span><span>Remove reminder</span></button>' : ''}
        </div>`;
    picker.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-min]');
        if (btn) {
            if (btn.dataset.min === 'off') delete block.remind; else block.remind = +btn.dataset.min;
            saveData();
            refreshApp();
            if (btn.dataset.min !== 'off') showUpgradeNotice(`🔔 Reminder set: ${block.name || block.category || 'activity'} – ${+btn.dataset.min ? btn.dataset.min + ' min before' : 'when it starts'}.`);
        }
        picker.remove();
    });
    document.body.appendChild(picker);
}


// The activity notes box grows with its text (like a small note), up to
// about 40% of the screen, then scrolls inside
function autoGrowActivityNotes(el) {
    const box = el || document.getElementById('modal-activity-name');
    if (!box || box.tagName !== 'TEXTAREA') return;
    const fit = () => {
        box.style.height = 'auto';
        const max = Math.round(window.innerHeight * 0.4);
        box.style.height = Math.min(Math.max(box.scrollHeight, 72), max) + 'px';
        box.style.overflowY = box.scrollHeight > max ? 'auto' : 'hidden';
    };
    fit();
    requestAnimationFrame(fit); // again once the window is visible
}


// =========================================================
// SAFE SYNC BETWEEN DEVICES (3-way merge)
// base  = what this device last got from / sent to the cloud
// local = what this device has now
// cloud = what the cloud has now (maybe changed by another device)
// Anything this device changed since `base` wins; anything it didn't
// touch takes the cloud's version. Calendar days, notes (by id) and each
// other list are merged separately, so a phone edit and a computer edit
// on different things both survive.
// =========================================================
var syncBase = null;
function deepCopy(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
const sameJSON = (a, b) => JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b);

function mergeById(baseArr, localArr, cloudArr) {
    const key = (x) => x && (x.id || x.trashId || JSON.stringify(x));
    const base = new Map((baseArr || []).map(x => [key(x), x]));
    const local = new Map((localArr || []).map(x => [key(x), x]));
    const cloud = new Map((cloudArr || []).map(x => [key(x), x]));
    const out = [];
    const seen = new Set();
    const pick = (id) => {
        if (seen.has(id)) return; seen.add(id);
        const b = base.get(id), l = local.get(id), c = cloud.get(id);
        const localChanged = !sameJSON(l, b);
        const chosen = localChanged ? l : c;
        if (chosen !== undefined) out.push(chosen);
    };
    // keep this device's order, then anything new from the cloud on top
    const cloudNew = (cloudArr || []).filter(x => !base.has(key(x)) && !local.has(key(x)));
    cloudNew.forEach(x => pick(key(x)));
    (localArr || []).forEach(x => pick(key(x)));
    (cloudArr || []).forEach(x => pick(key(x)));
    return out;
}

// One day's activities, activity by activity: the cloud's list, minus what
// this device removed (or edited away), plus what this device added (or
// edited into). An edit counts as remove-old + add-new.
function mergeDayBlocks(baseArr, localArr, cloudArr) {
    const k = (x) => JSON.stringify(x);
    const count = (arr) => arr.reduce((m, x) => m.set(k(x), (m.get(k(x)) || 0) + 1), new Map());
    const bc = count(baseArr), lc = count(localArr);
    const removed = new Map(), added = [];
    bc.forEach((n, key) => { const left = n - (lc.get(key) || 0); if (left > 0) removed.set(key, left); });
    const seenLocal = new Map();
    localArr.forEach(x => { const key = k(x); const used = (seenLocal.get(key) || 0) + 1; seenLocal.set(key, used); if (used > (bc.get(key) || 0)) added.push(x); });
    const out = [];
    cloudArr.forEach(x => { const key = k(x); const r = removed.get(key) || 0; if (r > 0) removed.set(key, r - 1); else out.push(x); });
    // A chronometer session is ONE thing even after being paused/resumed on
    // two devices: an added copy replaces the cloud's copy of the same
    // session instead of sitting next to it.
    added.forEach(a => {
        if (!a || !a.liveTimer) return;
        const id = liveTimerIdentity(a);
        for (let i = out.length - 1; i >= 0; i--) if (out[i] && out[i].liveTimer && liveTimerIdentity(out[i]) === id) out.splice(i, 1);
    });
    return out.concat(added);
}

// Every activity has a permanent id. Older activities get one computed
// from their content, so every device computes the SAME id for them.
function stripIds(x) {
    if (Array.isArray(x)) return x.map(stripIds);
    if (x && typeof x === 'object') { const { id, ...rest } = x; return rest; }
    return x;
}
function hashStr(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
}
function legacyBlockId(dateKey, b, occurrence) {
    return 'b_' + hashStr([dateKey, b.timeRange || '', b.category || '', b.name || '', b.type || '', occurrence].join('|'));
}
function keyedDay(dateKey, arr) {
    const seen = new Map();
    return (arr || []).map(x => {
        if (x && x.id) return [x.id, x];
        const base = [x && x.timeRange, x && x.category, x && x.name, x && x.type].join('|');
        const n = (seen.get(base) || 0) + 1; seen.set(base, n);
        return [legacyBlockId(dateKey, x || {}, n), x];
    });
}
// One day's activities merged by id: what this device changed wins, the
// rest comes from the cloud; an activity is never duplicated.
function mergeDayById(dateKey, baseArr, localArr, cloudArr) {
    const B = new Map(keyedDay(dateKey, baseArr)), L = keyedDay(dateKey, localArr), C = keyedDay(dateKey, cloudArr);
    const Lm = new Map(L), Cm = new Map(C);
    const out = [], seen = new Set();
    const pick = (id) => {
        if (seen.has(id)) return; seen.add(id);
        const l = Lm.get(id), c = Cm.get(id);
        const chosen = !sameJSON(stripIds(l), stripIds(B.get(id))) ? l : c; // changed here (or deleted here) wins
        if (chosen !== undefined) out.push(Object.assign({}, chosen, { id }));
    };
    L.forEach(([id]) => pick(id));
    C.forEach(([id]) => pick(id));
    return out;
}
// Give every activity its id (and drop exact duplicates of the same id)
function ensureBlockIds() {
    let changed = false;
    Object.keys(timeData || {}).forEach(d => {
        const ids = new Set();
        const keyed = keyedDay(d, timeData[d]);
        const next = [];
        keyed.forEach(([id, x]) => {
            if (!x || ids.has(id)) { changed = true; return; } // same activity twice: keep one
            ids.add(id);
            if (x.id !== id) { x.id = id; changed = true; }
            next.push(x);
        });
        timeData[d] = next;
    });
    return changed;
}

// Two versions of the same activity left by older syncing: same day, same
// category, same description and type, overlapping in time -> keep only the
// most recent version (the one later in the list).
function dedupeOverlappingCopies() {
    let changed = false;
    const mins = (t) => { const m = String(t || '').match(/^(\d{1,2}):(\d{2})\s*to\s*(\d{1,2}):(\d{2})/); return m ? [(+m[1]) * 60 + (+m[2]), (+m[3]) * 60 + (+m[4])] : null; };
    Object.keys(timeData || {}).forEach(d => {
        const arr = timeData[d] || [];
        const drop = new Set();
        for (let i = arr.length - 1; i >= 0; i--) {
            if (drop.has(i)) continue;
            const a = arr[i], ra = a && mins(a.timeRange);
            if (!a || !ra || (a.liveTimer && !a.liveTimer.finished)) continue;
            for (let j = i - 1; j >= 0; j--) {
                if (drop.has(j)) continue;
                const b = arr[j], rb = b && mins(b.timeRange);
                if (!b || !rb || (b.liveTimer && !b.liveTimer.finished)) continue;
                const same = (a.category || '') === (b.category || '') && (a.name || '').trim() === (b.name || '').trim() && (a.type || 'actual') === (b.type || 'actual');
                const overlap = ra[0] < rb[1] && rb[0] < ra[1];
                // #124 only real copies of ONE activity: same id, or (no ids) the exact same time.
                // Two different activities that just overlap are kept - you can stack them now.
                const sameOne = (a.id && b.id) ? a.id === b.id : (ra[0] === rb[0] && ra[1] === rb[1]);
                if (same && overlap && sameOne) drop.add(j);
            }
        }
        if (drop.size) { timeData[d] = arr.filter((_, i) => !drop.has(i)); changed = true; }
    });
    return changed;
}

function liveTimerIdentity(b) {
    if (b.liveTimer.sid) return 'sid:' + b.liveTimer.sid;
    return `${b.liveTimer.startHour}:${b.liveTimer.startMin}|${b.category || ''}`;
}

// Clean up duplicate copies of the same chronometer session (keeps the
// finished one if any, otherwise the one with the most time)
function dedupeLiveTimers() {
    let changed = false;
    Object.keys(timeData || {}).forEach(d => {
        const groups = new Map();
        (timeData[d] || []).forEach((b, i) => { if (b && b.liveTimer) { const id = liveTimerIdentity(b); if (!groups.has(id)) groups.set(id, []); groups.get(id).push(i); } });
        const drop = new Set();
        groups.forEach(idx => {
            if (idx.length < 2) return;
            const score = (i) => { const lt = timeData[d][i].liveTimer; return (lt.finished ? 1e15 : 0) + (lt.accumulatedMs || 0) + (lt.runningSince ? Date.now() - lt.runningSince : 0); };
            const keep = idx.reduce((best, i) => score(i) > score(best) ? i : best, idx[0]);
            idx.forEach(i => { if (i !== keep) drop.add(i); });
        });
        if (drop.size) { timeData[d] = timeData[d].filter((_, i) => !drop.has(i)); changed = true; }
    });
    return changed;
}

function mergeSyncPayload(base, local, cloud, includesNotes) {
    base = base || {}; cloud = cloud || {};
    const out = Object.assign({}, cloud);
    // calendar: day by day
    const td = Object.assign({}, cloud.timeData || {});
    const days = new Set([...Object.keys(base.timeData || {}), ...Object.keys(local.timeData || {}), ...Object.keys(cloud.timeData || {})]);
    days.forEach(d => {
        const b = (base.timeData || {})[d], l = (local.timeData || {})[d];
        if (sameJSON(stripIds(l), stripIds(b))) return; // this device didn't touch that day (ids alone don't count)
        const merged = mergeDayById(d, b || [], l || [], (cloud.timeData || {})[d] || []);
        if (merged.length) td[d] = merged; else delete td[d];
    });
    out.timeData = td;
    // lists of items with ids
    out.backlogItems = mergeById(base.backlogItems, local.backlogItems, cloud.backlogItems);
    out.stepProjects = mergeById(base.stepProjects, local.stepProjects, cloud.stepProjects); // #139
    out.studyMaps = mergeById(base.studyMaps, local.studyMaps, cloud.studyMaps); // #214
    out.habits = mergeById(base.habits, local.habits, cloud.habits); // #164
    const hl = Object.assign({}, cloud.habitLog || {}); // #164 day by day, like the calendar
    new Set([...Object.keys(base.habitLog || {}), ...Object.keys(local.habitLog || {})]).forEach(d => {
        const b = (base.habitLog || {})[d], l = (local.habitLog || {})[d];
        if (sameJSON(l, b)) return;
        if (l) hl[d] = l; else delete hl[d];
    });
    out.habitLog = hl;
    // simple values: this device's version only if it changed it
    ['categoryGoals', 'customCategoryColors', 'boardProjects', 'manualCategories', 'hiddenCategories'].forEach(k => {
        out[k] = !sameJSON(local[k], base[k]) ? local[k] : cloud[k];
    });
    if (includesNotes) {
        out.notesData = mergeById(base.notesData, local.notesData, cloud.notesData);
        out.trashedItems = mergeById(base.trashedItems, local.trashedItems, cloud.trashedItems);
        const removedHere = new Set((base.notesNotebooks || []).filter(n => !(local.notesNotebooks || []).includes(n)));
        out.notesNotebooks = [...new Set([...(local.notesNotebooks || []), ...(cloud.notesNotebooks || [])])].filter(n => !removedHere.has(n));
    } else {
        out.notesData = cloud.notesData || [];
        out.trashedItems = cloud.trashedItems || [];
        out.notesNotebooks = cloud.notesNotebooks || [];
    }
    return out;
}

// Put the merged result on screen without touching what's being typed
function applyMergedStateLocally(merged, includesNotes) {
    const before = JSON.stringify(buildSyncPayload());
    timeData = merged.timeData || {};
    backlogItems = merged.backlogItems || [];
    categoryGoals = merged.categoryGoals || {};
    customCategoryColors = merged.customCategoryColors || {};
    boardProjects = merged.boardProjects || [];
    stepProjects = merged.stepProjects || [];
    studyMaps = merged.studyMaps || [];
    habits = merged.habits || []; habitLog = merged.habitLog || {};
    manualCategories = merged.manualCategories || [];
    hiddenCategories = merged.hiddenCategories || [];
    let openNoteChanged = false;
    if (includesNotes) {
        const open = notesData.find(n => n.id === currentNoteId);
        const incoming = (merged.notesData || []).find(n => n.id === currentNoteId);
        openNoteChanged = !!(open && incoming && !sameJSON(open, incoming));
        notesData = merged.notesData || [];
        notesNotebooks = merged.notesNotebooks || [];
        trashedItems = merged.trashedItems || [];
    }
    if (JSON.stringify(buildSyncPayload()) === before) return; // nothing new
    try {
        localStorage.setItem('flexibleTimeData', JSON.stringify(timeData));
        localStorage.setItem('backlogItems', JSON.stringify(backlogItems));
        localStorage.setItem('categoryGoals', JSON.stringify(categoryGoals));
        localStorage.setItem('customCategoryColors', JSON.stringify(customCategoryColors));
        localStorage.setItem('boardProjects', JSON.stringify(boardProjects));
        localStorage.setItem('stepProjects', JSON.stringify(stepProjects));
        localStorage.setItem('studyMaps', JSON.stringify(studyMaps));
        localStorage.setItem('habits', JSON.stringify(habits)); localStorage.setItem('habitLog', JSON.stringify(habitLog));
        localStorage.setItem('manualCategories', JSON.stringify(manualCategories));
        localStorage.setItem('hiddenCategories', JSON.stringify(hiddenCategories));
        localStorage.setItem('notesData', JSON.stringify(notesData));
        localStorage.setItem('notesNotebooks', JSON.stringify(notesNotebooks));
        localStorage.setItem('trashedItems', JSON.stringify(trashedItems));
    } catch (_) {}
    refreshApp();
    if (typeof renderNotebookSelector === 'function') renderNotebookSelector();
    if (openNoteChanged && !isActivelyTypingSomewhere() && !noteRecordingIsActive) selectNote(currentNoteId);
}

// Bring another device's changes in, keeping this device's unsaved ones
function mergeFromCloud(cloud) {
    const local = buildSyncPayload();
    const merged = mergeSyncPayload(syncBase, local, cloud, true);
    syncBase = deepCopy(cloud);
    applyMergedStateLocally(merged, true);
    takeNotesCloudSnapshot(cloud);
    // local changes not in the cloud yet: send them (calendar etc.
    // automatically; notes keep waiting for Save as before)
    if (!sameJSON(Object.assign({}, merged, { notesData: 0, trashedItems: 0, notesNotebooks: 0 }), Object.assign({}, cloud, { notesData: 0, trashedItems: 0, notesNotebooks: 0 }))) queueCloudSync();
}

var mergeFromCloudTimer = null;
function scheduleMergeFromCloud() {
    clearTimeout(mergeFromCloudTimer);
    mergeFromCloudTimer = setTimeout(async () => {
        if (!currentUser || isLoadingCloudData) return;
        if (isActivelyTypingSomewhere() || noteRecordingIsActive) { scheduleMergeFromCloud(); return; } // wait until you stop typing
        try { const cloud = await loadUserData(currentUser.id); if (cloud) mergeFromCloud(cloud); }
        catch (err) { console.warn('Could not bring in changes from another device:', err); }
    }, 1200);
}


// A newer version of Nabu was downloaded in the background: offer to load it
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'nabu-update-ready') checkForNewVersion(true);
    });
}
// #143 Compares the version this tab is running with the one on the
// website. Runs when you come back to the tab (at most every 5 minutes),
// so a tab left open for days still finds out about new versions.
var lastVersionCheck = Date.now();
async function checkForNewVersion(force) {
    if (!location.protocol.startsWith('http') || document.getElementById('update-banner')) return;
    if (!force && Date.now() - lastVersionCheck < 5 * 60000) return;
    lastVersionCheck = Date.now();
    const re = /index15budgetingappjs\.js\?v=([\w.-]+)/;
    const el = document.querySelector('script[src*="index15budgetingappjs.js"]');
    const mine = el && (el.getAttribute('src').match(re) || [])[1];
    try {
        const res = await fetch('app.html', { cache: 'no-store' });
        const live = res.ok && ((await res.text()).match(re) || [])[1];
        if (mine && live && mine !== live) showUpdateBanner();
    } catch (_) {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkForNewVersion(); });
function showUpdateBanner() {
        if (document.getElementById('update-banner')) return;
        const es = typeof currentLang !== 'undefined' && currentLang === 'es';
        const bar = document.createElement('div');
        bar.id = 'update-banner';
        bar.className = 'install-banner';
        bar.style.bottom = 'calc(env(safe-area-inset-bottom, 0px) + 110px)';
        bar.innerHTML = '<div class="install-banner-text">✨ <b>' + (es ? 'Hay una versión nueva de Nabu.</b> Guarda tu nota y toca Actualizar.' : 'New version of Nabu ready.</b> Save your note first, then tap Update.') + '</div><button type="button" class="install-banner-btn">' + (es ? 'Actualizar' : 'Update') + '</button><button type="button" class="install-banner-close" aria-label="Close">✕</button>';
        bar.querySelector('.install-banner-btn').addEventListener('click', () => location.reload());
        bar.querySelector('.install-banner-close').addEventListener('click', () => bar.remove());
        document.body.appendChild(bar);
}

// #54 Arriving from the home page's "Log in" button (app.html#login):
// open the login window once the app has checked for a saved session.
window.addEventListener('load', () => {
    if (location.hash !== '#login') return;
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(() => { if (!currentUser) openAuthModal(); }, 1800);
});


// #60 iPhone fix for the Today calendar on the phone Timer page: when its
// scroll sits exactly at the very top or bottom, iOS can give the next
// swipe to the locked page instead, so the calendar seems stuck. Keeping
// it 1px away from the edges whenever a touch starts prevents that.
document.addEventListener('touchstart', (e) => {
    const grid = e.target && e.target.closest && e.target.closest('#timer-page-bottom .today-strip-grid');
    if (!grid) return;
    const max = grid.scrollHeight - grid.clientHeight;
    if (max <= 2) return;
    if (grid.scrollTop <= 0) grid.scrollTop = 1;
    else if (grid.scrollTop >= max) grid.scrollTop = max - 1;
}, { passive: true });


// #64 Calendar lock (view only). Remembered on this device.
function applyCalendarLock(locked) {
    document.body.classList.toggle('calendar-locked', locked);
    const btn = document.getElementById('calendar-lock-btn');
    if (btn) {
        btn.textContent = locked ? '🔒' : '🔓';
        btn.classList.toggle('locked', locked);
        btn.title = locked ? 'Calendar locked - tap to unlock' : 'Lock calendar (view only)';
    }
}
function toggleCalendarLock() {
    const locked = !document.body.classList.contains('calendar-locked');
    applyCalendarLock(locked);
    try { localStorage.setItem('nabuCalendarLocked', locked ? '1' : '0'); } catch (_) {}
    if (typeof showSaveToast === 'function') showSaveToast(locked ? '🔒 Calendar locked - view only' : '🔓 Calendar unlocked');
}
function updateCalendarLockBtn() {
    const btn = document.getElementById('calendar-lock-btn');
    if (!btn) return;
    const onPhone = typeof isMobileNavViewport === 'function' && isMobileNavViewport();
    btn.style.display = (!onPhone || currentMobileSection === 'plan' || currentMobileSection === 'timer') ? '' : 'none'; // #156 also on the phone Timer page
}
(function initCalendarLock() {
    let saved = false;
    try { saved = localStorage.getItem('nabuCalendarLocked') === '1'; } catch (_) {}
    applyCalendarLock(saved);
    const original = setMobileSection;
    setMobileSection = function () { const r = original.apply(this, arguments); updateCalendarLockBtn(); return r; };
    updateCalendarLockBtn();
    window.addEventListener('resize', updateCalendarLockBtn);
})();


// #65 "How often": counts how many times each category happened (days in
// a row = one time), how often on average, and when it last happened.
let insightsRange = 'year';
let insightsShowAll = false;
const insightsOpen = new Set();
function setInsightsRange(r) {
    insightsRange = r;
    document.querySelectorAll('[data-ins-range]').forEach(b => b.classList.toggle('active', String(b.dataset.insRange) === String(r)));
    renderActivityInsights();
}
function toggleInsightRow(key) {
    if (insightsOpen.has(key)) insightsOpen.delete(key); else insightsOpen.add(key);
    renderActivityInsights();
}
function renderActivityInsights() {
    const list = document.getElementById('insights-list');
    if (!list) return;
    const DAY = 86400000;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let start;
    if (insightsRange === 'year') start = new Date(today.getFullYear(), 0, 1);
    else if (insightsRange === 'all') start = null;
    else start = new Date(today.getTime() - insightsRange * DAY);
    const q = ((document.getElementById('insights-search') || {}).value || '').trim().toLowerCase();

    const groups = {}; // category -> { days:Set, hours, color }
    let earliest = null;
    Object.keys(timeData).forEach(dateKey => {
        const p = dateKey.split('-'); if (p.length !== 3) return;
        const d = new Date(+p[0], +p[1] - 1, +p[2]);
        if (start && d < start) return;
        if (d > today) return;
        (timeData[dateKey] || []).forEach(b => {
            if (b.type === 'projected') return;
            const cat = (b.category || 'General').trim();
            if (q && !cat.toLowerCase().includes(q) && !(b.name || '').toLowerCase().includes(q)) return;
            const k = cat.toLowerCase();
            if (!groups[k]) groups[k] = { cat, days: new Set(), hours: 0, notes: 0 };
            groups[k].days.add(d.getTime());
            if (isUntimed(b)) groups[k].notes++; else groups[k].hours += countedHours(b);
            if (!earliest || d < earliest) earliest = d;
        });
    });

    const rows = Object.entries(groups).map(([k, g]) => {
        const days = [...g.days].sort((a, b) => a - b);
        const eps = [];
        days.forEach(t => {
            const last = eps[eps.length - 1];
            if (last && t - last.end <= DAY) last.end = t; else eps.push({ start: t, end: t });
        });
        const gaps = eps.slice(1).map((e, i) => (e.start - eps[i].start) / DAY);
        const avg = gaps.length ? Math.round(gaps.reduce((s, x) => s + x, 0) / gaps.length) : null;
        const lastAgo = Math.round((today - eps[eps.length - 1].end) / DAY);
        return { k, ...g, days, eps, avg, lastAgo };
    }).sort((a, b) => b.eps.length - a.eps.length || b.days.length - a.days.length);

    if (!rows.length) { list.innerHTML = `<div class="ins-empty">${q ? 'Nothing found for “' + escapeHtml(q) + '”.' : 'No activities in this period yet.'}</div>`; return; }

    const rangeStart = start || earliest || today;
    const span = Math.max(1, (today - rangeStart) / DAY);
    const fmt = t => { const d = new Date(t); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); };
    const agoText = n => n === 0 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`;
    const shown = insightsShowAll ? rows : rows.slice(0, 10);

    list.innerHTML = shown.map(r => {
        const color = getCategoryColor(r.cat);
        const times = r.eps.length;
        const parts = [`${r.days.length} day${r.days.length === 1 ? '' : 's'}`];
        if (r.avg) parts.push(`about every ${r.avg} days`);
        parts.push(`last ${agoText(r.lastAgo)}`);
        if (r.hours) parts.push(`${r.hours.toFixed(r.hours % 1 ? 1 : 0)}h logged`);
        let detail = '';
        if (insightsOpen.has(r.k)) {
            const ticks = r.eps.map(e => {
                const x = ((e.start - rangeStart) / DAY) / span * 100;
                const w = Math.max(0.6, ((e.end - e.start) / DAY + 1) / span * 100);
                return `<rect x="${x.toFixed(2)}%" y="6" width="${w.toFixed(2)}%" height="22" rx="1.5" fill="${color}"/>`;
            }).join('');
            const eps = r.eps.slice().reverse().map(e => {
                const n = Math.round((e.end - e.start) / DAY) + 1;
                return `<span class="ins-ep">${fmt(e.start)}${n > 1 ? '–' + fmt(e.end) + ' · ' + n + 'd' : ''}</span>`;
            }).join('');
            detail = `<div class="ins-detail"><svg class="ins-timeline" role="img" aria-label="When it happened"><rect x="0" y="16" width="100%" height="2" fill="var(--border-color)"/>${ticks}</svg>
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);margin:-4px 0 10px;"><span>${fmt(rangeStart)}</span><span>today</span></div>
                <div class="ins-episodes">${eps}</div></div>`;
        }
        return `<div class="ins-row${insightsOpen.has(r.k) ? ' open' : ''}">
            <div class="ins-head" onclick="toggleInsightRow('${r.k.replace(/'/g, "\\'")}')">
                <div class="ins-name"><span class="ins-dot" style="background:${color}"></span><span>${escapeHtml(r.cat)}</span></div>
                <div class="ins-count">${times} time${times === 1 ? '' : 's'}</div>
                <div class="ins-sub">${parts.join(' · ')}</div>
            </div>${detail}</div>`;
    }).join('') + (rows.length > 10 ? `<button class="ins-more" onclick="insightsShowAll=!insightsShowAll;renderActivityInsights()">${insightsShowAll ? 'Show less' : 'Show all ' + rows.length}</button>` : '');
}


// #68 "Update app" button (menu): forget the copy of the app saved on this
// device and load the newest version from the website. Your data is not
// touched (it lives in your account / this device's storage, not in that copy).
async function forceAppUpdate() {
    const es = currentLang === 'es';
    try {
        if (typeof notesCloudDirty !== 'undefined' && notesCloudDirty && currentUser) {
            const ok = confirm(es
                ? 'Tienes cambios en notas sin guardar con 💾. Guárdalos primero para estar seguro. ¿Actualizar de todas formas?'
                : "You have note changes not saved with 💾 yet. Save first to be safe. Update anyway?");
            if (!ok) return;
        }
        try { flushNoteSave(); } catch (_) {}
        try { flushAutoSaveOnExit(); } catch (_) {}
        if (typeof showSaveToast === 'function') showSaveToast(es ? 'Actualizando…' : 'Updating…');
        if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg) { try { await reg.update(); } catch (_) {} }
        }
        if (window.caches) {
            const keys = await caches.keys();
            await Promise.all(keys.filter(k => k.startsWith('nabu-')).map(k => caches.delete(k)));
        }
    } catch (e) { console.warn('Update app:', e); }
    location.replace(location.pathname + '?u=' + Date.now() + location.hash);
}
// #68 tidy the address after an update (drop the ?u=... marker)
try { if (/[?&]u=\d+/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); } catch (_) {}


// =========================================================
// #74 IMPORTANCE 1-5 for Backlog items and Kanban cards (5 = most important)
// Same object in both places, so setting it once shows in both.
// =========================================================
function getPriority(item) { const n = parseInt(item && item.priority, 10); return n >= 1 && n <= 5 ? n : 0; }
function sortByPriority(arr) {
    return arr.map((it, i) => [it, i]).sort((a, b) => (getPriority(b[0]) - getPriority(a[0])) || (a[1] - b[1])).map(x => x[0]);
}
function priorityPillHtml(item) {
    const p = getPriority(item);
    return p ? `<span class="prio-pill prio-${p}" title="Importance ${p} of 5">${p}</span>` : '';
}
function setModalPriority(n) {
    modalPriority = (modalPriority === n) ? 0 : n; // tap again to clear
    document.querySelectorAll('#modal-priority-picker .prio-pick').forEach(b => b.classList.toggle('active', parseInt(b.dataset.p, 10) === modalPriority));
}
function showModalPriority(show, value) {
    const g = document.getElementById('modal-priority-group');
    if (g) g.style.display = show ? '' : 'none';
    modalPriority = value || 0;
    document.querySelectorAll('#modal-priority-picker .prio-pick').forEach(b => b.classList.toggle('active', parseInt(b.dataset.p, 10) === modalPriority));
}
function updateSortButtons() {
    const es = currentLang === 'es';
    const b1 = document.getElementById('backlog-sort-btn');
    if (b1) { b1.classList.toggle('active', backlogSortByPriority); b1.innerText = backlogSortByPriority ? (es ? '↓ Ordenado por importancia' : '↓ Sorted by importance') : (es ? '↕ Ordenar por importancia' : '↕ Sort by importance'); }
    const b2 = document.getElementById('board-sort-btn');
    if (b2) { b2.classList.toggle('active', boardSortByPriority); b2.innerText = boardSortByPriority ? (es ? '↓ Por importancia' : '↓ By importance') : (es ? '↕ Mi orden' : '↕ My order'); }
}
function toggleBacklogSort() {
    backlogSortByPriority = !backlogSortByPriority;
    try { localStorage.setItem('nabuBacklogSortPrio', backlogSortByPriority ? '1' : '0'); } catch (_) {}
    updateSortButtons(); renderBacklogList();
}
function toggleBoardSort() {
    boardSortByPriority = !boardSortByPriority;
    try { localStorage.setItem('nabuBoardSortPrio', boardSortByPriority ? '1' : '0'); } catch (_) {}
    updateSortButtons(); renderBacklogList();
}
function readAddPriority(id) {
    const el = document.getElementById(id);
    const n = el ? parseInt(el.value, 10) : 0;
    if (el) el.value = '';
    return n >= 1 && n <= 5 ? n : 0;
}
document.addEventListener('DOMContentLoaded', updateSortButtons);
try { updateSortButtons(); } catch (_) {}


// =========================================================
// #79 INSIGHTS CHARTS (Stats tab): simple bar charts built from the
// activities, following the same period + search as "How often".
// Tap a category bar to look only at that category.
// =========================================================
let insightsMetric = 'hours';
function setInsightsMetric(m) {
    insightsMetric = m;
    document.querySelectorAll('[data-ins-metric]').forEach(b => b.classList.toggle('active', b.dataset.insMetric === m));
    renderInsightCharts();
}
function insightsFilterCategory(cat) {
    const inp = document.getElementById('insights-search');
    if (!inp) return;
    inp.value = (inp.value.trim().toLowerCase() === cat.toLowerCase()) ? '' : cat;
    renderActivityInsights();
}
function renderInsightCharts() {
    const box = document.getElementById('insights-charts');
    if (!box) return;
    const es = currentLang === 'es';
    const DAY = 86400000;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let start;
    if (insightsRange === 'year') start = new Date(today.getFullYear(), 0, 1);
    else if (insightsRange === 'all') start = null;
    else start = new Date(today.getTime() - insightsRange * DAY);
    const q = ((document.getElementById('insights-search') || {}).value || '').trim().toLowerCase();
    const useHours = insightsMetric === 'hours';

    const rows = [];
    Object.keys(timeData || {}).forEach(dateKey => {
        const p = dateKey.split('-'); if (p.length !== 3) return;
        const d = new Date(+p[0], +p[1] - 1, +p[2]);
        if ((start && d < start) || d > today) return;
        (timeData[dateKey] || []).forEach(b => {
            if (b.type === 'projected') return;
            const cat = (b.category || 'General').trim();
            if (q && !cat.toLowerCase().includes(q) && !(b.name || '').toLowerCase().includes(q)) return;
            const m = String(b.timeRange || '').match(/^(\d{1,2}):(\d{2})/);
            rows.push({ d, cat, val: useHours ? countedHours(b) : 1, hour: m ? +m[1] : null });
        });
    });

    if (!rows.length || !rows.some(r => r.val > 0)) {
        box.innerHTML = `<div class="ins-empty">${es ? 'Nada que mostrar en este periodo.' : 'Nothing to show for this period yet.'}${useHours && rows.length ? (es ? ' Prueba con "Veces".' : ' Try "Times".') : ''}</div>`;
        return;
    }
    const fmt = (v) => { const n = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return useHours ? n + 'h' : String(n); };
    const sum = (arr) => arr.reduce((t, r) => t + r.val, 0);

    // Top categories (#142 removed: over time / which days / what time)
    const catMap = {};
    rows.forEach(r => { const k = r.cat.toLowerCase(); (catMap[k] = catMap[k] || { cat: r.cat, v: 0 }).v += r.val; });
    const cats = Object.values(catMap).filter(c => c.v > 0).sort((a, b) => b.v - a.v);

    const total = sum(rows);
    box.innerHTML = `
        ${cats.length > 1 || !q ? `<div class="ins-chart-card">
            <div class="ins-chart-head"><span>${es ? 'En qué' : 'On what'}</span><span class="ins-chart-sub">${es ? 'toca una barra para ver solo esa' : 'tap a bar to see only that one'}</span></div>
            <div class="ins-hbars">${cats.slice(0, 8).map(c => `
                <button type="button" class="ins-hbar-row" onclick="insightsFilterCategory(${escapeHtml(JSON.stringify(c.cat))})">
                    <span class="ins-hbar-name">${escapeHtml(c.cat)}</span>
                    <span class="ins-hbar-track"><span class="ins-hbar" style="width:${Math.max(2, Math.round(c.v / cats[0].v * 100))}%; background:${getCategoryColor(c.cat)}"></span></span>
                    <span class="ins-hbar-val">${fmt(c.v)} <small>${Math.round(c.v / total * 100)}%</small></span>
                </button>`).join('')}</div>
        </div>` : ''}
    `;
}
// draw the charts whenever "How often" is redrawn (period / search changes, data changes)
(function () {
    const orig = renderActivityInsights;
    renderActivityInsights = function () { const r = orig.apply(this, arguments); try { renderInsightCharts(); } catch (e) { console.warn('charts', e); } return r; };
})();

// =========================================================
// #84 RICH TEXT IN NOTES (bold, italic, headings, lists, checklist...)
// Each text block is now an editable box that keeps formatting. The
// formatted version is saved in block.html; block.content always keeps
// the same text as plain text, so search, previews, download, copy and
// WhatsApp keep working exactly as before.
// =========================================================
const RICH_BLOCK_TAGS = new Set(['DIV', 'P', 'H1', 'H2', 'H3', 'BLOCKQUOTE', 'UL', 'OL', 'LI']);
const RICH_ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL', 'MARK', 'SPAN', 'FONT', 'BR', ...RICH_BLOCK_TAGS]);

function richEscape(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function richTextToHtml(text) {
    if (!text) return '';
    return text.split('\n').map(l => `<div>${l ? richEscape(l) : '<br>'}</div>`).join('');
}
function isRichCheck(n) { return n && n.nodeType === 1 && n.classList && n.classList.contains('nchk'); }

// Keeps only simple formatting (no scripts, links or odd styles)
function richSanitize(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html || '';
    const clean = (parent) => {
        [...parent.childNodes].forEach(n => {
            if (n.nodeType === 3) return;
            if (n.nodeType !== 1) { n.remove(); return; }
            clean(n);
            if (!RICH_ALLOWED.has(n.tagName)) { n.replaceWith(...n.childNodes); return; }
            const color = n.style ? n.style.color : '';
            const bg = n.style ? (n.style.backgroundColor) : '';
            const fontColor = n.tagName === 'FONT' ? n.getAttribute('color') : '';
            const chk = isRichCheck(n), checked = n.getAttribute('data-c') === '1';
            [...n.attributes].forEach(a => n.removeAttribute(a.name));
            if (chk) { n.className = 'nchk'; n.setAttribute('contenteditable', 'false'); n.setAttribute('data-c', checked ? '1' : '0'); n.textContent = ''; return; }
            if (color && /^[#a-z0-9(),.\s%]+$/i.test(color)) n.style.color = color;
            if (bg && bg !== 'transparent' && !/rgba\(0, 0, 0, 0\)/.test(bg) && /^[#a-z0-9(),.\s%]+$/i.test(bg)) n.style.backgroundColor = bg;
            if (fontColor && /^[#a-z0-9]+$/i.test(fontColor)) n.setAttribute('color', fontColor);
            if ((n.tagName === 'SPAN' || n.tagName === 'FONT') && !n.attributes.length) n.replaceWith(...n.childNodes);
        });
    };
    clean(tpl.content);
    const div = document.createElement('div');
    div.appendChild(tpl.content);
    return div.innerHTML;
}

// Walks the box in reading order and turns it into plain text. Also
// remembers where each piece of text sits, so a cursor position in the
// plain text can be found again in the box (and the other way round).
function richWalk(root) {
    let out = '';
    let started = false, justEntered = false, pendingBreak = false;
    const marks = []; // {pos, node, offset, kind}
    const emit = (s) => {
        if (pendingBreak && started && !out.endsWith('\n')) out += '\n';
        pendingBreak = false; justEntered = false; started = true;
        out += s;
    };
    const visit = (node) => {
        if (node.nodeType === 3) {
            const txt = node.nodeValue.replace(/​/g, '');
            if (pendingBreak && started && !out.endsWith('\n')) out += '\n';
            pendingBreak = false;
            if (txt.length) { justEntered = false; started = true; }
            marks.push({ pos: out.length, end: out.length + node.nodeValue.length, node, kind: 'text', zw: txt.length !== node.nodeValue.length });
            out += txt;
            return;
        }
        if (node.nodeType !== 1) return;
        if (isRichCheck(node)) {
            marks.push({ pos: out.length, node: node.parentNode, offset: [...node.parentNode.childNodes].indexOf(node), kind: 'pt' });
            emit(node.getAttribute('data-c') === '1' ? '☑ ' : '☐ ');
            return;
        }
        if (node.tagName === 'BR') {
            const last = !node.nextSibling && node.parentNode !== root;
            const lastInRoot = !node.nextSibling && node.parentNode === root;
            if (last || lastInRoot) { if (!started) started = true; return; }
            emit('\n');
            marks.push({ pos: out.length, node: node.parentNode, offset: [...node.parentNode.childNodes].indexOf(node) + 1, kind: 'pt' });
            justEntered = true;
            return;
        }
        const isBlock = node !== root && RICH_BLOCK_TAGS.has(node.tagName);
        if (isBlock) {
            if (started && !justEntered) out += '\n';
            started = true; justEntered = true; pendingBreak = false;
            marks.push({ pos: out.length, node, offset: 0, kind: 'pt' });
            if (node.tagName === 'LI') {
                const ol = node.parentNode && node.parentNode.tagName === 'OL';
                const n = ol ? [...node.parentNode.children].filter(c => c.tagName === 'LI').indexOf(node) + 1 : 0;
                out += ol ? n + '. ' : '• ';
                marks.push({ pos: out.length, node, offset: 0, kind: 'pt' });
            }
        }
        [...node.childNodes].forEach(visit);
        if (isBlock) { justEntered = false; pendingBreak = true; }
    };
    visit(root);
    return { text: out, marks };
}
function richTextOf(root) { return richWalk(root).text; }

// Plain-text position -> a spot inside the box
function richPointAt(root, pos) {
    const { marks } = richWalk(root);
    let best = { node: root, offset: 0 };
    for (const m of marks) {
        if (m.pos > pos) break;
        if (m.kind === 'text') {
            const len = m.node.nodeValue.replace(/​/g, '').length;
            if (pos <= m.pos + len) best = { node: m.node, offset: Math.min(m.node.nodeValue.length, pos - m.pos) };
            else best = { node: m.node, offset: m.node.nodeValue.length };
        } else best = { node: m.node, offset: m.offset };
    }
    return best;
}

// Cursor (or selection edge) inside the box -> plain-text position
function richOffsetOf(root, node, offset) {
    try {
        const r = document.createRange();
        r.setStart(root, 0);
        r.setEnd(node, offset);
        const tmp = document.createElement('div');
        tmp.appendChild(r.cloneContents());
        return richTextOf(tmp).length;
    } catch (e) { return 0; }
}

// Splits a block's formatted text at a plain-text position. Returns the
// two halves as {html, text}.
function richSplitBlock(block, pos) {
    const root = document.createElement('div');
    root.innerHTML = richBlockHtml(block);
    const p = richPointAt(root, pos);
    const r = document.createRange();
    r.setStart(p.node, p.offset);
    r.setEnd(root, root.childNodes.length);
    const frag = r.extractContents();
    const afterDiv = document.createElement('div');
    afterDiv.appendChild(frag);
    // drop empty leftover lines at the cut
    const trimEdge = (el, fromEnd) => {
        let n = fromEnd ? el.lastChild : el.firstChild;
        while (n && ((n.nodeType === 3 && !n.nodeValue.trim()) || (n.nodeType === 1 && !isRichCheck(n) && !n.querySelector('.nchk') && !n.textContent.trim() && n.tagName !== 'BR' && RICH_BLOCK_TAGS.has(n.tagName)))) {
            const next = fromEnd ? n.previousSibling : n.nextSibling; n.remove(); n = next;
        }
    };
    trimEdge(root, true); trimEdge(afterDiv, false);
    return { before: { html: root.innerHTML, text: richTextOf(root) }, after: { html: afterDiv.innerHTML, text: richTextOf(afterDiv) } };
}
function richBlockHtml(block) {
    if (block.html != null) return richSanitize(block.html);
    return richTextToHtml(block.content || '');
}
function richSetBlock(block, part) {
    block.content = part.text;
    if (part.html && /<(b|strong|i|em|u|s|strike|del|mark|span|font|h1|h2|h3|blockquote|ul|ol)\b/i.test(part.html)) block.html = part.html;
    else delete block.html;
}

// Makes the editable box behave like the old text box for the rest of
// the notes code (value, selectionStart, setSelectionRange...)
function makeRichEditable(el) {
    const selOffsets = () => {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0 || !el.contains(sel.anchorNode)) return null;
        const r = sel.getRangeAt(0);
        return [richOffsetOf(el, r.startContainer, r.startOffset), richOffsetOf(el, r.endContainer, r.endOffset)];
    };
    Object.defineProperty(el, 'value', { get() { return richTextOf(el); } });
    Object.defineProperty(el, 'selectionStart', {
        get() { const s = selOffsets(); return s ? s[0] : (el._lastSel ? el._lastSel[0] : 0); },
        set(v) { el.setSelectionRange(v, v); }
    });
    Object.defineProperty(el, 'selectionEnd', {
        get() { const s = selOffsets(); return s ? s[1] : (el._lastSel ? el._lastSel[1] : 0); },
        set(v) { el.setSelectionRange(v, v); }
    });
    el.setSelectionRange = (a, b) => {
        const pa = richPointAt(el, a), pb = richPointAt(el, b == null ? a : b);
        const r = document.createRange();
        try { r.setStart(pa.node, pa.offset); r.setEnd(pb.node, pb.offset); } catch (e) { r.selectNodeContents(el); r.collapse(false); }
        const sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(r);
    };
}

function richUpdateEmpty(el) {
    el.classList.toggle('is-empty', !el.textContent.replace(/​/g, '').trim() && !el.querySelector('.nchk, li'));
}

// Saves what's in the box back into the note (formatted + plain text)
function richCommit(el) {
    const id = el.dataset.blockId;
    const note = notesData.find(n => n.id === currentNoteId);
    const block = note && note.blocks.find(b => b.id === id);
    if (!block) return;
    richSetBlock(block, { html: richSanitize(el.innerHTML), text: richTextOf(el) });
    richUpdateEmpty(el);
    scheduleNoteSave(note);
}

// --- Toolbar buttons ---
var richLastEditor = null;
var richSavedRange = null;
document.addEventListener('selectionchange', () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const n = sel.anchorNode;
    const ed = n && (n.nodeType === 1 ? n : n.parentElement)?.closest?.('.note-text-block[contenteditable="true"]');
    if (ed) { richLastEditor = ed; richSavedRange = sel.getRangeAt(0).cloneRange(); updateRichToolbarState(); }
});
function richRestore() {
    const ed = richLastEditor;
    if (!ed || !document.body.contains(ed)) {
        // nothing chosen yet: use the last text block of the note
        const all = document.querySelectorAll('#note-blocks-container .note-text-block[contenteditable="true"]');
        if (!all.length) return null;
        const last = all[all.length - 1];
        last.focus({ preventScroll: true });
        const r = document.createRange(); r.selectNodeContents(last); r.collapse(false);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        richLastEditor = last;
        return last;
    }
    if (document.activeElement === ed) return ed; // still typing here: the cursor is already right
    ed.focus({ preventScroll: true });
    if (richSavedRange && ed.contains(richSavedRange.startContainer)) {
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(richSavedRange);
    }
    return ed;
}
function richCurrentLine(ed) {
    const sel = window.getSelection();
    if (!sel.rangeCount) return null;
    let n = sel.anchorNode;
    while (n && n !== ed) {
        if (n.nodeType === 1 && RICH_BLOCK_TAGS.has(n.tagName) && n.tagName !== 'UL' && n.tagName !== 'OL') return n;
        n = n.parentNode;
    }
    return null;
}
function noteFormat(cmd, arg) {
    const ed = richRestore();
    if (!ed) return;
    const keepX = window.scrollX, keepY = window.scrollY;
    const scroller = (typeof findScrollParent === 'function') ? findScrollParent(ed) : null;
    const keepInner = scroller ? scroller.scrollTop : 0;
    document.execCommand('styleWithCSS', false, cmd === 'foreColor' || cmd === 'hiliteColor' || cmd === 'hiliteSet');
    if (cmd === 'heading') {
        const line = richCurrentLine(ed);
        document.execCommand('formatBlock', false, line && line.tagName === arg ? 'DIV' : arg);
    } else if (cmd === 'quote') {
        const line = richCurrentLine(ed);
        const q = line && line.closest('blockquote');
        if (q && ed.contains(q)) document.execCommand('formatBlock', false, 'DIV');
        else document.execCommand('formatBlock', false, 'BLOCKQUOTE');
    } else if (cmd === 'hiliteColor') {
        const cur = document.queryCommandValue('backColor');
        const on = cur && !/rgba\(0, 0, 0, 0\)|transparent/.test(cur) && cur !== 'rgb(255, 255, 255)';
        document.execCommand('hiliteColor', false, on ? 'transparent' : (arg || '#fff3a3'));
    } else if (cmd === 'hiliteSet') { // #110 a chosen highlight color (or none)
        document.execCommand('hiliteColor', false, arg || 'transparent');
        if (arg) { try { localStorage.setItem('nabuHiliteColor', arg); } catch (_) {} updateHiliteButton(); }
    } else if (cmd === 'check') {
        richToggleChecklist(ed);
    } else if (cmd === 'clear') {
        document.execCommand('removeFormat');
        const line = richCurrentLine(ed);
        if (line && /^(H1|H2|H3|BLOCKQUOTE)$/.test(line.tagName)) document.execCommand('formatBlock', false, 'DIV');
    } else {
        document.execCommand(cmd, false, arg || null);
    }
    richCommit(ed);
    if (scroller && scroller.scrollTop !== keepInner) scroller.scrollTop = keepInner;
    if (window.scrollX !== keepX || window.scrollY !== keepY) window.scrollTo(keepX, keepY);
    updateRichToolbarState();
    closeNoteTextColors();
    closeNoteHiliteColors();
}

// Checklist: puts a tick box at the start of the line (or removes it)
function richToggleChecklist(ed) {
    let line = richCurrentLine(ed);
    if (!line) {
        // text sitting straight in the box: wrap the current line in its own line first
        document.execCommand('formatBlock', false, 'DIV');
        line = richCurrentLine(ed);
        if (!line) return;
    }
    const first = line.firstChild;
    if (isRichCheck(first)) {
        first.remove();
        if (line.firstChild && line.firstChild.nodeType === 3) line.firstChild.nodeValue = line.firstChild.nodeValue.replace(/^ /, '');
        return;
    }
    const box = document.createElement('span');
    box.className = 'nchk'; box.setAttribute('contenteditable', 'false'); box.setAttribute('data-c', '0');
    line.insertBefore(box, line.firstChild);
    if (line.childNodes.length === 1 || (line.childNodes.length === 2 && line.lastChild.nodeName === 'BR')) {
        const t = document.createTextNode('​');
        box.after(t);
        const r = document.createRange(); r.setStart(t, 1); r.collapse(true);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    }
}

const NOTE_TEXT_COLORS = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280'];
function toggleNoteTextColors(e) {
    if (e) e.stopPropagation();
    const p = document.getElementById('note-text-colors');
    if (!p) return;
    if (!p.dataset.built) {
        p.innerHTML = NOTE_TEXT_COLORS.map(c => `<button type="button" class="note-tc-swatch" data-c="${c}" style="${c ? 'background:' + c : ''}" title="${c ? c : 'Normal'}" onmousedown="event.preventDefault()" onclick="noteFormat('foreColor', this.dataset.c || 'inherit')">${c ? '' : 'A'}</button>`).join('');
        p.dataset.built = '1';
    }
    const open = !p.classList.contains('open');
    p.classList.toggle('open', open);
    if (open) { // a small floating row of colors next to the A button
        const b = (e && e.currentTarget) || document.querySelector('#note-text-color-wrap .nf-btn');
        const r = b.getBoundingClientRect();
        const w = p.offsetWidth, h = p.offsetHeight;
        const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left));
        const below = r.bottom + 6 + h < window.innerHeight - 8;
        p.style.left = left + 'px';
        p.style.top = (below ? r.bottom + 6 : r.top - h - 6) + 'px';
    }
}
function closeNoteTextColors() { document.getElementById('note-text-colors')?.classList.remove('open'); }
document.addEventListener('click', (e) => { if (!e.target.closest('#note-text-color-wrap')) closeNoteTextColors(); });

function updateRichToolbarState() {
    const bar = document.getElementById('note-format-bar');
    if (!bar) return;
    const ed = richLastEditor;
    const inside = ed && document.activeElement === ed;
    const q = (c) => { try { return inside && document.queryCommandState(c); } catch (e) { return false; } };
    const line = inside ? richCurrentLine(ed) : null;
    const set = (cmd, on) => bar.querySelector(`[data-fmt="${cmd}"]`)?.classList.toggle('on', !!on);
    set('bold', q('bold')); set('italic', q('italic')); set('underline', q('underline')); set('strikeThrough', q('strikeThrough'));
    set('insertUnorderedList', q('insertUnorderedList')); set('insertOrderedList', q('insertOrderedList'));
    set('H1', line && line.tagName === 'H1'); set('H2', line && line.tagName === 'H2');
    set('quote', line && line.closest && line.closest('blockquote'));
    set('check', line && isRichCheck(line.firstChild));
}

// Keyboard shortcuts inside a note: Ctrl+B / Ctrl+I / Ctrl+U
function richKeydown(e, el) {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === 'b') { e.preventDefault(); noteFormat('bold'); return true; }
        if (k === 'i') { e.preventDefault(); noteFormat('italic'); return true; }
        if (k === 'u') { e.preventDefault(); noteFormat('underline'); return true; }
    }
    // Enter on a checklist line starts a new checklist line; on an empty one, stops the list
    if (e.key === 'Enter' && !e.shiftKey) {
        const line = richCurrentLine(el);
        if (line && isRichCheck(line.firstChild)) {
            e.preventDefault();
            const empty = !line.textContent.replace(/​/g, '').trim();
            if (empty) { line.firstChild.remove(); if (!line.firstChild) line.appendChild(document.createElement('br')); richCommit(el); return true; }
            document.execCommand('insertParagraph');
            const nl = richCurrentLine(el);
            if (nl) {
                if (isRichCheck(nl.firstChild)) nl.firstChild.remove();
                const box = document.createElement('span');
                box.className = 'nchk'; box.setAttribute('contenteditable', 'false'); box.setAttribute('data-c', '0');
                nl.insertBefore(box, nl.firstChild);
                const t = document.createTextNode('​'); box.after(t);
                const r = document.createRange(); r.setStart(t, 1); r.collapse(true);
                const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
            }
            richCommit(el);
            return true;
        }
        // Enter on an empty list line ends the list
        if (line && line.tagName === 'LI' && !line.textContent.replace(/\u200b/g, '').trim()) {
            e.preventDefault();
            const ol = line.parentNode && line.parentNode.tagName === 'OL';
            document.execCommand(ol ? 'insertOrderedList' : 'insertUnorderedList');
            richCommit(el);
            return true;
        }
        // Enter on a heading continues with normal text
        if (line && /^H[123]$/.test(line.tagName)) {
            setTimeout(() => {
                const nl = richCurrentLine(el);
                if (nl && /^H[123]$/.test(nl.tagName) && !nl.textContent.trim()) { document.execCommand('formatBlock', false, 'DIV'); richCommit(el); }
            }, 0);
        }
    }
    return false;
}

// Joins two text blocks (Backspace at the start of one): the first line
// of the second continues the last line of the first, like before.
function richJoin(a, b) {
    const root = document.createElement('div');
    root.innerHTML = richBlockHtml(a);
    const other = document.createElement('div');
    other.innerHTML = richBlockHtml(b);
    const last = root.lastElementChild, first = other.firstElementChild;
    if (last && first && last === root.lastChild && first === other.firstChild && last.tagName === 'DIV' && first.tagName === 'DIV') {
        if (last.lastChild && last.lastChild.nodeName === 'BR') last.lastChild.remove();
        while (first.firstChild) last.appendChild(first.firstChild);
        first.remove();
    }
    while (other.firstChild) root.appendChild(other.firstChild);
    return { html: root.innerHTML, text: richTextOf(root) };
}


// =========================================================
// #88 BETA LOOKS - only the owner's account sees this. Lets the owner
// try different ways the whole app could look on a computer before
// anything changes for everyone. The choice is saved on this device.
//   wide - uses the whole screen: chronometer and today side by side,
//          stats in two columns
//   rail - a side menu on the left, one section at a time, full width
// =========================================================
var BETA_OWNER_HASHES = ['d695681889ace673a3bde2e3dca2f9490c9e972e88aebddc3bee4e6977dd58bf', 'a369727eef4af74854a08e2e6793c952e077c4ad338c8bf8cb7a9c0c68fbde30'];
var BETA_LOOKS = [
    { id: '', name: 'Current look', desc: 'How everyone sees Nabu today.' },
    { id: 'wide', name: 'A · Whole screen', desc: 'Uses the full width of the screen. Chronometer and Today sit side by side, Stats in two columns, bigger Kanban and Notes.' },
    { id: 'rail', name: 'B · Side menu', desc: 'A menu on the left like a desktop app. You see one section at a time, using the whole screen, with a calmer, flatter style.' }
];
var betaIsOwner = false;
async function sha256Hex(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function refreshBetaAccess() {
    if (!BETA_LOOKS || !BETA_OWNER_HASHES || !BETA_RAIL_ITEMS) { setTimeout(refreshBetaAccess, 0); return; } // app still loading
    let ok = false;
    try {
        // every email the account is known by (login email, Google/Apple sign-in, profile)
        const u = currentUser || {};
        const emails = new Set([u.email, u.user_metadata && u.user_metadata.email, ...((u.identities || []).map(i => i && i.identity_data && i.identity_data.email))]
            .filter(Boolean).map(e => String(e).trim().toLowerCase()));
        if (window.crypto && crypto.subtle) for (const em of emails) { if (BETA_OWNER_HASHES.includes(await sha256Hex(em))) { ok = true; break; } }
    } catch (e) {}
    betaIsOwner = ok;
    const btn = document.getElementById('beta-looks-btn');
    if (btn) btn.style.display = ok ? '' : 'none';
    applyBetaLook(ok ? getBetaLook() : '');
}
function getBetaLook() { try { return localStorage.getItem('nabuBetaLook') || ''; } catch (e) { return ''; } }
function setBetaLook(id) {
    try { if (id) localStorage.setItem('nabuBetaLook', id); else localStorage.removeItem('nabuBetaLook'); } catch (e) {}
    applyBetaLook(id);
    document.querySelectorAll('.beta-look-option').forEach(o => o.classList.toggle('on', o.dataset.look === id));
}
function applyBetaLook(id) {
    const root = document.documentElement;
    BETA_LOOKS.forEach(l => { if (l.id) root.classList.toggle('beta-' + l.id, l.id === id); });
    if (id === 'rail') { buildBetaRail(); betaRailGo(betaRailSection || (function(){ try { return localStorage.getItem('nabuBetaRailSection'); } catch (e) { return null; } })() || 'plan'); }
    else document.querySelectorAll('.beta-rail-hidden').forEach(el => el.classList.remove('beta-rail-hidden'));
    syncBetaTimerBar();
    syncBetaMenuIcons();
    try { if (typeof refreshApp === 'function' && document.getElementById('matrix-grid')) refreshApp(); } catch (e) {}
    window.dispatchEvent(new Event('resize')); // let the calendar and charts re-measure
}
function openBetaLooks() {
    if (typeof closeHeaderMenu === 'function') closeHeaderMenu();
    document.getElementById('beta-looks-modal')?.remove();
    const cur = getBetaLook();
    const m = document.createElement('div');
    m.id = 'beta-looks-modal';
    m.className = 'beta-looks-overlay';
    m.innerHTML = `<div class="beta-looks-card">
        <div class="beta-looks-head"><strong>🧪 Beta looks</strong><button type="button" class="beta-looks-close" onclick="document.getElementById('beta-looks-modal').remove()">✕</button></div>
        <div class="beta-looks-sub">Only you can see this. Try a look on your computer; nothing changes for anyone else. Pick “Current look” to go back.</div>
        ${BETA_LOOKS.map(l => `<button type="button" class="beta-look-option ${l.id === cur ? 'on' : ''}" data-look="${l.id}" onclick="setBetaLook('${l.id}')"><span class="beta-look-name">${l.name}</span><span class="beta-look-desc">${l.desc}</span></button>`).join('')}
        <div class="beta-looks-foot">${isMobileNavViewport() ? 'These looks are for the computer; on the phone the app stays the same.' : 'Your choice is remembered on this computer.'}</div>
    </div>`;
    m.addEventListener('click', (e) => { if (e.target === m) m.remove(); });
    document.body.appendChild(m);
}

// --- Look B: side menu ---
var betaRailSection = null;
var BETA_RAIL_ITEMS = [
    ['timer', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>', 'Timer'],
    ['plan', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', 'Plan'],
    ['log', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>', 'Summary'], // #121 was Log
    ['stats', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>', 'Stats'],
    ['habits', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>', 'Habits'], // #165
    ['board', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/></svg>', 'Kanban'],
    ['notes', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>', 'Notes'],
    ['maps', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="16" width="7" height="5" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><path d="M10 5.5h4M17.5 8v8"/></svg>', 'Maps'] // #214
];
var BETA_RAIL_MENU_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
function buildBetaRail() {
    if (document.getElementById('beta-rail')) return;
    const rail = document.createElement('nav');
    rail.id = 'beta-rail';
    rail.innerHTML = `<div class="beta-rail-logo"><img src="nabu-favicon.svg" alt="">Nabu</div><div class="beta-rail-label">Workspace</div>` +
        BETA_RAIL_ITEMS.map(([id, ic, label]) => `<button type="button" class="beta-rail-item" data-sec="${id}" title="${label}" onclick="betaRailGo('${id}')"><span class="beta-rail-ic">${ic}</span><span class="brl">${label}</span></button>`).join('') +
        `<div class="beta-rail-spacer"></div><button type="button" class="beta-rail-item" data-menu="1" onclick="toggleHeaderMenu()"><span class="beta-rail-ic">${BETA_RAIL_MENU_ICON}</span><span class="brl">Settings & more</span></button>`;
    const rc = document.createElement('div'); rc.id = 'rail-cal'; rc.className = 'rail-cal'; // #209 mini month calendar
    rail.insertBefore(rc, rail.querySelector('.beta-rail-spacer'));
    document.body.appendChild(rail);
    updateBetaRailLabels();
    renderRailCal();
}
// #165 side menu in the app's language
function updateBetaRailLabels() {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const L = es ? { timer: 'Cronómetro', plan: 'Plan', log: 'Resumen', stats: 'Estadísticas', habits: 'Hábitos', board: 'Kanban', notes: 'Notas', maps: 'Mapas', menu: 'Ajustes' }
                 : { timer: 'Timer', plan: 'Plan', log: 'Summary', stats: 'Stats', habits: 'Habits', board: 'Kanban', notes: 'Notes', maps: 'Maps', menu: 'Settings' };
    const hm = document.getElementById('habits-menu-lbl'); if (hm) hm.textContent = L.habits;
    const mm = document.getElementById('maps-menu-lbl'); if (mm) mm.textContent = L.maps; const mt = document.getElementById('maps-title-lbl'); if (mt) mt.textContent = L.maps;
    document.querySelectorAll('#beta-rail .beta-rail-item').forEach(b => { const s = b.querySelector('.brl'); if (s) s.textContent = L[b.dataset.menu ? 'menu' : b.dataset.sec] || s.textContent; });
}
function betaRailGo(sec) {
    document.getElementById('all-sessions-details-section')?.classList.remove('shown-on-demand'); // #159
    betaRailSection = sec;
    document.documentElement.classList.toggle('tm-page', sec === 'timer'); // #166
    document.documentElement.dataset.rsec = sec; // #211
    if (sec === 'maps') setTimeout(() => { if (typeof mpRender === 'function') mpRender(); }, 0); // #214
    if (sec === 'timer') setTimeout(tmScrollToNow, 30);
    try { localStorage.setItem('nabuBetaRailSection', sec); } catch (e) {}
    if (!document.documentElement.classList.contains('beta-rail')) return;
    document.querySelectorAll('[data-mobile-section]').forEach(el => {
        if (el.closest('#beta-rail')) return;
        el.classList.toggle('beta-rail-hidden', el.dataset.mobileSection !== sec);
    });
    document.querySelectorAll('#beta-rail .beta-rail-item[data-sec]').forEach(b => b.classList.toggle('on', b.dataset.sec === sec));
    document.querySelectorAll('details.details-section').forEach(d => { if (!d.open) d.open = true; }); // #149 one page per thing: never folded
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resize'));
}
// #90 show the Beta looks button right away, even before logging in
setTimeout(refreshBetaAccess, 0);

// #94 Look B: the "Category / Description / Start" bar sits at the bottom
// of the Chronometer (computer only). Moved back to its usual place for
// every other look and on the phone.
var betaTimerBarHome = null;
function syncBetaTimerBar() {
    const bottom = document.getElementById('timer-page-bottom');
    const card = document.querySelector('#timer-page-top .card.stopwatch');
    if (!bottom || !card) return;
    if (!betaTimerBarHome) {
        const bar = bottom.querySelector(':scope > .live-timer-bar');
        if (!bar) return;
        betaTimerBarHome = { bar, next: bar.nextElementSibling };
    }
    const { bar, next } = betaTimerBarHome;
    const wantInCard = document.documentElement.classList.contains('beta-rail') && !isMobileNavViewport();
    if (wantInCard && bar.parentElement !== card) { card.appendChild(bar); bar.classList.add('in-chrono'); }
    else if (!wantInCard && bar.parentElement !== bottom) { bottom.insertBefore(bar, next && next.parentElement === bottom ? next : bottom.firstChild); bar.classList.remove('in-chrono'); }
}
window.addEventListener('resize', () => { if (betaTimerBarHome) syncBetaTimerBar(); });

// #100 Big calendar keys (computer): ← / → = previous / next week,
// Ctrl + ← / → (Cmd on Mac) = previous / next month.
document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.altKey || e.shiftKey || e.defaultPrevented) return;
    if (typeof isMobileNavViewport === 'function' && isMobileNavViewport()) return;
    const a = document.activeElement;
    if (a && (['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) || a.isContentEditable)) return;
    const planner = document.getElementById('planner-section');
    if (!planner || !planner.open || !planner.getClientRects().length) return;
    if ([...document.querySelectorAll('.modal-overlay')].some(m => getComputedStyle(m).display !== 'none' && m.getClientRects().length)) return;
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) shiftPlannerMonth(dir); else shiftPlannerWeek(dir);
});

// #135 Same keys for "Análisis por categoría" when it's on screen and the
// big calendar isn't (look B Stats page).
document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    const a = document.activeElement;
    if (a && (['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) || a.isContentEditable)) return;
    const sec = document.getElementById('analytics-details-section');
    if (!sec || !sec.open || !sec.getClientRects().length) return;
    const r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    if ([...document.querySelectorAll('.modal-overlay')].some(m => getComputedStyle(m).display !== 'none' && m.getClientRects().length)) return;
    e.preventDefault();
    shiftStatsPeriod(e.key === 'ArrowLeft' ? -1 : 1);
});

// #102 Show / hide the daily totals (big calendar and Today, separately)
function dayTotalsOn(which) { try { return localStorage.getItem('nabuDayTotals_' + which) !== 'off'; } catch (_) { return true; } }
function toggleDayTotals(which) {
    try { localStorage.setItem('nabuDayTotals_' + which, dayTotalsOn(which) ? 'off' : 'on'); } catch (_) {}
    if (which === 'big') renderVisualMatrix(); else renderTodayStrip();
    // #155 hiding/showing the Today totals gives that space back to the calendar
    if (which !== 'big' && typeof layoutTimerPageForMobile === 'function') layoutTimerPageForMobile();
}
function updateDayTotalsToggles() {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const big = document.getElementById('big-sum-toggle');
    if (big) { const on = dayTotalsOn('big'); big.textContent = on ? (es ? 'Ocultar totales' : 'Hide totals') : (es ? 'Mostrar totales' : 'Show totals'); big.classList.toggle('on', on); }
    const td = document.getElementById('today-sum-toggle');
    if (td) { const on = dayTotalsOn('today'); td.textContent = on ? (es ? 'Ocultar totales' : 'Hide totals') : (es ? 'Mostrar totales del día' : 'Show day totals'); }
}

// #104 Notes "Cards" view: see many notes at once in the big white area,
// each as a taller card with more of its text. Click one to open it.
// Switch between List / Cards in the notes sidebar (computer only).
var notesLastVisible = [];
var notesGridOpen = false;
function getNotesViewMode() { try { return localStorage.getItem('nabuNotesView') === 'cards' ? 'cards' : 'list'; } catch (_) { return 'list'; } }
function notesCardsActive() { return getNotesViewMode() === 'cards' && !(typeof isMobileNavViewport === 'function' && isMobileNavViewport()); }
function setNotesViewMode(mode) {
    try { localStorage.setItem('nabuNotesView', mode); } catch (_) {}
    notesGridOpen = mode === 'cards';
    renderNotesGrid();
}
function showNotesGrid() { if (!notesCardsActive()) return; flushNoteSave(); notesGridOpen = true; renderNotesGrid(); }
function openNoteFromGrid(id) { notesGridOpen = false; renderNotesGrid(); selectNote(id); }
function noteCardText(note) {
    ensureNoteBlocks(note);
    return note.blocks.filter(b => b.type === 'text').map(b => (b.content || '').trim()).filter(Boolean).join('\n').slice(0, 900);
}
function renderNotesGrid() {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const cards = notesCardsActive();
    document.querySelectorAll('.notes-view-switch button').forEach(b => b.classList.toggle('on', b.dataset.v === (cards ? 'cards' : 'list')));
    const allBtn = document.getElementById('notes-show-grid-btn');
    if (allBtn) allBtn.style.display = cards ? '' : 'none';
    const pane = document.querySelector('#notes-section .notes-editor-pane');
    const grid = document.getElementById('notes-grid-view');
    if (!pane || !grid) return;
    const open = cards && notesGridOpen;
    pane.classList.toggle('grid-open', open);
    if (!open) { grid.querySelectorAll('audio').forEach(a => a.pause()); grid.innerHTML = ''; return; }
    if (!notesGridForce && [...grid.querySelectorAll('audio')].some(a => !a.paused)) return; // never cut a voice note that's playing
    notesGridForce = false;
    // rebuilding must never move the page
    const keepY = window.scrollY, keepH = grid.offsetHeight;
    grid.style.minHeight = keepH + 'px';
    const label = activeNotebookFilter === NO_NOTEBOOK ? noNotebookLabel() : (activeNotebookFilter || (es ? 'Todas las notas' : 'All notes'));
    const fmt = ts => ts ? new Date(ts).toLocaleDateString(es ? 'es' : undefined, { month: 'short', day: 'numeric' }) : '';
    const cardsHtml = notesLastVisible.map(note => {
        const col = getNoteColor(note.notebook);
        // #105 the card is painted with the page color chosen for the note
        let paint = '';
        if (note.color) {
            paint = note.colorStrength === 'full'
                ? `--ncbg:${note.color};--nct:${getReadableTextColor(note.color)};`
                : `--ncbg:color-mix(in srgb, ${note.color} 22%, var(--card-bg));`;
        }
        const img = (note.blocks || []).find(b => b.type === 'image' && typeof b.imageData === 'string' && /^(data:|https?:|blob:)/.test(b.imageData));
        const v = getNoteVoiceCount(note), ph = getNoteImageCount(note);
        const vOpen = v && notesGridVoicesOpen.has(note.id);
        const voiceBtn = v ? `<button type="button" class="note-card-voice-btn${vOpen ? ' on' : ''}" onclick="event.stopPropagation(); toggleCardVoices('${note.id}')">🎙️ ${v} <span class="nc-caret">▾</span></button>` : '';
        const badges = [voiceBtn, ph ? `<span>📷 ${ph}</span>` : ''].filter(Boolean).join('<span class="nc-sep">·</span>');
        let voicesHtml = '';
        if (vOpen) {
            assignVoiceNumbers(note);
            voicesHtml = `<div class="note-card-voices" onclick="event.stopPropagation()">` + note.blocks.filter(b => b.type === 'audio').map((b, i) => {
                const name = (b.memo || '').trim() || (b.label && b.label !== 'Voice note' ? b.label : `${es ? 'Nota de voz' : 'Voice note'} ${b.voiceNo || i + 1}`);
                const src = b.audioData ? getAudioPlaybackUrl(b) : '';
                return `<div class="ncv-row"><div class="ncv-name"><span>${escapeHtml(name)}</span>${b.duration ? `<span class="ncv-dur">${formatAudioDuration(b.duration)}</span>` : ''}</div>${src ? `<audio controls preload="none" src="${escapeHtml(src)}"></audio>` : `<div class="ncv-missing">${es ? 'Audio no disponible' : 'Audio not available'}</div>`}</div>`;
            }).join('') + `</div>`;
        }
        const text = noteCardText(note);
        const emptyNote = isNoteEmpty(note); // #108
        return `<div class="note-card${note.color ? ' painted' : ''}${vOpen ? ' voices-open' : ''}${emptyNote ? ' note-is-empty' : ''}" style="--nc:${col};${paint}" onclick="openNoteFromGrid('${note.id}')">
            <div class="note-card-title">${formatNoteListTitle(note.title)}</div>
            <div class="note-card-meta">${note.notebook ? `<span class="note-card-nb" style="color:${getNoteColor(note.notebook)};border-color:${getNoteColor(note.notebook)}">${escapeHtml(note.notebook)}</span>` : ''}<span>${fmt(note.updatedAt || note.createdAt)}</span></div>
            ${img ? `<div class="note-card-img"><img src="${escapeHtml(img.imageData)}" alt="" loading="lazy"></div>` : ''}
            ${emptyNote ? `<div class="note-card-empty"><span>${es ? 'Nota vacía' : 'Empty note'}</span><button type="button" onclick="event.stopPropagation(); deleteNoteFromGrid('${note.id}')">🗑 ${es ? 'Borrar' : 'Delete'}</button></div>` : `<div class="note-card-text${img ? ' short' : ''}">${text ? escapeHtml(text) : `<span class="note-card-blank">${es ? 'Sin texto' : 'No text yet'}</span>`}</div>`}
            ${badges ? `<div class="note-card-badges">${badges}</div>` : ''}
            ${voicesHtml}
            <button type="button" class="note-card-del" title="${es ? 'Mover a la papelera' : 'Move to Trash'}" onclick="event.stopPropagation(); deleteNoteFromGrid('${note.id}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg></button>
        </div>`;
    }).join('');
    grid.innerHTML = `<div class="notes-grid-head"><span>${escapeHtml(label)}</span><span class="notes-grid-count">${notesLastVisible.length}</span></div>`
        + (notesLastVisible.length ? `<div class="notes-grid">${cardsHtml}</div>` : `<div class="notes-grid-empty">${notesSearchQuery ? (es ? 'Ninguna nota coincide.' : 'No notes match.') : (es ? 'No hay notas aquí.' : 'No notes here yet.')}</div>`);
    setTimeout(() => { grid.style.minHeight = ''; }, 0);
    if (window.scrollY !== keepY) window.scrollTo(0, keepY);
}
(function () {
    const origList = renderNotesList;
    renderNotesList = function () { const r = origList.apply(this, arguments); try { renderNotesGrid(); } catch (_) {} return r; };
    const origSearch = handleNotesSearch;
    handleNotesSearch = function () { if (notesCardsActive()) notesGridOpen = true; return origSearch.apply(this, arguments); };
    const origNb = selectNotebookFilter;
    selectNotebookFilter = function () { if (notesCardsActive()) notesGridOpen = true; return origNb.apply(this, arguments); };
    const origCreate = createNote;
    createNote = function () { notesGridOpen = false; try { renderNotesGrid(); } catch (_) {} return origCreate.apply(this, arguments); };
    // picking a note in the sidebar list also leaves the cards
    document.addEventListener('click', (e) => {
        if (notesGridOpen && e.target.closest && e.target.closest('#notes-list .note-list-item') && !e.target.closest('.note-list-item-category')) {
            notesGridOpen = false; renderNotesGrid();
        }
    }, true);
    window.addEventListener('resize', () => { try { renderNotesGrid(); } catch (_) {} });
    notesGridOpen = getNotesViewMode() === 'cards';
})();

// #106 cards: voice notes dropdown + delete
var notesGridVoicesOpen = new Set();
var notesGridForce = false;
function toggleCardVoices(id) {
    if (notesGridVoicesOpen.has(id)) notesGridVoicesOpen.delete(id); else notesGridVoicesOpen.add(id);
    notesGridForce = true;
    renderNotesGrid();
}
async function deleteNoteFromGrid(id) {
    const note = notesData.find(n => n.id === id);
    if (!note) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const ok = await showConfirmDialog(es ? `¿Mover "${note.title || 'Nota sin título'}" a la papelera? Puedes recuperarla durante 30 días.` : `Move "${note.title || 'Untitled note'}" to Trash? You can restore it for 30 days.`);
    if (!ok) return;
    if (id === currentNoteId) stopNoteRecordingIfActive();
    pushNotesUndoSnapshot();
    if (note.blocks) note.blocks.forEach(b => { if (b.type === 'audio') releaseAudioObjectUrl(b.id); });
    pushToTrash({ type: 'note', data: JSON.parse(JSON.stringify(note)), noteTitle: note.title || 'Untitled note' });
    notesData = notesData.filter(n => n.id !== id);
    notesGridVoicesOpen.delete(id);
    saveNotesData();
    if (id === currentNoteId) {
        currentNoteId = null;
        const editor = document.getElementById('notes-editor');
        const emptyState = document.getElementById('notes-empty-state');
        if (editor) editor.style.display = 'none';
        if (emptyState) emptyState.style.display = 'flex';
        applyNotePageColor(null);
    }
    notesGridForce = true;
    renderNotesList();
}

// #107 Select text AND photos (and voice notes) together, then copy, cut
// or paste them as one piece:
//  - drag with the mouse from one block into another (like Word) to
//    select every block in between, or Shift+click the ⋮⋮ grips;
//  - Ctrl+C copies, Ctrl+X cuts (it goes to Trash too, so nothing is
//    lost), Ctrl+V pastes them at the cursor - in this note or another.
var noteBlocksClipboard = null;
var noteBlocksPasteHandled = false;
function noteBlocksPlainText(blocks) {
    return blocks.map(b => b.type === 'text' ? (b.content || '') : b.type === 'image' ? '[photo]' : b.type === 'audio' ? '[voice note]' : b.type === 'divider' ? '----------' : '').join('\n\n');
}
function rememberNoteBlocks(note, cut) {
    const blocks = note.blocks.filter(b => selectedBlockIds.includes(b.id));
    if (!blocks.length) return null;
    noteBlocksClipboard = { blocks: JSON.parse(JSON.stringify(blocks)), text: noteBlocksPlainText(blocks) };
    return blocks;
}
function noteClipStatus(msg) { setVoiceStatus(msg); setTimeout(() => setVoiceStatus(''), 2200); }
function copySelectedNoteBlocks(cut) {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note) return;
    const blocks = rememberNoteBlocks(note, cut);
    if (!blocks) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(noteBlocksClipboard.text).catch(() => {});
    const n = blocks.length;
    if (cut) {
        pushNotesUndoSnapshot();
        blocks.forEach(block => {
            if (block.type === 'audio') releaseAudioObjectUrl(block.id);
            pushToTrash({ type: 'block', data: JSON.parse(JSON.stringify(block)), noteId: note.id, noteTitle: note.title || 'Untitled note' });
        });
        note.blocks = note.blocks.filter(b => !selectedBlockIds.includes(b.id));
        if (note.blocks.length === 0) note.blocks.push({ id: genBlockId(), type: 'text', content: '' });
        selectedBlockIds = [];
        renderNoteBlocks(note);
        scheduleNoteSave(note);
        renderNotesList();
        noteClipStatus(es ? `Cortado (${n}) – pégalo con Ctrl+V` : `Cut ${n} item${n > 1 ? 's' : ''} – paste with Ctrl+V`);
    } else {
        noteClipStatus(es ? `Copiado (${n})` : `Copied ${n} item${n > 1 ? 's' : ''}`);
    }
}
function pasteNoteBlocks() {
    const note = notesData.find(n => n.id === currentNoteId);
    if (!note || !noteBlocksClipboard) return;
    ensureNoteBlocks(note);
    pushNotesUndoSnapshot();
    const copies = noteBlocksClipboard.blocks.map(b => {
        const c = JSON.parse(JSON.stringify(b));
        c.id = genBlockId();
        if (c.type === 'audio') delete c.voiceNo; // gets its own number in this note
        return c;
    });
    let insertAt;
    const selIdx = note.blocks.map((b, i) => selectedBlockIds.includes(b.id) ? i : -1).filter(i => i >= 0);
    if (selIdx.length) insertAt = Math.max(...selIdx) + 1;
    else insertAt = splitFocusedTextBlockForInsert(note).insertAt;
    note.blocks.splice(insertAt, 0, ...copies);
    assignVoiceNumbers(note);
    selectedBlockIds = copies.map(c => c.id);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    renderNoteBlocks(note);
    scheduleNoteSave(note);
    renderNotesList();
}
// Ctrl+V while typing in a note: if the clipboard still holds what we
// copied from the blocks, paste the real blocks (photos included)
document.addEventListener('paste', (e) => {
    if (!noteBlocksClipboard || !currentNoteId) return;
    if (noteBlocksPasteHandled) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    const editor = document.getElementById('notes-editor');
    if (!editor || editor.style.display === 'none' || !editor.contains(e.target)) return;
    const cd = e.clipboardData || window.clipboardData;
    const txt = cd ? cd.getData('text/plain') : '';
    const norm = v => String(v || '').replace(/\r/g, '').trim();
    if (!txt || norm(txt) !== norm(noteBlocksClipboard.text)) return; // something else was copied since
    e.preventDefault();
    e.stopImmediatePropagation();
    pasteNoteBlocks();
}, true);

// Drag-select across blocks
(function () {
    let startId = null, dragging = false, suppressClick = false;
    const blockIdAt = (el) => { const w = el && el.closest && el.closest('#notes-editor [data-block-id]'); return w ? w.dataset.blockId : null; };
    document.addEventListener('mousedown', (e) => {
        startId = null; dragging = false;
        if (e.button !== 0 || e.shiftKey) return;
        const ed = document.getElementById('notes-editor');
        if (!ed || !ed.contains(e.target)) return;
        if (e.target.closest('.block-select-handle, button, audio, input, textarea, select, .note-block-actions, [class*="resize"]')) return;
        startId = blockIdAt(e.target);
    });
    document.addEventListener('mousemove', (e) => {
        if (!startId || !(e.buttons & 1)) return;
        const curId = blockIdAt(document.elementFromPoint(e.clientX, e.clientY));
        if (!curId || (curId === startId && !dragging)) return;
        const note = notesData.find(n => n.id === currentNoteId);
        if (!note) return;
        const a = note.blocks.findIndex(b => b.id === startId), b2 = note.blocks.findIndex(b => b.id === curId);
        if (a < 0 || b2 < 0) return;
        if (!dragging) {
            dragging = true;
            document.body.classList.add('nb-drag-selecting');
            if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        }
        const ids = note.blocks.slice(Math.min(a, b2), Math.max(a, b2) + 1).map(b => b.id);
        selectedBlockIds = ids;
        try { window.getSelection().removeAllRanges(); } catch (_) {}
        document.querySelectorAll('#notes-editor .block-selected').forEach(el => el.classList.remove('block-selected'));
        ids.forEach(id => document.querySelectorAll(`#notes-editor [data-block-id="${id}"]`).forEach(el => {
            if (!el.parentElement || !el.parentElement.closest(`[data-block-id="${id}"]`)) el.classList.add('block-selected');
        }));
        e.preventDefault();
    });
    document.addEventListener('mouseup', () => {
        if (dragging) {
            suppressClick = true; setTimeout(() => { suppressClick = false; }, 0);
            document.body.classList.remove('nb-drag-selecting');
            try { window.getSelection().removeAllRanges(); } catch (_) {}
        }
        startId = null; dragging = false;
    });
    // the click that ends a drag must not clear what was just selected
    document.addEventListener('click', (e) => { if (suppressClick) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
})();

// #108 a note with nothing inside (no text, photo or voice note)
function isNoteEmpty(note) {
    ensureNoteBlocks(note);
    return !note.blocks.some(b => b.type === 'image' || b.type === 'audio' || (b.type === 'text' && (b.content || '').trim()));
}

// #109 Look B: the Settings & more menu as a clean list with simple line
// icons (no emoji tiles). Original icons come back when leaving look B.
var BETA_MENU_SVG = {
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5"/><path d="M5 3h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    note: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    dot: '<circle cx="12" cy="12" r="3"/>'
};
function betaMenuIconFor(btn) {
    const t = ((btn.id || '') + ' ' + (btn.getAttribute('onclick') || '') + ' ' + (btn.title || '') + ' ' + btn.textContent).toLowerCase();
    const rules = [['unlink', 'link'], ['upgrade|pro|plan|pric', 'star'], ['remind', 'bell'], ['shortcut', 'keyboard'], ['update|actualiz', 'refresh'], ['beta', 'flask'],
        ['lang|idioma', 'globe'], ['duplicate|duplicar', 'copy'], ['copy|copiar', 'copy'], ['move the open note to another|notebook', 'folder'], ['trash|papelera|delete|borrar', 'trash'],
        ['share|compart|whatsapp', 'share'], ['import', 'upload'], ['export|download|descarg', 'download'], ['note|nota', 'note']];
    for (const [re, ic] of rules) if (new RegExp(re).test(t)) return ic;
    return 'dot';
}
function syncBetaMenuIcons() {
    const on = document.documentElement.classList.contains('beta-rail');
    document.querySelectorAll('#header-actions .icon-badge').forEach(badge => {
        if (on) {
            if (badge.querySelector('svg') && !badge.dataset.betaOrig) return; // already a line icon
            if (!badge.dataset.betaOrig) badge.dataset.betaOrig = badge.innerHTML;
            const btn = badge.closest('.theme-toggle-btn') || badge.parentElement;
            badge.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${BETA_MENU_SVG[betaMenuIconFor(btn)]}</svg>`;
        } else if (badge.dataset.betaOrig) {
            badge.innerHTML = badge.dataset.betaOrig;
            delete badge.dataset.betaOrig;
        }
    });
}
setTimeout(() => { try { syncBetaMenuIcons(); } catch (_) {} }, 0);

// #110 More highlight colors: the "ab" button uses the last color you
// picked; the small ▾ next to it opens the full set.
const NOTE_HILITE_COLORS = [
    ['rgba(250, 204, 21, 0.45)', 'Yellow'], ['rgba(74, 222, 128, 0.40)', 'Green'], ['rgba(96, 165, 250, 0.40)', 'Blue'],
    ['rgba(244, 114, 182, 0.40)', 'Pink'], ['rgba(251, 146, 60, 0.42)', 'Orange'], ['rgba(167, 139, 250, 0.42)', 'Purple'],
    ['rgba(248, 113, 113, 0.42)', 'Red'], ['rgba(45, 212, 191, 0.40)', 'Teal'], ['rgba(156, 163, 175, 0.40)', 'Gray']
];
function currentHiliteColor() { try { return localStorage.getItem('nabuHiliteColor') || NOTE_HILITE_COLORS[0][0]; } catch (_) { return NOTE_HILITE_COLORS[0][0]; } }
function updateHiliteButton() {
    const btn = document.querySelector('#note-format-bar .nf-btn[data-fmt="hilite"]');
    if (!btn) return;
    btn.setAttribute('onclick', `noteFormat('hiliteColor', '${currentHiliteColor()}')`);
    const sw = btn.querySelector('.nf-hl');
    if (sw) sw.style.background = currentHiliteColor().replace(/0\.\d+\)$/, '0.6)');
}
function toggleNoteHiliteColors(e) {
    if (e) e.stopPropagation();
    closeNoteTextColors();
    const p = document.getElementById('note-hl-colors');
    if (!p) return;
    if (!p.dataset.built) {
        const es = typeof currentLang !== 'undefined' && currentLang === 'es';
        p.innerHTML = NOTE_HILITE_COLORS.map(([c, n]) => `<button type="button" class="note-tc-swatch note-hl-swatch" style="background:${c.replace(/0\.\d+\)$/, '0.75)')}" title="${n}" onmousedown="event.preventDefault()" onclick="noteFormat('hiliteSet', '${c}')"></button>`).join('')
            + `<button type="button" class="note-tc-swatch note-hl-none" title="${es ? 'Quitar resaltado' : 'No highlight'}" onmousedown="event.preventDefault()" onclick="noteFormat('hiliteSet', '')">✕</button>`;
        p.dataset.built = '1';
    }
    const open = !p.classList.contains('open');
    p.classList.toggle('open', open);
    if (open) {
        const b = (e && e.currentTarget) || document.querySelector('#note-hl-wrap .nf-hl-more');
        const r = b.getBoundingClientRect();
        const w = p.offsetWidth, h = p.offsetHeight;
        p.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left - 30)) + 'px';
        p.style.top = (r.bottom + 6 + h < window.innerHeight - 8 ? r.bottom + 6 : r.top - h - 6) + 'px';
    }
}
function closeNoteHiliteColors() { document.getElementById('note-hl-colors')?.classList.remove('open'); }
document.addEventListener('click', (e) => { if (!e.target.closest('#note-hl-wrap')) closeNoteHiliteColors(); });
setTimeout(() => { try { updateHiliteButton(); } catch (_) {} }, 0);

function noNotebookLabel() { return (typeof currentLang !== 'undefined' && currentLang === 'es') ? 'Sin cuaderno' : 'No notebook'; }


// ===================================================================
// #139 Kanban views (Beta look B): "Estado" (To do / Doing / Done, as
// before), "Por categoría" (one colored column per activity) and
// "Proyectos" (goals made of steps, with a fill bar that shows how far
// along you are and a "where I left off" note per step).
// ===================================================================
function kbViewMode() {
    if (!document.documentElement.classList.contains('beta-rail')) return 'status';
    try { const v = localStorage.getItem('nabuKbView'); return v === 'cat' || v === 'steps' ? v : 'status'; } catch (_) { return 'status'; }
}
function setKbView(v) { try { localStorage.setItem('nabuKbView', v); } catch (_) {} renderKbViews(); }
let kbShowDone = false;
const kbEsc = v => String(v == null ? '' : v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function kbEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }

function renderKbViews() {
    const mode = kbViewMode(), es = kbEs();
    const sw = document.getElementById('kb-view-switch');
    if (sw) {
        const L = es ? { status: 'Estado', cat: 'Por categoría', steps: 'Proyectos' } : { status: 'Status', cat: 'By category', steps: 'Projects' };
        sw.querySelectorAll('button').forEach(b => { b.textContent = L[b.dataset.v]; b.classList.toggle('active', b.dataset.v === mode); });
    }
    const cols = document.querySelector('#kanban-section .board-columns');
    const row = document.querySelector('#kanban-section .board-projects-row');
    const catEl = document.getElementById('kb-cat-view'), stepsEl = document.getElementById('kb-steps-view');
    if (cols) cols.style.display = mode === 'status' ? '' : 'none';
    if (row) { row.style.display = mode === 'status' ? '' : 'none'; row.classList.toggle('kb-hide', mode !== 'status'); } // #220 By category: no sort / project bar
    if (catEl) catEl.style.display = mode === 'cat' ? '' : 'none';
    if (stepsEl) stepsEl.style.display = mode === 'steps' ? '' : 'none';
    if (mode === 'cat') renderKbCatView();
    if (mode === 'steps') renderStepProjects();
}

// ---------- Por categoría ----------
// #141 Choose which columns to see. Every category title is listed on top;
// clicking titles opens / hides as many columns as wanted. "ex" holds the
// exceptions to "hidden" (all hidden or all shown). Kept on this device only.
function kbPickState() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('nabuKbPick')); } catch (_) {}
    return { hidden: !!(v && v.hidden), ex: v && Array.isArray(v.ex) ? v.ex : [] };
}
function kbSavePick(p) { try { localStorage.setItem('nabuKbPick', JSON.stringify(p)); } catch (_) {} renderKbCatView(); }
function kbPanelFolded() { try { return localStorage.getItem('nabuKbPanelFolded') === '1'; } catch (_) { return false; } } // #158 open by default (phone shows a slim color strip)
// #145 order of the category tiles/columns: A–Z (default) or the user's own (drag ⠿)
function kbSortMode() { try { return localStorage.getItem('nabuKbSort') === 'custom' ? 'custom' : 'alpha'; } catch (_) { return 'alpha'; } }
function kbOrder() { try { const v = JSON.parse(localStorage.getItem('nabuKbOrder')); return Array.isArray(v) ? v : []; } catch (_) { return []; } }
function kbSortGroups(list) {
    const byName = (a, b) => a.c.localeCompare(b.c, undefined, { sensitivity: 'base' });
    if (kbSortMode() !== 'custom') return list.sort(byName);
    const ord = kbOrder(), idx = k => { const i = ord.indexOf(k); return i < 0 ? Infinity : i; };
    return list.sort((a, b) => (idx(a.c.toLowerCase()) - idx(b.c.toLowerCase())) || byName(a, b));
}
let kbDragSuppressClick = false;
function kbSetupChipDrag(el) {
    el.querySelectorAll('.kbc-handle').forEach(h => h.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation();
        const chip = h.closest('.kbc-chip'), grid = chip.parentElement;
        chip.classList.add('dragging'); grid.classList.add('sorting');
        try { h.setPointerCapture(e.pointerId); } catch (_) {}
        const move = ev => {
            const t = document.elementFromPoint(ev.clientX, ev.clientY);
            const over = t && t.closest && t.closest('.kbc-chip');
            if (!over || over === chip || over.parentElement !== grid) return;
            const all = [...grid.children];
            grid.insertBefore(chip, all.indexOf(over) > all.indexOf(chip) ? over.nextSibling : over);
        };
        const up = () => {
            h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
            chip.classList.remove('dragging'); grid.classList.remove('sorting');
            kbDragSuppressClick = true; setTimeout(() => { kbDragSuppressClick = false; }, 0);
            const keys = [...grid.querySelectorAll('.kbc-chip')].map(c => c.dataset.k);
            const rest = kbOrder().filter(k => !keys.includes(k)); // categories not on screen keep their place at the end
            try { localStorage.setItem('nabuKbOrder', JSON.stringify([...keys, ...rest])); } catch (_) {}
            renderKbCatView();
        };
        h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    }));
}
function kbIsShown(p, k) { return p.hidden === p.ex.includes(k); }
function kbTogglePick(k) {
    const p = kbPickState();
    p.ex = p.ex.includes(k) ? p.ex.filter(x => x !== k) : [...p.ex, k];
    kbSavePick(p);
}

function renderKbCatView() {
    const el = document.getElementById('kb-cat-view'); if (!el) return;
    const es = kbEs();
    const statuses = kbShowDone ? ['doing', 'todo', 'done'] : ['doing', 'todo'];
    const groups = new Map();
    statuses.forEach(st => boardItemsByStatus(st).forEach(it => {
        const c = it.category || 'General', k = c.toLowerCase();
        if (!groups.has(k)) groups.set(k, { c, items: [] });
        groups.get(k).items.push({ it, st });
    }));
    // #220 categories made with "+ New category" show as empty columns until they get a task
    let newCats = kbNewCats();
    const keep = newCats.filter(c => !groups.has(c.toLowerCase()));
    if (keep.length !== newCats.length) { newCats = keep; kbSaveNewCats(keep); }
    keep.forEach(c => groups.set(c.toLowerCase(), { c, items: [], fresh: true }));
    const list = kbSortGroups([...groups.values()]);
    const sortMode = kbSortMode();
    const pick = kbPickState();
    const shown = list.filter(g => kbIsShown(pick, g.c.toLowerCase()));
    const allShown = shown.length === list.length;
    const oldCols = el.querySelector('.kbc-cols'), keepScroll = oldCols ? oldCols.scrollLeft : 0;
    const ae = document.activeElement, keepFocus = ae && el.contains(ae) && ae.classList.contains('kbc-chip') ? ae.dataset.k : null;
    const chips = list.map(g => {
        const k = g.c.toLowerCase(), on = shown.includes(g);
        return `<button type="button" class="kbc-chip${on ? ' on' : ''}" data-k="${kbEsc(k)}" aria-pressed="${on}" title="${kbEsc(g.c)}" style="--kc:${getCategoryColor(g.c)}"><span class="kbc-bar"></span>${sortMode === 'custom' ? `<span class="kbc-handle" title="${es ? 'Arrastra para mover' : 'Drag to move'}">⠿</span>` : ''}<span class="kbc-chip-name">${kbEsc(g.c)}</span><span class="kbc-count">${g.items.filter(x => x.st !== 'done').length}</span></button>`;
    }).join('');
    // #158 a project filter hiding everything: say so and offer "show all"
    const hiddenByProject = !list.length && activeBoardProject && backlogItems.some(i => (i.status || 'todo') !== 'done');
    const emptyMsg = hiddenByProject ? `${es ? 'No hay tareas pendientes en el proyecto' : 'No open tasks in project'} <b>${kbEsc(activeBoardProject)}</b>. <button type="button" class="kbc-showall" onclick="setActiveBoardProject('')">${es ? 'Ver todos los proyectos' : 'Show all projects'}</button>`
        : !list.length ? (es ? 'Aún no hay categorías. Crea una con «+ Nueva categoría».' : 'No categories yet. Make one with "+ New category".')
        : !shown.length ? (es ? 'Toca los títulos que quieras ver.' : 'Tap the titles you want to see.') : '';
    el.innerHTML = `${activeBoardProject ? `<div class="kbc-projchip">${es ? 'Proyecto' : 'Project'}: <b>${kbEsc(activeBoardProject)}</b> <button type="button" onclick="setActiveBoardProject('')" title="${es ? 'Ver todos' : 'Show all'}">✕</button></div>` : ''}
        ${list.length ? `<div class="kbc-panel${kbPanelFolded() ? ' folded' : ''}">
            <div class="kbc-panel-head">
                <button type="button" class="kbc-fold" aria-expanded="${!kbPanelFolded()}"><span class="kbc-panel-title">${es ? 'Categorías' : 'Categories'}</span><span class="kbc-panel-sub">${shown.length} ${es ? 'de' : 'of'} ${list.length}<span class="kbc-sub-word"> ${es ? 'visibles' : 'visible'}</span></span><span class="kbc-fold-arrow">▾</span></button>
                <div class="kbc-seg"><button type="button" data-all="1" class="${allShown ? 'active' : ''}">${es ? 'Todas' : 'All'}</button><button type="button" data-all="0" class="${!shown.length ? 'active' : ''}">${es ? 'Ninguna' : 'None'}</button></div>
            </div>
            <div class="kbc-sortrow"><span>${es ? 'Orden' : 'Order'}</span><div class="kbc-seg kbc-sort"><button type="button" data-sort="alpha" class="${sortMode === 'alpha' ? 'active' : ''}">A–Z</button><button type="button" data-sort="custom" class="${sortMode === 'custom' ? 'active' : ''}">${es ? 'Mi orden' : 'My order'}</button></div>${sortMode === 'custom' ? `<span class="kbc-sort-hint">${es ? 'Arrastra ⠿ para mover' : 'Drag ⠿ to move'}</span>` : ''}</div>
            <div class="kbc-chips${sortMode === 'custom' ? ' custom' : ''}">${chips}</div>
        </div>` : ''}
        <div class="kbc-cols">${emptyMsg ? `<div class="kbc-empty">${emptyMsg}</div>` : ''}</div>`;
    const colsEl = el.querySelector('.kbc-cols');
    shown.forEach(g => {
        const col = getCategoryColor(g.c);
        const colEl = document.createElement('div');
        colEl.className = 'kbc-col';
        colEl.style.setProperty('--kc', col);
        const open = g.items.filter(x => x.st !== 'done').length;
        colEl.innerHTML = `<div class="kbc-head"><span class="kbc-dot"></span><span class="kbc-name">${kbEsc(g.c)}</span><span class="kbc-count">${open}</span><button type="button" class="kbc-plus" data-c="${kbEsc(g.c)}" title="${es ? 'Agregar en esta categoría' : 'Add in this category'}">+</button>${g.fresh ? `<button type="button" class="kbc-rmcat" data-c="${kbEsc(g.c)}" title="${es ? 'Quitar esta columna vacía' : 'Remove this empty column'}">✕</button>` : ''}</div><div class="kbc-list">${g.fresh ? `<button type="button" class="kbc-fresh" data-c="${kbEsc(g.c)}">+ ${es ? 'Agregar la primera tarea' : 'Add the first task'}</button>` : ''}</div>`;
        const lst = colEl.querySelector('.kbc-list');
        g.items.forEach(({ it, st }) => {
            const card = buildBoardCardEl(it, st);
            if (st === 'doing') card.insertAdjacentHTML('afterbegin', `<span class="kbc-doing">${es ? 'En curso' : 'Doing'}</span>`);
            lst.appendChild(card);
        });
        colsEl.appendChild(colEl);
    });
    // #220 "+ New category" column at the end
    const nc = document.createElement('div'); nc.className = 'kbc-col kbc-newcol';
    nc.innerHTML = `<button type="button" class="kbc-newcat">+ ${es ? 'Nueva categoría' : 'New category'}</button>`;
    colsEl.appendChild(nc);
    nc.querySelector('.kbc-newcat').addEventListener('click', () => {
        nc.innerHTML = `<input type="text" class="kbc-newcat-in" placeholder="${es ? 'Nombre de la categoría' : 'Category name'}" maxlength="40"><div class="kbc-newcat-row"><button type="button" class="kbc-newcat-ok">${es ? 'Crear' : 'Create'}</button><button type="button" class="kbc-newcat-x">${es ? 'Cancelar' : 'Cancel'}</button></div>`;
        const inp = nc.querySelector('input'); inp.focus({ preventScroll: true });
        const ok = () => kbCreateCategory(inp.value);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } else if (e.key === 'Escape') renderKbCatView(); });
        nc.querySelector('.kbc-newcat-ok').addEventListener('click', ok);
        nc.querySelector('.kbc-newcat-x').addEventListener('click', () => renderKbCatView());
    });
    colsEl.scrollLeft = keepScroll;
    el.querySelectorAll('.kbc-rmcat').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); kbSaveNewCats(kbNewCats().filter(c => c.toLowerCase() !== b.dataset.c.toLowerCase())); renderKbCatView(); }));
    el.querySelectorAll('.kbc-fresh').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); kbAddInCategory(b.dataset.c); }));
    el.querySelectorAll('.kbc-chip').forEach(b => {
        b.addEventListener('click', e => { if (kbDragSuppressClick || e.target.closest('.kbc-handle')) return; kbTogglePick(b.dataset.k); });
        if (b.dataset.k === keepFocus) b.focus({ preventScroll: true });
    });
    // #144 Todas / Ninguna, and fold the panel to one line
    el.querySelectorAll('.kbc-sort button').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.sort === 'custom' && !kbOrder().length) { // start "my order" from the current A–Z list
            try { localStorage.setItem('nabuKbOrder', JSON.stringify([...el.querySelectorAll('.kbc-chip')].map(c => c.dataset.k))); } catch (_) {}
        }
        try { localStorage.setItem('nabuKbSort', b.dataset.sort); } catch (_) {}
        renderKbCatView();
    }));
    if (sortMode === 'custom') kbSetupChipDrag(el);
    el.querySelectorAll('.kbc-seg:not(.kbc-sort) button').forEach(b => b.addEventListener('click', () => kbSavePick({ hidden: b.dataset.all !== '1', ex: [] })));
    const fold = el.querySelector('.kbc-fold');
    if (fold) fold.addEventListener('click', () => { try { localStorage.setItem('nabuKbPanelFolded', kbPanelFolded() ? '0' : '1'); } catch (_) {} renderKbCatView(); });
    el.querySelectorAll('.kbc-plus, .kbc-add-cat').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); kbAddInCategory(b.dataset.c); }));
}
function kbNewCats() { try { return JSON.parse(localStorage.getItem('nabuKbNewCats') || '[]'); } catch (_) { return []; } }
function kbSaveNewCats(a) { try { localStorage.setItem('nabuKbNewCats', JSON.stringify(a)); } catch (_) {} }
function kbCreateCategory(raw) {
    const name = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!name) { renderKbCatView(); return; }
    const key = name.toLowerCase();
    if (!manualCategories.includes(key) && !getAllKnownCategories().includes(key)) { manualCategories.push(key); saveManualCategories(); refreshAllCategoryDropdowns(); }
    const exists = backlogItems.some(i => (i.category || '').toLowerCase() === key && (i.status || 'todo') !== 'done');
    if (!exists && !kbNewCats().some(c => c.toLowerCase() === key)) kbSaveNewCats([...kbNewCats(), name]);
    const p = kbPickState(); if (!kbIsShown(p, key)) kbTogglePick(key); // make sure it's visible
    renderKbCatView();
    setTimeout(() => { // scroll the new column into view (only sideways)
        const col = [...document.querySelectorAll('#kb-cat-view .kbc-col')].find(c => (c.querySelector('.kbc-name')?.textContent || '').toLowerCase() === key);
        const cols = document.querySelector('#kb-cat-view .kbc-cols'); if (col && cols) cols.scrollLeft = col.offsetLeft - cols.offsetLeft - 8;
    }, 30);
}
function kbAddInCategory(cat) {
    openQuickAddModal('', 9, null);
    const ci = document.getElementById('modal-category-name'); if (ci && cat) ci.value = cat;
    const ps = document.getElementById('modal-project-select'); if (ps && activeBoardProject) ps.value = activeBoardProject;
    setTimeout(() => { const n = document.getElementById(cat ? 'modal-activity-name' : 'modal-category-name'); if (n) n.focus(); }, 50);
}

// ---------- Proyectos (steps) ----------
const STEP_W = { S: 1, M: 2, L: 3 };
function saveStepProjects() {
    try { localStorage.setItem('stepProjects', JSON.stringify(stepProjects)); } catch (_) {}
    if (typeof queueCloudSync === 'function') queueCloudSync();
}
function spFind(id) { return stepProjects.find(p => p.id === id); }
function spTouch(p) { p.updatedAt = Date.now(); }
function spProgress(p) {
    const steps = p.steps || [];
    const total = steps.reduce((s, x) => s + (STEP_W[x.size] || 1), 0);
    const done = steps.reduce((s, x) => s + (x.done ? (STEP_W[x.size] || 1) : 0), 0);
    const cur = steps.findIndex(x => !x.done);
    return { total, done, pct: total ? Math.round(done / total * 100) : 0, cur, doneSteps: steps.filter(x => x.done).length };
}
function spAgo(ts) {
    const es = kbEs();
    if (!ts) return '';
    const d = Math.floor((Date.now() - ts) / 86400000);
    if (d <= 0) return es ? 'hoy' : 'today';
    if (d === 1) return es ? 'ayer' : 'yesterday';
    if (d < 30) return es ? `hace ${d} días` : `${d} days ago`;
    const m = Math.round(d / 30);
    return es ? `hace ${m} ${m === 1 ? 'mes' : 'meses'}` : `${m} month${m === 1 ? '' : 's'} ago`;
}
let spOpen = new Set();
function renderStepProjects() {
    const el = document.getElementById('kb-steps-view'); if (!el) return;
    const es = kbEs();
    const active = stepProjects.filter(p => !p.archived);
    // keep anything half-typed when the app refreshes in the background
    const keep = { name: el.querySelector('.sp-new-name')?.value || '', cat: el.querySelector('.sp-new-cat')?.value || '', steps: {}, notes: {}, focus: null };
    el.querySelectorAll('.sp-card').forEach(c => { const i = c.querySelector('.sp-add-step input'); if (i && i.value) keep.steps[c.dataset.id] = i.value; const n = c.querySelector('.sp-note'); if (n) keep.notes[n.dataset.sid] = n.value; });
    const ae = document.activeElement;
    if (ae && el.contains(ae)) keep.focus = ae.classList.contains('sp-new-name') ? '.sp-new-name' : ae.classList.contains('sp-new-cat') ? '.sp-new-cat' : ae.closest('.sp-card') ? `.sp-card[data-id="${ae.closest('.sp-card').dataset.id}"] ${ae.classList.contains('sp-note') ? '.sp-note' : '.sp-add-step input'}` : null;
    el.innerHTML = `<form class="sp-new" autocomplete="off">
            <input type="text" class="sp-new-name" placeholder="${es ? 'Nuevo proyecto (ej. Aprender a cocinar lasaña)' : 'New project (e.g. Learn to cook lasagna)'}" maxlength="80">
            <input type="text" class="sp-new-cat category-combo-input" placeholder="${es ? 'Categoría (opcional)' : 'Category (optional)'}">
            <button type="submit">+ ${es ? 'Crear' : 'Create'}</button>
        </form>
        <div class="sp-grid">${active.length ? '' : `<div class="sp-empty">${es ? 'Crea tu primer proyecto: divídelo en pasos y mira cómo se llena la barra a medida que avanzas.' : 'Create your first project: split it into steps and watch the bar fill as you go.'}</div>`}</div>`;
    const grid = el.querySelector('.sp-grid');
    active.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).forEach(p => grid.appendChild(buildStepProjectCard(p)));
    el.querySelector('.sp-new-name').value = keep.name; el.querySelector('.sp-new-cat').value = keep.cat;
    Object.entries(keep.steps).forEach(([id, v]) => { const i = el.querySelector(`.sp-card[data-id="${id}"] .sp-add-step input`); if (i) i.value = v; });
    Object.entries(keep.notes).forEach(([sid, v]) => { const n = el.querySelector(`.sp-note[data-sid="${sid}"]`); if (n && n.value !== v) n.value = v; });
    if (keep.focus) { const f = el.querySelector(keep.focus); if (f) { f.focus({ preventScroll: true }); try { f.setSelectionRange(f.value.length, f.value.length); } catch (_) {} } }
    el.querySelector('.sp-new').addEventListener('submit', ev => {
        ev.preventDefault();
        const name = el.querySelector('.sp-new-name').value.trim(); if (!name) return;
        const cat = el.querySelector('.sp-new-cat').value.trim();
        const p = { id: 'sp_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, cat, steps: [], createdAt: Date.now(), updatedAt: Date.now() };
        el.querySelector('.sp-new-name').value = ''; el.querySelector('.sp-new-cat').value = '';
        stepProjects.push(p); spOpen.add(p.id); saveStepProjects(); renderStepProjects();
        setTimeout(() => { const i = document.querySelector(`.sp-card[data-id="${p.id}"] .sp-add-step input`); if (i) i.focus(); }, 30);
    });
}
function buildStepProjectCard(p) {
    const es = kbEs();
    const pr = spProgress(p), steps = p.steps || [];
    const col = p.cat ? getCategoryColor(p.cat) : 'var(--accent)';
    const card = document.createElement('div');
    card.className = 'sp-card' + (spOpen.has(p.id) ? ' open' : '') + (pr.pct === 100 && steps.length ? ' sp-complete' : '');
    card.dataset.id = p.id;
    card.style.setProperty('--sc', col);
    const paused = steps.length && pr.pct < 100 && p.updatedAt && (Date.now() - p.updatedAt) > 14 * 86400000;
    const curStep = pr.cur >= 0 ? steps[pr.cur] : null;
    // the fill bar: one segment per step, sized S/M/L
    const segs = steps.map((x, i) => `<div class="sp-seg${x.done ? ' done' : ''}${i === pr.cur ? ' cur' : ''}" style="flex:${STEP_W[x.size] || 1}" title="${kbEsc(x.t)}"></div>`).join('');
    const status = !steps.length ? (es ? 'Agrega los pasos' : 'Add the steps')
        : pr.pct === 100 ? (es ? '¡Completado! 🎉' : 'Completed! 🎉')
        : (es ? `Paso ${pr.cur + 1} de ${steps.length}` : `Step ${pr.cur + 1} of ${steps.length}`);
    card.innerHTML = `
        <div class="sp-head">
            <span class="sp-dot"></span>
            <div class="sp-title"><div class="sp-name">${kbEsc(p.name)}</div><div class="sp-sub">${status}${p.cat ? ` · ${kbEsc(p.cat)}` : ''}${p.updatedAt ? ` · ${es ? 'última vez' : 'last'} ${spAgo(p.updatedAt)}` : ''}</div></div>
            <span class="sp-pct">${pr.pct}%</span>
        </div>
        ${paused ? `<div class="sp-paused">⏸ ${es ? `En pausa ${spAgo(p.updatedAt)}` : `Paused ${spAgo(p.updatedAt)}`}${curStep ? ` · ${es ? 'sigue' : 'next'}: <b>${kbEsc(curStep.t)}</b>` : ''}</div>` : ''}
        <div class="sp-bar">${segs || '<div class="sp-seg sp-seg-empty" style="flex:1"></div>'}</div>
        ${steps.length ? `<div class="sp-path">${steps.map((x, i) => `<span class="sp-pt${x.done ? ' done' : ''}${i === pr.cur ? ' cur' : ''}" title="${kbEsc(x.t)}">${x.done ? '✓' : i === pr.cur ? '●' : '○'}</span>`).join('<span class="sp-line"></span>')}</div>` : ''}
        ${curStep ? `<div class="sp-left"><div class="sp-left-label">${es ? 'Ahora' : 'Now'}: <b>${kbEsc(curStep.t)}</b></div><textarea class="sp-note" data-sid="${curStep.id}" rows="2" placeholder="${es ? 'Dónde quedé: qué hice y qué falta…' : 'Where I left off: what I did and what is missing…'}">${kbEsc(curStep.note || '')}</textarea></div>` : ''}
        <button type="button" class="sp-toggle">${spOpen.has(p.id) ? (es ? 'Ocultar pasos ▴' : 'Hide steps ▴') : (es ? `Ver pasos (${steps.length}) ▾` : `See steps (${steps.length}) ▾`)}</button>
        <div class="sp-steps">
            ${steps.map((x, i) => `<div class="sp-step${x.done ? ' done' : ''}${i === pr.cur ? ' cur' : ''}" data-sid="${x.id}">
                <input type="checkbox" class="sp-check" ${x.done ? 'checked' : ''} title="${es ? 'Hecho' : 'Done'}">
                <div class="sp-step-main"><div class="sp-step-t">${i + 1}. ${kbEsc(x.t)}</div>${x.note && i !== pr.cur ? `<div class="sp-step-note">${kbEsc(x.note)}</div>` : ''}${x.done && x.doneAt ? `<div class="sp-step-date">✓ ${new Date(x.doneAt).toLocaleDateString(es ? 'es' : undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</div>` : ''}</div>
                <button type="button" class="sp-size" title="${es ? 'Tamaño: S pequeño, M mediano, L grande' : 'Size: S small, M medium, L large'}">${x.size || 'S'}</button>
                <button type="button" class="sp-plan" title="${es ? 'Planear este paso en el calendario' : 'Plan this step on the calendar'}">📅</button>
                <button type="button" class="sp-del" title="${es ? 'Eliminar paso' : 'Delete step'}">✕</button>
            </div>`).join('')}
            <form class="sp-add-step" autocomplete="off"><input type="text" maxlength="80" placeholder="${es ? '+ Agregar paso (Enter)' : '+ Add step (Enter)'}"><select title="${es ? 'Tamaño' : 'Size'}"><option value="S">S</option><option value="M" selected>M</option><option value="L">L</option></select></form>
            <div class="sp-actions"><button type="button" class="sp-rename">✎ ${es ? 'Renombrar' : 'Rename'}</button><button type="button" class="sp-remove">🗑 ${es ? 'Eliminar proyecto' : 'Delete project'}</button></div>
        </div>`;
    const stepOf = el => (p.steps || []).find(x => x.id === el.closest('.sp-step').dataset.sid);
    card.querySelector('.sp-toggle').addEventListener('click', () => { spOpen.has(p.id) ? spOpen.delete(p.id) : spOpen.add(p.id); renderStepProjects(); });
    card.querySelectorAll('.sp-check').forEach(cb => cb.addEventListener('change', () => {
        const st = stepOf(cb); st.done = cb.checked; st.doneAt = cb.checked ? Date.now() : null; spTouch(p); saveStepProjects(); renderStepProjects();
        if (cb.checked && spProgress(p).pct === 100) { showSaveToast(kbEs() ? '🎉 ¡Proyecto completado!' : '🎉 Project completed!', false); setTimeout(() => showSaveToast('', false), 2500); }
    }));
    card.querySelectorAll('.sp-size').forEach(b => b.addEventListener('click', () => { const st = stepOf(b); st.size = { S: 'M', M: 'L', L: 'S' }[st.size || 'S']; spTouch(p); saveStepProjects(); renderStepProjects(); }));
    card.querySelectorAll('.sp-del').forEach(b => b.addEventListener('click', () => {
        const st = stepOf(b); if (!confirm((kbEs() ? '¿Eliminar el paso "' : 'Delete step "') + st.t + '"?')) return;
        p.steps = p.steps.filter(x => x !== st); spTouch(p); saveStepProjects(); renderStepProjects();
    }));
    card.querySelectorAll('.sp-plan').forEach(b => b.addEventListener('click', () => {
        const st = stepOf(b);
        openQuickAddModal(formatDateKey(new Date()), Math.min(22, new Date().getHours() + 1), null);
        setModalType('projected');
        const ci = document.getElementById('modal-category-name'); if (ci) ci.value = p.cat || p.name;
        const n = document.getElementById('modal-activity-name'); if (n) n.value = `${p.name} · ${st.t}`;
    }));
    const note = card.querySelector('.sp-note');
    if (note) note.addEventListener('change', () => { const st = (p.steps || []).find(x => x.id === note.dataset.sid); if (!st) return; st.note = note.value.trim(); spTouch(p); saveStepProjects(); });
    card.querySelector('.sp-add-step').addEventListener('submit', ev => {
        ev.preventDefault();
        const inp = ev.target.querySelector('input'), t = inp.value.trim(); if (!t) return;
        inp.value = '';
        p.steps = p.steps || [];
        p.steps.push({ id: 'st_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t, size: ev.target.querySelector('select').value, done: false, note: '' });
        spTouch(p); spOpen.add(p.id); saveStepProjects(); renderStepProjects();
        setTimeout(() => { const i = document.querySelector(`.sp-card[data-id="${p.id}"] .sp-add-step input`); if (i) i.focus(); }, 30);
    });
    card.querySelector('.sp-rename').addEventListener('click', () => { const v = prompt(kbEs() ? 'Nuevo nombre:' : 'New name:', p.name); if (v && v.trim()) { p.name = v.trim(); spTouch(p); saveStepProjects(); renderStepProjects(); } });
    card.querySelector('.sp-remove').addEventListener('click', () => { if (!confirm((kbEs() ? '¿Eliminar el proyecto "' : 'Delete project "') + p.name + '"?')) return; stepProjects = stepProjects.filter(x => x !== p); saveStepProjects(); renderStepProjects(); });
    return card;
}


// #149 Notebooks list: drag the little bar under it to make it as tall as you want
(function setupNotebooksResize() {
    const KEY = 'nabuNotebooksH';
    const list = () => document.getElementById('notes-notebooks-list');
    const apply = h => { const l = list(); if (!l) return; if (h) l.style.setProperty('max-height', h + 'px', 'important'); else l.style.removeProperty('max-height'); };
    const init = () => {
        let saved = 0; try { saved = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (_) {}
        if (saved) apply(saved);
        const bar = document.getElementById('notes-nb-resize'); if (!bar || bar.dataset.ready) return;
        bar.dataset.ready = '1';
        bar.addEventListener('pointerdown', e => {
            const l = list(); if (!l) return;
            e.preventDefault();
            const y0 = e.clientY, h0 = l.getBoundingClientRect().height;
            try { bar.setPointerCapture(e.pointerId); } catch (_) {}
            bar.classList.add('dragging');
            const move = ev => { const max = l.scrollHeight + 2; apply(Math.round(Math.max(60, Math.min(max, h0 + ev.clientY - y0)))); };
            const up = () => {
                bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up);
                bar.classList.remove('dragging');
                try { localStorage.setItem(KEY, String(Math.round(l.getBoundingClientRect().height))); } catch (_) {}
            };
            bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
        });
        bar.addEventListener('dblclick', () => { const l = list(); if (!l) return; const h = l.scrollHeight + 2; apply(h); try { localStorage.setItem(KEY, String(h)); } catch (_) {} });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

// #149 Look B: each page is one section, so clicking its title no longer folds it
document.addEventListener('click', e => {
    if (!document.documentElement.classList.contains('beta-rail')) return;
    const sum = e.target.closest && e.target.closest('details.details-section > summary');
    if (!sum) return;
    if (e.target.closest('button, input, select, textarea, a, label, [contenteditable="true"]')) return;
    e.preventDefault();
}, true);


// =====================================================================
// #151 Goals, look B: each card answers "how am I doing?", "what do I do
// today?" and "how do I start?" - pace vs where you should be by now,
// what's left for today, a streak, and a one-tap Start.
// =====================================================================
function goalPeriod() { try { return localStorage.getItem('nabuGoalPeriod') === 'month' ? 'month' : 'week'; } catch (_) { return 'week'; } }
function setGoalPeriod(v) { try { localStorage.setItem('nabuGoalPeriod', v); } catch (_) {} renderGoals(); }
function glFmt(h) { const m = Math.round(Math.max(0, h) * 60); const hh = Math.floor(m / 60), mm = m % 60; return hh && mm ? `${hh}h ${String(mm).padStart(2, '0')}m` : hh ? `${hh}h` : `${mm}m`; }
function glEsc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function glStats(cat, target, per) {
    const rng = per === 'week' ? getWeekRangeOffset : getMonthRangeOffset;
    const { start, end } = rng(0);
    const now = new Date();
    const cur = getCategoryHoursInDateRange(cat, start, end);
    const frac = Math.min(1, Math.max(0, (now - start) / (end - start)));
    const expected = target * frac;
    const dayMs = 86400000;
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysLeft = Math.max(1, Math.round((end - todayStart) / dayMs)); // including today
    const doneBeforeToday = getCategoryHoursInDateRange(cat, start, new Date(todayStart - 1));
    const todayNeed = Math.max(0, (target - doneBeforeToday) / daysLeft);
    const doneToday = cur - doneBeforeToday;
    const hist = [];
    for (let i = 5; i >= 0; i--) { const r = rng(i); const h = getCategoryHoursInDateRange(cat, r.start, r.end); hist.push({ i, met: h >= target, h }); }
    let streak = hist[5].met ? 1 : 0;
    for (let k = 4; k >= 0 && hist[k].met; k--) streak++;
    if (!hist[5].met) { streak = 0; for (let k = 4; k >= 0 && hist[k].met; k--) streak++; }
    return { cur, expected, frac, daysLeft, todayNeed, doneToday, hist, streak, pct: target > 0 ? Math.round(cur / target * 100) : 0 };
}
function glRing(pct, frac, col) {
    const r = 34, C = 2 * Math.PI * r, off = C * (1 - Math.min(pct, 100) / 100);
    const a = frac * 2 * Math.PI - Math.PI / 2, mx = 44 + r * Math.cos(a), my = 44 + r * Math.sin(a);
    return `<svg class="gl-ring" viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="${r}" fill="none" stroke="var(--mac-fill, rgba(120,120,128,.16))" stroke-width="8"/>
        <circle cx="44" cy="44" r="${r}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 44 44)"/>
        ${pct < 100 ? `<circle class="gl-pace" cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5"/>` : ''}
        <text x="44" y="50" text-anchor="middle" class="gl-ring-t">${pct}%</text></svg>`;
}
function renderGoalsB(grid) {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const per = goalPeriod();
    const all = Object.keys(categoryGoals).filter(c => categoryGoals[c].weekly || categoryGoals[c].monthly);
    const withT = all.filter(c => per === 'week' ? categoryGoals[c].weekly : categoryGoals[c].monthly);
    const without = all.filter(c => !withT.includes(c));
    const now = new Date();
    const loc = es ? 'es' : undefined;
    const st0 = withT.length ? glStats(withT[0], 1, per) : glStats('', 1, per);
    const dayName = now.toLocaleDateString(loc, { weekday: 'long' });
    const left = st0.daysLeft;
    const sub = `${dayName.charAt(0).toUpperCase() + dayName.slice(1)} · ${es ? (left === 1 ? 'último día' : `quedan ${left} días`) : (left === 1 ? 'last day' : `${left} days left`)} ${es ? (per === 'week' ? 'de la semana' : 'del mes') : (per === 'week' ? 'this week' : 'this month')}`;
    const formOpen = document.getElementById('goals-section')?.classList.contains('gl-form-open');
    let html = `<div class="gl-bar">
        <div class="kbc-seg gl-seg"><button type="button" class="${per === 'week' ? 'active' : ''}" onclick="setGoalPeriod('week')">${es ? 'Semana' : 'Week'}</button><button type="button" class="${per === 'month' ? 'active' : ''}" onclick="setGoalPeriod('month')">${es ? 'Mes' : 'Month'}</button></div>
        <span class="gl-sub">${sub}</span>
        <button type="button" class="gl-new" onclick="toggleGoalForm()">${formOpen ? (es ? 'Cerrar' : 'Close') : (es ? '+ Nueva meta' : '+ New goal')}</button>
    </div>`;
    if (!all.length) {
        html += `<div class="gl-empty"><b>${es ? 'Ponte tu primera meta' : 'Set your first goal'}</b><span>${es ? 'Ej.: “Matemáticas, 10 horas por semana”. Nabu te dirá cada día si vas al día y cuánto te falta.' : 'E.g. “Math, 10 hours a week”. Nabu will tell you every day if you are on track and what is left.'}</span><button type="button" class="gl-new" onclick="toggleGoalForm(true)">${es ? '+ Nueva meta' : '+ New goal'}</button></div>`;
        grid.innerHTML = html; return;
    }
    html += '<div class="gl-grid">';
    withT.forEach(cat => {
        const target = per === 'week' ? categoryGoals[cat].weekly : categoryGoals[cat].monthly;
        const col = getCategoryColor(cat), st = glStats(cat, target, per);
        const diff = st.cur - st.expected;
        let chip, cls;
        if (st.cur >= target) { chip = es ? '¡Meta cumplida! 🎉' : 'Goal met! 🎉'; cls = 'ok'; }
        else if (Math.abs(diff) < 0.25) { chip = es ? 'Vas al día' : 'On track'; cls = 'ok'; }
        else if (diff > 0) { chip = es ? `Vas ${glFmt(diff)} adelantado` : `${glFmt(diff)} ahead`; cls = 'ok'; }
        else { chip = es ? `Vas ${glFmt(-diff)} atrasado` : `${glFmt(-diff)} behind`; cls = 'late'; }
        const todayTxt = st.cur >= target ? (es ? (per === 'week' ? 'Listo esta semana' : 'Listo este mes') : 'All done')
            : st.doneToday >= st.todayNeed - 0.01 ? (es ? `✓ Hecho (${glFmt(st.doneToday)})` : `✓ Done (${glFmt(st.doneToday)})`)
            : (st.doneToday > 0.01 ? `${glFmt(st.todayNeed - st.doneToday)} ${es ? 'más' : 'more'}` : glFmt(st.todayNeed));
        const fmtD = i => { const r = (per === 'week' ? getWeekRangeOffset : getMonthRangeOffset)(i).start; return per === 'week' ? r.toLocaleDateString(loc, { day: 'numeric', month: 'short' }) : r.toLocaleDateString(loc, { month: 'long' }); };
        const squares = st.hist.map(x => `<button type="button" class="gl-d${x.met ? ' met' : ''}${x.i === 0 ? ' now' : ''}" title="${glEsc(fmtD(x.i))}: ${glFmt(x.h)} ${es ? 'de' : 'of'} ${glFmt(target)}" onclick="openGoalBarEntries('${glEsc(cat)}', '${per}', ${x.i})">${x.met ? '✓' : ''}</button>`).join('');
        html += `<div class="gl-card" style="--c:${col}">
            <div class="gl-top"><span class="gl-dot"></span><b class="gl-name">${glEsc(cat)}</b><button type="button" class="gl-more" onclick="openGoalMenu(event, '${glEsc(cat)}')" title="${es ? 'Más opciones' : 'More'}">⋯</button></div>
            <div class="gl-mid">${glRing(st.pct, st.frac, col)}<div class="gl-nums"><div class="gl-big">${glFmt(st.cur)} <span>${es ? 'de' : 'of'} ${glFmt(target)}</span></div><span class="gl-chip ${cls}">${chip}</span></div></div>
            <div class="gl-today"><span>${es ? 'Para ir al día, hoy' : 'To stay on track, today'}</span><b>${todayTxt}</b></div>
            <div class="gl-bot"><div><div class="gl-lbl">${es ? (per === 'week' ? 'Últimas 6 semanas' : 'Últimos 6 meses') : (per === 'week' ? 'Last 6 weeks' : 'Last 6 months')}</div><div class="gl-stk">${squares}</div></div>
                ${st.streak >= 2 ? `<span class="gl-fire" title="${es ? 'Seguidas' : 'In a row'}">🔥 ${st.streak}</span>` : ''}
                <button type="button" class="gl-go" onclick="startGoalTimer('${glEsc(cat)}')">▶ ${es ? 'Empezar' : 'Start'}</button></div>
        </div>`;
    });
    without.forEach(cat => {
        html += `<div class="gl-card gl-card-off" style="--c:${getCategoryColor(cat)}"><div class="gl-top"><span class="gl-dot"></span><b class="gl-name">${glEsc(cat)}</b><button type="button" class="gl-more" onclick="openGoalMenu(event, '${glEsc(cat)}')">⋯</button></div>
            <div class="gl-off-txt">${es ? (per === 'week' ? 'Sin meta semanal' : 'Sin meta mensual') : (per === 'week' ? 'No weekly goal' : 'No monthly goal')}</div>
            <button type="button" class="gl-add-per" onclick="editGoal('${glEsc(cat)}')">+ ${es ? (per === 'week' ? 'Agregar meta semanal' : 'Agregar meta mensual') : 'Add one'}</button></div>`;
    });
    html += '</div>';
    if (withT.length) html += `<div class="gl-leg"><i></i> ${es ? '= dónde deberías ir hoy para cumplir a tiempo' : '= where you should be by now to make it in time'}</div>`;
    grid.innerHTML = html;
}
function toggleGoalForm(force) {
    const sec = document.getElementById('goals-section'); if (!sec) return;
    const open = force === undefined ? !sec.classList.contains('gl-form-open') : !!force;
    sec.classList.toggle('gl-form-open', open);
    renderGoals();
    if (open) setTimeout(() => document.getElementById('goal-category')?.focus(), 30);
}
function editGoal(cat) {
    const g = categoryGoals[cat] || {};
    toggleGoalForm(true);
    const c = document.getElementById('goal-category'), w = document.getElementById('goal-weekly-hours'), m = document.getElementById('goal-monthly-hours');
    if (c) c.value = cat; if (w) w.value = g.weekly || ''; if (m) m.value = g.monthly || '';
    setTimeout(() => (goalPeriod() === 'week' ? w : m)?.focus(), 40);
}
function startGoalTimer(cat) {
    const now = new Date();
    const ok = beginLiveTimer(formatDateKey(now), now.getHours(), now.getMinutes(), cat, '');
    if (ok) showSaveToast((currentLang === 'es' ? '▶ Cronómetro iniciado: ' : '▶ Timer started: ') + cat, false);
}
function openGoalMenu(ev, cat) {
    ev.stopPropagation();
    document.getElementById('gl-menu')?.remove();
    const es = currentLang === 'es', per = goalPeriod();
    const m = document.createElement('div'); m.id = 'gl-menu'; m.className = 'gl-menu';
    m.innerHTML = `<button type="button" data-a="edit">✎ ${es ? 'Editar meta' : 'Edit goal'}</button><button type="button" data-a="see">☰ ${es ? (per === 'week' ? 'Ver registros de esta semana' : 'Ver registros de este mes') : 'See this period’s entries'}</button><button type="button" data-a="del" class="danger">🗑 ${es ? 'Eliminar meta' : 'Delete goal'}</button>`;
    document.body.appendChild(m);
    const r = ev.currentTarget.getBoundingClientRect();
    m.style.top = (r.bottom + 4) + 'px'; m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.right - m.offsetWidth)) + 'px';
    m.addEventListener('click', e => {
        const a = e.target.closest('button')?.dataset.a; if (!a) return;
        m.remove();
        if (a === 'edit') editGoal(cat);
        if (a === 'see') openGoalBarEntries(cat, per, 0);
        if (a === 'del' && confirm((es ? '¿Eliminar la meta de "' : 'Delete the goal for "') + cat + '"?')) deleteCategoryGoal(cat);
    });
    setTimeout(() => document.addEventListener('click', function close(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', close); } }), 0);
}


// #157 Look B phone: the floating 🔒 💾 ↺ ↻ buttons fold away to the
// right edge, leaving only a small ‹ tab. Swipe left (or tap ‹) to show
// them, swipe right (or tap ›) to hide. Remembered on this device.
(function setupFoldingFab() {
    const wrap = document.getElementById('mobile-global-undo');
    if (!wrap || document.getElementById('mgu-handle')) return;
    const h = document.createElement('button');
    h.type = 'button'; h.id = 'mgu-handle'; h.className = 'mgu-handle'; h.setAttribute('aria-label', 'Show or hide options');
    wrap.insertBefore(h, wrap.firstChild);
    const isOpen = () => { try { return localStorage.getItem('nabuFabOpen') === '1'; } catch (_) { return false; } };
    const apply = open => {
        wrap.classList.toggle('mgu-collapsed', !open);
        h.textContent = open ? '›' : '‹';
        if (typeof currentMobileSection !== 'undefined' && currentMobileSection === 'timer' && typeof layoutTimerPageForMobile === 'function') layoutTimerPageForMobile();
    };
    const set = open => { try { localStorage.setItem('nabuFabOpen', open ? '1' : '0'); } catch (_) {} apply(open); };
    h.addEventListener('click', e => { e.stopPropagation(); set(wrap.classList.contains('mgu-collapsed')); });
    let x0 = null, y0 = 0;
    wrap.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    wrap.addEventListener('touchend', e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
        if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) set(dx < 0);
    }, { passive: true });
    apply(isOpen());
})();


// #160 Look B: the ☰ menu organized like phone apps - Account, Settings,
// Your data, Help - each with a small title; note actions stay at the end.
// Only the order on screen changes (CSS order), the classic look is untouched.
var MENU_GROUPS = [
    ['account', 'Account', 'Cuenta', ['auth-open-btn', 'upgrade-pro-btn']],
    ['settings', 'Settings', 'Ajustes', ['theme-toggle', 'lang-toggle-btn', 'reminders-btn', 'shortcuts-btn', 'beta-looks-btn']],
    ['data', 'Your data', 'Tus datos', ['manual-save-btn', '@exportData()', "@document.getElementById('import-file').click()", 'dropbox-header-link-btn', 'dropbox-header-status-btn', 'dropbox-unlink-btn']],
    ['help', 'Help', 'Ayuda', ['walkthrough-help-btn', 'update-app-btn', '@home']],
    ['about', 'About', 'Acerca de', ['@a:privacy.html', '@a:pricing.html', '@a:terms.html']]
];
function groupMenuLabels() {
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    MENU_GROUPS.concat([['notes', 'Notes', 'Notas']]).forEach(([k, en, esl]) => { const h = document.getElementById('mg-head-' + k); if (h) h.textContent = es ? esl : en; });
}
(function setupMenuGroups() {
    const box = document.getElementById('header-actions');
    if (!box || box.dataset.grouped) return;
    box.dataset.grouped = '1';
    const kids = [...box.children];
    const find = key => key === '@home' ? box.querySelector('a[href="index.html"]')
        : key.startsWith('@a:') ? box.querySelector(`a[href="${key.slice(3)}"]`)
        : key[0] === '@' ? kids.find(el => el.getAttribute('onclick') === key.slice(1)) : document.getElementById(key);
    MENU_GROUPS.forEach(([k], gi) => {
        const base = (gi + 1) * 10;
        const h = document.createElement('div');
        h.className = 'mg-head'; h.id = 'mg-head-' + k; h.dataset.mg = String(base);
        box.appendChild(h);
        MENU_GROUPS[gi][3].forEach((key, i) => { const el = find(key); if (el) el.dataset.mg = String(base + 1 + i); });
    });
    // the divider right before the note actions keeps them apart at the end
    const divs = kids.filter(el => el.classList.contains('header-actions-divider'));
    divs.forEach(d => { d.dataset.mg = 'hide'; });
    const nh = document.createElement('div'); // note actions come last, under their own title
    nh.className = 'mg-head'; nh.id = 'mg-head-notes'; nh.dataset.mg = '99'; box.appendChild(nh);
    groupMenuLabels();
})();


// #162 Look B: ONE set of buttons - the chronometer's. While a linked
// activity is running/paused they do its job: Stop = pause, Start =
// resume, Reset = Finish (saves it). The activity bar only shows what is
// running (its own Pause/Finish are hidden).
function updateChronoLabels() {
    const sb = document.getElementById('start-btn'), pb = document.getElementById('stop-btn'), rb = document.getElementById('reset-btn');
    if (!sb || !pb || !rb) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const beta = document.documentElement.classList.contains('beta-rail');
    const block = beta && stopwatchLinkedToToday && activeLiveTimerRef && timeData[activeLiveTimerRef.dateKey] ? timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index] : null;
    const live = block && block.liveTimer;
    const paused = live && !block.liveTimer.runningSince;
    const set = (b, key, txt) => { if (txt) { b.textContent = txt; b.dataset.chronoAlt = '1'; } else if (b.dataset.chronoAlt) { b.textContent = t(key); delete b.dataset.chronoAlt; } };
    set(sb, 'timer.startBtn', paused ? (es ? 'Seguir' : 'Resume') : '');
    set(pb, 'timer.stopBtn', live ? (es ? 'Pausar' : 'Pause') : '');
    set(rb, 'timer.resetBtn', live ? (es ? 'Terminar' : 'Finish') : '');
    rb.classList.toggle('chrono-finish', !!live);
}


// =====================================================================
// #164 HABITS (look B). A habit is a promise ("Eye drops, 3 times a day")
// you tick off in one tap - it measures repetition, not hours. Shows
// streak, % of the last 30 days, and "habit strength" (0-100 %, rises a
// little each day you keep it, drops a little - never to zero - when you
// miss). XP + levels + badges and confetti make each tick feel rewarding.
// Data: habits[] (synced, merged by id) and habitLog {day: {id: count}}.
// =====================================================================
const HB_MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];
const HB_ALPHA = 0.06; // how fast strength moves per day
function hbEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
function hbEsc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function hbKey(d) { return formatDateKey(d); }
function hbDateOf(k) { const p = k.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
function saveHabits() {
    try { localStorage.setItem('habits', JSON.stringify(habits)); localStorage.setItem('habitLog', JSON.stringify(habitLog)); } catch (_) {}
    if (typeof queueCloudSync === 'function') queueCloudSync();
}
function hbPer(h) { return Math.max(1, Math.min(12, +h.perDay || 1)); }
function hbDue(h, d) { return (h.weekly || !h.days || !h.days.length || h.days.includes(d.getDay())) && hbKey(d) >= (h.start || '0'); }
function hbCount(h, k) { return Math.min(hbPer(h), ((habitLog[k] || {})[h.id]) || 0); }
function hbBadgeName(n) {
    const es = hbEs();
    if (typeof n === 'string' && n[0] === 'w') { const w = +n.slice(1); return es ? `${w} semanas` : `${w} weeks`; }
    const m = { 3: es ? '3 días' : '3 days', 7: es ? '1 semana' : '1 week', 14: es ? '2 semanas' : '2 weeks', 30: es ? '1 mes' : '1 month', 60: es ? '2 meses' : '2 months', 100: es ? '100 días' : '100 days', 200: es ? '200 días' : '200 days', 365: es ? '1 año' : '1 year' };
    return m[n] || n;
}
// Walks a habit day by day from its start to today.
// #173 "N days a week" habits (any days): a week counts when you reach N days
const HB_WEEK_MS = [2, 4, 8, 12, 26, 52];
function hbMon(d0) { const d = new Date(d0); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
function hbStatsWeekly(h) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const start = hbDateOf(h.start || hbKey(today)), per = hbPer(h), target = Math.max(1, Math.min(7, +h.weekly || 1));
    let strength = 0, streak = 0, best = 0, xp = 0, badges = [], totalTicks = 0, thisWeek = 0, last4 = [];
    for (let w = hbMon(start); w <= today; w.setDate(w.getDate() + 7)) {
        let days = 0, avail = 0;
        for (let i = 0; i < 7; i++) {
            const d = new Date(w); d.setDate(w.getDate() + i);
            if (d < start || d > today) { if (d >= start) avail++; continue; }
            avail++;
            const c = hbCount(h, hbKey(d)); totalTicks += c; xp += c * 10; if (c >= per) days++;
        }
        const need = Math.min(target, avail), cur = +hbMon(today) === +w, done = days >= need;
        if (cur) thisWeek = days;
        if (cur && !done) continue; // this week is still open: no penalty yet
        strength = strength * (1 - 0.2) + 0.2 * Math.min(1, days / need);
        last4.push(done); if (last4.length > 4) last4.shift();
        if (done) { streak++; best = Math.max(best, streak); if (HB_WEEK_MS.includes(streak)) { xp += 50; if (!badges.includes('w' + streak)) badges.push('w' + streak); } }
        else streak = 0;
    }
    return { weekly: target, strength, streak, best, xp, badges, thisWeek, pct30: last4.length ? Math.round(last4.filter(Boolean).length / last4.length * 100) : null, totalTicks };
}
function hbStats(h) {
    if (h.weekly) return hbStatsWeekly(h);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const start = hbDateOf(h.start || hbKey(today));
    let strength = 0, streak = 0, best = 0, xp = 0, badges = [], due30 = 0, done30 = 0, totalTicks = 0;
    const per = hbPer(h);
    for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
        const k = hbKey(d), isToday = +d === +today;
        const c = hbCount(h, k); totalTicks += c; xp += c * 10;
        if (!hbDue(h, d)) continue;
        const full = c >= per;
        const daysAgo = Math.round((today - d) / 86400000);
        if (!(isToday && !full)) { // today still open: no penalty yet
            strength = strength * (1 - HB_ALPHA) + HB_ALPHA * (c / per);
            if (daysAgo < 30) { due30++; if (full) done30++; }
        }
        if (full) {
            streak++; best = Math.max(best, streak);
            if (HB_MILESTONES.includes(streak)) { xp += 50; if (!badges.includes(streak)) badges.push(streak); }
        } else if (!isToday) streak = 0;
    }
    return { strength, streak, best, xp, badges, pct30: due30 ? Math.round(done30 / due30 * 100) : null, totalTicks };
}
function hbAllDoneOn(k) {
    const d = hbDateOf(k); const due = habits.filter(h => !h.archived && hbDue(h, d));
    return due.length > 0 && due.every(h => hbCount(h, k) >= hbPer(h));
}
function hbTotalXP() {
    let xp = 0; habits.forEach(h => { xp += hbStats(h).xp; });
    Object.keys(habitLog).forEach(k => { if (hbAllDoneOn(k)) xp += 20; });
    return xp;
}
function hbLevel(xp) { let L = 1; while (xp >= 50 * L * (L + 1)) L++; return { level: L, from: 50 * (L - 1) * L, to: 50 * L * (L + 1) }; }
function hbXPToday() {
    const k = hbKey(new Date()); let xp = 0;
    habits.forEach(h => { xp += hbCount(h, k) * 10; });
    if (hbAllDoneOn(k)) xp += 20;
    return xp;
}
function hbStrengthLabel(s) {
    const es = hbEs();
    return s >= .85 ? (es ? 'Ya es un hábito' : 'It\'s a habit') : s >= .6 ? (es ? 'Casi un hábito' : 'Almost a habit') : s >= .3 ? (es ? 'Formándose' : 'Forming') : (es ? 'Empezando' : 'Starting');
}
function hbFreqText(h) {
    const es = hbEs(), per = hbPer(h);
    let t = per === 1 ? (es ? '1 vez' : 'once') : (es ? `${per} veces` : `${per} times`);
    if (h.weekly) return (per > 1 ? t + (es ? ' al día · ' : ' a day · ') : '') + (es ? `${h.weekly} ${h.weekly === 1 ? 'día' : 'días'} por semana` : `${h.weekly} ${h.weekly === 1 ? 'day' : 'days'} a week`);
    t += (!h.days || h.days.length === 7 || !h.days.length) ? (es ? ' al día' : ' a day') : (' · ' + h.days.map(i => (es ? 'DLMMJVS' : 'SMTWTFS')[i]).join(''));
    return t;
}

function renderHabits() { renderHabitsToday(); renderHabitsBoard(); }

function renderHabitsToday() {
    const el = document.getElementById('habits-today'); if (!el) return;
    const es = hbEs(), now = new Date(), k = hbKey(now);
    const due = habits.filter(h => !h.archived && hbDue(h, now));
    if (!habits.filter(h => !h.archived).length) {
        el.innerHTML = `<button type="button" class="hb-empty-line" onclick="openHabitEditor()"><span>🔥</span> ${es ? 'Hábitos' : 'Habits'} <b>+ ${es ? 'Nuevo hábito' : 'New habit'}</b></button>`;
    } else {
        el.innerHTML = `<div class="hb-card"><div class="hb-head"><button type="button" class="hb-title-link" onclick="goHabitsPage()">${es ? 'Hábitos de hoy' : 'Today\'s habits'} <span>›</span></button><span class="hb-xp">⚡ ${hbXPToday()} XP ${es ? 'hoy' : 'today'}</span><button type="button" class="hb-add" onclick="openHabitEditor()" title="${es ? 'Nuevo hábito' : 'New habit'}">+</button></div>
            ${due.length ? due.map(h => {
                const c = hbCount(h, k), per = hbPer(h), col = h.color || '#32ade6';
                const dots = Array.from({ length: per }, (_, i) => `<button type="button" class="hb-dot${i < c ? ' on' : ''}" style="--hc:${col}" onclick="habitTap('${h.id}', ${i < c ? -1 : 1}, this)" aria-label="${hbEsc(h.name)}">${i < c ? '✓' : ''}</button>`).join('');
                return `<div class="hb-row"><span class="hb-ic" style="--hc:${col}">${hbEsc(h.icon || '✓')}</span><span class="hb-name">${hbEsc(h.name)}<small>${hbFreqText(h)} · ${c}/${per}</small></span><span class="hb-dots">${dots}</span></div>`;
            }).join('') : `<div class="hb-none">${es ? 'Hoy no toca ningún hábito.' : 'No habits due today.'}</div>`}</div>`;
    }
    if (typeof currentMobileSection !== 'undefined' && currentMobileSection === 'timer' && typeof layoutTimerPageForMobile === 'function') layoutTimerPageForMobile();
}

let HB_MOFF = 0; // #228 months away from this month in the habit calendars (0 = now)
function hbMonth(d) { HB_MOFF = d ? Math.max(-120, Math.min(12, HB_MOFF + d)) : 0; renderHabitsBoard(); }
function renderHabitsBoard() {
    const el = document.getElementById('habits-board'); if (!el) return;
    const es = hbEs();
    const t = document.getElementById('habits-title'); if (t) t.textContent = es ? 'Hábitos' : 'Habits';
    const list = habits.filter(h => !h.archived);
    // #169 each habit has its own level/XP (they're unrelated, so no shared total)
    let html = `<div class="hb-topbar"><span>${es ? 'Toca los círculos de hoy cuando lo hagas. ¿Se te olvidó marcar otro día? Toca su cuadro. Cada hábito sube de nivel por su cuenta.' : 'Tap today\'s circles when you do it. Forgot another day? Tap its box. Each habit levels up on its own.'}</span><button type="button" class="hb-new" onclick="openHabitEditor()">+ ${es ? 'Nuevo hábito' : 'New habit'}</button></div>`;
    if (!list.length) html += `<div class="hb-empty"><b>${es ? 'Crea tu primer hábito' : 'Create your first habit'}</b><p>${es ? 'Ej. "Gotas para los ojos, 3 veces al día". Lo marcas con un toque en la página Timer y aquí ves si ya se volvió costumbre.' : 'E.g. "Eye drops, 3 times a day". Tick it off with one tap on the Timer page and see here whether it has become a habit.'}</p></div>`;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    list.forEach(h => {
        const st = hbStats(h), col = h.color || '#32ade6', pct = Math.round(st.strength * 100);
        // #165 tappable month grid: last 5 weeks, Monday first, one box per day
        const per = hbPer(h), tk = hbKey(today);
        const wd = es ? ['L', 'M', 'M', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        // #167 the grid starts the week you created the habit and shows the weeks ahead;
        // once today is past the 4th row it slides so today stays in view with a week ahead
        const mon = d0 => { const d = new Date(d0); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
        let first = mon(hbDateOf(h.start || tk));
        const todayMon = mon(today);
        if (Math.round((todayMon - first) / 604800000) > 3) { first = new Date(todayMon); first.setDate(first.getDate() - 21); }
        // #228 ‹ › month arrows: another month shows that whole calendar month (all habits move together)
        const off = HB_MOFF, shown = new Date(today.getFullYear(), today.getMonth() + off, 1);
        let nCells = 35;
        if (off) { first = mon(shown); const dim = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate(); nCells = Math.ceil((Math.round((shown - first) / 86400000) + dim) / 7) * 7; }
        const mLong = es ? ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'] : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const monthNav = `<div class="hb-mnav"><button type="button" onclick="hbMonth(-1)" title="${es ? 'Mes anterior' : 'Previous month'}">‹</button><span>${mLong[shown.getMonth()]} ${shown.getFullYear()}</span>${off ? `<button type="button" class="hb-mnow" onclick="hbMonth(0)">${es ? 'Hoy' : 'Today'}</button>` : ''}<button type="button" onclick="hbMonth(1)" title="${es ? 'Mes siguiente' : 'Next month'}">›</button></div>`;
        const mShort = es ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        let cells = wd.map(x => `<b>${x}</b>`).join('');
        for (let i = 0; i < nCells; i++) {
            const d = new Date(first); d.setDate(first.getDate() + i);
            const k = hbKey(d), fut = k > tk, c = hbCount(h, k), due = (!h.days || !h.days.length || h.days.includes(d.getDay()));
            const pre = k < (h.start || tk);
            const cls = ['hbd', off && d.getMonth() !== shown.getMonth() ? 'out' : '', fut ? 'fut' : '', pre ? 'pre' : '', k === tk ? 'today' : '', !due ? 'rest' : '', c >= per ? 'full' : c ? 'part' : ''].join(' ');
            const lbl = (d.getDate() === 1 || i === 0) ? `${d.getDate()}<small>${mShort[d.getMonth()]}</small>` : d.getDate();
            cells += `<button type="button" class="${cls}" style="--hc:${col}" ${fut ? 'disabled' : `onclick="habitDayClick('${h.id}','${k}',this)"`} title="${k}${c ? ' · ' + c + '/' + per : ''}">${lbl}</button>`;
        }
        const tc = hbCount(h, tk);
        const todayDots = hbDue(h, today) || tc ? Array.from({ length: per }, (_, i) => `<button type="button" class="hb-dot${i < tc ? ' on' : ''}" style="--hc:${col}" onclick="habitTap('${h.id}', ${i < tc ? -1 : 1}, this)">${i < tc ? '✓' : ''}</button>`).join('') : '';
        const mins = h.minutes ? st.totalTicks * h.minutes : 0;
        html += `<div class="hb-hcard"><div class="hb-hh"><div class="hb-ring" style="background:conic-gradient(${col} 0 ${pct}%, var(--mac-fill, #e5e5ea) 0)"><span>${pct}%</span></div>
            <div class="hb-hmeta" title="${hbEsc(h.name)}${h.desc ? ' — ' + hbEsc(h.desc) : ''}"><b>${hbEsc(h.icon || '')} ${hbEsc(h.name)}</b><span>${hbStrengthLabel(st.strength)} · ${hbFreqText(h)}</span>${h.desc ? `<span class="hb-desc">${hbEsc(h.desc)}</span>` : ''}</div>
            <button type="button" class="hb-more" onclick="openHabitEditor('${h.id}')" title="${es ? 'Editar' : 'Edit'}">•••</button></div>
            ${(() => { const L = hbLevel(st.xp); return `<div class="hb-hlv"><span class="hb-hlv-b" style="background:${col}">${L.level}</span><div class="hb-hlv-t"><div><b>${es ? 'Nivel' : 'Level'} ${L.level}</b> · ${st.xp} XP<span>${L.to - st.xp} XP ${es ? 'para el' : 'to'} ${L.level + 1}</span></div><div class="hb-bar"><i style="width:${Math.round((st.xp - L.from) / (L.to - L.from) * 100)}%;background:${col}"></i></div></div></div>`; })()}
            ${todayDots ? `<div class="hb-today-row"><span>${es ? 'Hoy' : 'Today'} · ${tc}/${per}</span><span class="hb-dots">${todayDots}</span></div>` : `<div class="hb-today-row hb-today-rest"><span>${es ? 'Hoy' : 'Today'} · ${es ? 'día libre' : 'rest day'}</span></div>`}
            ${monthNav}<div class="hb-month">${cells}</div>
            ${st.weekly ? `<div class="hb-stats"><div><b>🔥 ${st.streak}</b>${es ? 'semanas seguidas' : 'week streak'}</div><div><b>${st.thisWeek}/${st.weekly}</b>${es ? 'esta semana' : 'this week'}</div><div><b>${st.pct30 == null ? '–' : st.pct30 + ' %'}</b>${es ? 'últimas 4 semanas' : 'last 4 weeks'}</div></div>` : `<div class="hb-stats"><div><b>🔥 ${st.streak}</b>${es ? 'días seguidos' : 'day streak'}</div><div><b>${st.pct30 == null ? '–' : st.pct30 + ' %'}</b>${es ? 'últimos 30 días' : 'last 30 days'}</div><div><b>${mins ? (mins >= 60 ? Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm' : mins + 'm') : (es ? 'mejor ' : 'best ') + st.best}</b>${mins ? (es ? 'en total' : 'in total') : (es ? 'racha' : 'streak')}</div></div>`}
            ${st.badges.length ? `<div class="hb-badges">${st.badges.map(b => `<span>🏅 ${hbBadgeName(b)}</span>`).join('')}</div>` : ''}</div>`;
    });
    el.innerHTML = html;
}

function habitTap(id, delta, btn) {
    const h = habits.find(x => x.id === id); if (!h) return;
    const k = hbKey(new Date()), per = hbPer(h);
    const before = hbStats(h), wasAll = hbAllDoneOn(k);
    habitLog[k] = habitLog[k] || {};
    const c = Math.max(0, Math.min(per, (habitLog[k][id] || 0) + delta));
    if (c) habitLog[k][id] = c; else delete habitLog[k][id];
    if (!Object.keys(habitLog[k]).length) delete habitLog[k];
    hbCalendarSync(h, k, delta);
    saveHabits();
    const rect = btn ? btn.getBoundingClientRect() : null;
    renderHabits();
    if (delta > 0) {
        if (rect) { hbFloat('+10 XP', rect); hbBurst(rect, h.color || '#32ade6'); }
        const after = hbStats(h);
        const hitMilestone = after.streak > before.streak && (after.weekly ? HB_WEEK_MS : HB_MILESTONES).includes(after.streak);
        if (!hitMilestone && after.weekly && after.thisWeek >= after.weekly && before.thisWeek < before.weekly) { hbCelebrate({ habit: h, weekGoal: after.weekly }); return; }
        const nowAll = hbAllDoneOn(k);
        const seenKey = 'nabuHbCel_' + k;
        if (hitMilestone) hbCelebrate({ habit: h, streak: after.streak, strength: after.strength });
        else if (nowAll && !wasAll && localStorage.getItem(seenKey) !== '1') { try { localStorage.setItem(seenKey, '1'); } catch (_) {} hbCelebrate({ allDone: true }); }
    }
}
// Habits with a duration can drop a block in the calendar for each tick
function hbCalendarSync(h, k, delta) {
    if (!h.minutes || !h.toCalendar) return;
    timeData[k] = timeData[k] || [];
    if (delta > 0) {
        const end = new Date(), st = new Date(end.getTime() - h.minutes * 60000);
        const sameDay = hbKey(st) === k ? st : new Date(end.getFullYear(), end.getMonth(), end.getDate(), 0, 0);
        const f = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
        timeData[k].push({ id: 'hb' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), category: h.name, name: '', hours: Math.round((end - sameDay) / 36000) / 100, timeRange: `${f(sameDay)} to ${f(end)}`, type: 'actual', habitId: h.id });
    } else {
        for (let i = timeData[k].length - 1; i >= 0; i--) if (timeData[k][i].habitId === h.id) { timeData[k].splice(i, 1); break; }
        if (!timeData[k].length) delete timeData[k];
    }
    if (typeof saveData === 'function') saveData();
    if (typeof refreshApp === 'function') refreshApp();
}

// ---- rewards: floating "+10 XP", a small confetti burst, the big card ----
function hbReduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
const HB_CONF = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#32ADE6', '#5856D6', '#FF2D55', '#00C7BE'];
function hbFloat(text, rect) {
    const f = document.createElement('div'); f.className = 'hb-float'; f.textContent = text;
    f.style.left = (rect.left + rect.width / 2) + 'px'; f.style.top = rect.top + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
}
function hbBurst(rect, col) {
    if (hbReduced()) return;
    for (let i = 0; i < 16; i++) {
        const p = document.createElement('i'); p.className = 'hb-conf';
        const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
        p.style.left = (rect.left + rect.width / 2) + 'px'; p.style.top = (rect.top + rect.height / 2) + 'px';
        p.style.background = i % 3 ? HB_CONF[i % HB_CONF.length] : col;
        p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', (Math.sin(a) * d - 20) + 'px'); p.style.setProperty('--r', (Math.random() * 360) + 'deg');
        document.body.appendChild(p); setTimeout(() => p.remove(), 900);
    }
}
function hbCelebrate(o) {
    const es = hbEs();
    document.getElementById('hb-cel')?.remove();
    const wrap = document.createElement('div'); wrap.id = 'hb-cel'; wrap.className = 'hb-cel-wrap';
    let conf = '';
    if (!hbReduced()) for (let i = 0; i < 70; i++) conf += `<i class="hb-rain" style="left:${Math.random() * 100}%;background:${HB_CONF[i % HB_CONF.length]};animation-delay:${(Math.random() * .6).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--r:${Math.round(Math.random() * 720)}deg"></i>`;
    let body;
    if (o.allDone) {
        body = `<div class="hb-cel-emoji">🎉</div><h3>${es ? '¡Día completo!' : 'Day complete!'}</h3><p>${es ? 'Cumpliste todos tus hábitos de hoy.' : 'You kept all of today\'s habits.'}</p>`;
    } else {
        const wk = Array.from({ length: 7 }, (_, i) => `<i class="${i < Math.min(7, o.streak) ? 'on' : ''}"></i>`).join('');
        const wkly = !!o.habit.weekly;
        if (o.weekGoal) body = `<div class="hb-cel-emoji">🎯</div><h3>${es ? '¡Meta de la semana!' : 'Weekly goal done!'}</h3><p>${hbEsc(o.habit.icon || '')} ${hbEsc(o.habit.name)} · ${o.weekGoal} ${es ? 'de' : 'of'} ${o.weekGoal}</p>`;
        else body = `<div class="hb-cel-emoji">🔥</div><div class="hb-cel-num">${o.streak}</div><h3>${wkly ? (es ? `¡${o.streak} semanas seguidas!` : `${o.streak}-week streak!`) : (es ? `¡${o.streak} días seguidos!` : `${o.streak}-day streak!`)}</h3><p>${hbEsc(o.habit.icon || '')} ${hbEsc(o.habit.name)} · ${es ? 'tu hábito está al' : 'your habit is at'} ${Math.round(o.strength * 100)} %</p><div class="hb-cel-week">${wk}</div><div class="hb-cel-chips"><span class="hb-xp">⚡ +50 XP bonus</span><span class="hb-xp hb-xp-b">🏅 ${es ? 'Insignia' : 'Badge'}: ${hbBadgeName(wkly ? 'w' + o.streak : o.streak)}</span></div>`;
    }
    wrap.innerHTML = `<div class="hb-cel-confetti">${conf}</div><div class="hb-cel-card">${body}<button type="button" class="hb-cel-btn">${es ? '¡Seguir así!' : 'Keep it up!'}</button></div>`;
    wrap.addEventListener('click', e => { if (e.target === wrap || e.target.classList.contains('hb-cel-btn')) wrap.remove(); });
    document.body.appendChild(wrap);
}

// ---- create / edit ----
function openHabitEditor(id) {
    const es = hbEs(), h = id ? habits.find(x => x.id === id) : null;
    document.getElementById('hb-edit')?.remove();
    const days = h && h.days && h.days.length ? h.days : [0, 1, 2, 3, 4, 5, 6];
    const col = (h && h.color) || MAC_PALETTE[habits.length % MAC_PALETTE.length];
    const wrap = document.createElement('div'); wrap.id = 'hb-edit'; wrap.className = 'hb-edit-wrap';
    wrap.innerHTML = `<div class="hb-edit">
        <div class="hb-edit-h"><b>${h ? (es ? 'Editar hábito' : 'Edit habit') : (es ? 'Nuevo hábito' : 'New habit')}</b><button type="button" class="hb-x" data-act="close">✕</button></div>
        <div class="hb-f-row"><input id="hb-f-icon" maxlength="4" value="${hbEsc((h && h.icon) || '💧')}" aria-label="Icon"><input id="hb-f-name" placeholder="${es ? 'Ej. Gotas para los ojos' : 'E.g. Eye drops'}" value="${hbEsc((h && h.name) || '')}"></div>
        <label class="hb-f-l">${es ? '¿Cuántas veces al día?' : 'How many times a day?'}</label>
        <div class="hb-stepper"><button type="button" data-act="minus">−</button><span id="hb-f-per">${h ? hbPer(h) : 1}</span><button type="button" data-act="plus">+</button></div>
        <label class="hb-f-l">${es ? '¿Qué días?' : 'Which days?'}</label>
        <div class="hb-mode"><button type="button" data-mode="days" class="${h && h.weekly ? '' : 'on'}">${es ? 'Días fijos' : 'Set days'}</button><button type="button" data-mode="weekly" class="${h && h.weekly ? 'on' : ''}">${es ? 'Días por semana' : 'Days a week'}</button></div>
        <div class="hb-weekly" ${h && h.weekly ? '' : 'hidden'}><div class="hb-stepper"><button type="button" data-act="wminus">−</button><span id="hb-f-wk">${(h && h.weekly) || 3}</span><button type="button" data-act="wplus">+</button></div><span class="hb-weekly-l">${es ? 'días por semana, los que quieras' : 'days a week, any days'}</span></div>
        <div class="hb-days" ${h && h.weekly ? 'hidden' : ''}>${(es ? ['D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S']).map((n, i) => `<button type="button" class="${days.includes(i) ? 'on' : ''}" data-day="${i}">${n}</button>`).join('')}</div>
        <label class="hb-f-l">${es ? 'Descripción o meta (opcional)' : 'Description or goal (optional)'}</label>
        <input id="hb-f-desc" maxlength="120" placeholder="${es ? 'Ej. 5 km cada vez' : 'E.g. 5 km each time'}" value="${hbEsc((h && h.desc) || '')}">
        <label class="hb-f-l">${es ? 'Color' : 'Color'}</label>
        <div class="hb-colors">${MAC_PALETTE.map(c => `<button type="button" class="${c === col ? 'on' : ''}" data-col="${c}" style="background:${c}"></button>`).join('')}</div>
        <div class="hb-edit-foot">${h ? `<button type="button" class="hb-del" data-act="del">${es ? 'Eliminar' : 'Delete'}</button>` : ''}<button type="button" class="hb-save" data-act="save">${es ? 'Guardar' : 'Save'}</button></div>
    </div>`;
    document.body.appendChild(wrap);
    const q = s => wrap.querySelector(s);
    wrap.addEventListener('click', e => {
        const b = e.target.closest('button'); if (e.target === wrap) { wrap.remove(); return; } if (!b) return;
        const act = b.dataset.act;
        if (b.dataset.day) b.classList.toggle('on');
        if (b.dataset.col) { wrap.querySelectorAll('.hb-colors button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }
        if (b.dataset.mode) { const wk = b.dataset.mode === 'weekly'; wrap.querySelectorAll('.hb-mode button').forEach(x => x.classList.toggle('on', x === b)); q('.hb-weekly').hidden = !wk; q('.hb-days').hidden = wk; }
        if (act === 'wminus' || act === 'wplus') { const s2 = q('#hb-f-wk'); s2.textContent = Math.max(1, Math.min(7, +s2.textContent + (act === 'wplus' ? 1 : -1))); }
        if (act === 'minus' || act === 'plus') { const s = q('#hb-f-per'); s.textContent = Math.max(1, Math.min(12, +s.textContent + (act === 'plus' ? 1 : -1))); }
        if (act === 'close') wrap.remove();
        if (act === 'del' && h && confirm((es ? '¿Eliminar el hábito "' : 'Delete habit "') + h.name + '"?')) {
            habits = habits.filter(x => x !== h); saveHabits(); renderHabits(); wrap.remove();
        }
        if (act === 'save') {
            const name = q('#hb-f-name').value.trim(); if (!name) { q('#hb-f-name').focus(); return; }
            const data = { name, icon: q('#hb-f-icon').value.trim() || '✓', perDay: +q('#hb-f-per').textContent, days: [...wrap.querySelectorAll('.hb-days button.on')].map(x => +x.dataset.day), minutes: 0, toCalendar: false, desc: q('#hb-f-desc').value.trim(), weekly: q('.hb-mode .on').dataset.mode === 'weekly' ? +q('#hb-f-wk').textContent : 0, color: (wrap.querySelector('.hb-colors .on') || {}).dataset?.col || col, updatedAt: Date.now() };
            if (!data.days.length || data.weekly) data.days = [0, 1, 2, 3, 4, 5, 6];
            if (h) Object.assign(h, data);
            else habits.push(Object.assign({ id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), start: hbKey(new Date()), createdAt: Date.now() }, data));
            saveHabits(); renderHabits(); wrap.remove();
        }
    });
    setTimeout(() => q('#hb-f-name').focus(), 50);
}

// #165 Habits page + tapping a day box (fills in a missed day; cycles 0 → 1 … → per → 0)
function goHabitsPage() {
    if (document.documentElement.classList.contains('beta-rail') && !(typeof isMobileNavViewport === 'function' && isMobileNavViewport())) betaRailGo('habits');
    else setMobileSection('habits');
}
function habitDayClick(id, k, btn) {
    const h = habits.find(x => x.id === id); if (!h) return;
    const per = hbPer(h), c = hbCount(h, k), tk = hbKey(new Date());
    if (k === tk) { // today: same as the circles (XP, confetti, calendar)
        if (c < per) habitTap(id, 1, btn); else for (let i = 0; i < per; i++) habitTap(id, -1, null);
        return;
    }
    const n = (c + 1) % (per + 1);
    habitLog[k] = habitLog[k] || {};
    if (n) habitLog[k][id] = n; else delete habitLog[k][id];
    if (!Object.keys(habitLog[k]).length) delete habitLog[k];
    if (n && k < (h.start || tk)) { h.start = k; h.updatedAt = Date.now(); } // marking an earlier day starts the habit there
    saveHabits(); renderHabits();
}


// =====================================================================
// #170 (from #166) Today calendar, Mac style - the chronometer itself keeps its own buttons. Activity name
// on top, "Since 15:14" under it, big mm:ss, two buttons (Pause/Finish
// or Start), Split / Discard / Linked in "···", today's sessions below.
// The buttons just press the original chronometer buttons, so all the
// existing logic (linked sessions, plans, cancel under 1 min) is reused.
// =====================================================================
// Calendar opens at the current hour (only when you go to the Timer page)
function tmScrollToNow() {
    const grid = document.querySelector('#today-strip-section .today-strip-grid'), line = document.getElementById('today-now-line');
    if (!grid || !line || grid.scrollHeight <= grid.clientHeight) return;
    grid.scrollTop = Math.max(0, line.offsetTop - grid.clientHeight * 0.3);
}
// Undo / redo / lock in the Today header (they press the original buttons)
(function setupTodayHeaderActions() {
    const sum = document.querySelector('#today-strip-section > summary'); if (!sum || sum.querySelector('.tm-cal-actions')) return;
    const ic = {
        undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
        redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
        lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
        unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>'
    };
    const box = document.createElement('span'); box.className = 'tm-cal-actions';
    box.innerHTML = `<button type="button" data-t="mobile-global-undo-btn" title="Undo">${ic.undo}</button><button type="button" data-t="mobile-global-redo-btn" title="Redo">${ic.redo}</button><button type="button" data-t="lock" title="Lock">${ic.unlock}</button>`;
    sum.appendChild(box);
    box.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        if (b.dataset.t === 'lock') toggleCalendarLock(); else document.getElementById(b.dataset.t)?.click();
        setTimeout(sync, 0);
    });
    const sync = () => {
        ['mobile-global-undo-btn', 'mobile-global-redo-btn'].forEach(id => { const o = document.getElementById(id), b = box.querySelector(`[data-t="${id}"]`); if (o && b) b.disabled = o.disabled; });
        const locked = document.body.classList.contains('calendar-locked'), lb = box.querySelector('[data-t="lock"]');
        if (lb && lb.dataset.on !== String(locked)) { lb.dataset.on = String(locked); lb.innerHTML = locked ? ic.lock : ic.unlock; lb.classList.toggle('on', locked); }
    };
    const mo = new MutationObserver(sync);
    ['mobile-global-undo-btn', 'mobile-global-redo-btn'].forEach(id => { const o = document.getElementById(id); if (o) mo.observe(o, { attributes: true, attributeFilter: ['disabled'] }); });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    sync();
})();
(function initTodayScroll() {
    if (typeof betaRailSection !== 'undefined' && betaRailSection === 'timer') document.documentElement.classList.add('tm-page');
    setTimeout(tmScrollToNow, 600);
})();


// =====================================================================
// #171 Chronometer, Mac style (look B, laptop): activity name on top,
// "Since 15:14" under it, the big time, the usual four buttons, and
// today's sessions below. Only text around the original chronometer.
// =====================================================================
function tmEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
function tmP(n) { return String(n).padStart(2, '0'); }
function tmLive() {
    if (!activeLiveTimerRef || !stopwatchLinkedToToday) return null;
    const b = timeData[activeLiveTimerRef.dateKey] && timeData[activeLiveTimerRef.dateKey][activeLiveTimerRef.index];
    return b && b.liveTimer ? b : null;
}
function renderTimerHead() {
    const head = document.getElementById('tm-head'); if (!head) return;
    const es = tmEs(), live = tmLive();
    const running = live ? !!live.liveTimer.runningSince : !!(startBtn && startBtn.disabled);
    const idleLinked = !live && stopwatchLinkedToToday;
    const cat = document.getElementById('tm-cat');
    if (cat) { cat.style.display = idleLinked ? '' : 'none'; cat.placeholder = es ? '¿En qué vas a trabajar?' : 'What are you working on?'; }
    const title = live ? (live.category || 'General') + (live.name ? ' · ' + live.name : '') : idleLinked ? '' : (es ? 'Cronómetro' : 'Stopwatch');
    const t = document.getElementById('tm-title'); if (t) { if (t.textContent !== title) t.textContent = title; t.style.display = title ? '' : 'none'; }
    let sub = '';
    if (live) sub = (es ? 'Desde las ' : 'Since ') + tmP(live.liveTimer.startHour) + ':' + tmP(live.liveTimer.startMin) + (running ? '' : (es ? ' · En pausa' : ' · Paused'));
    const sb = document.getElementById('tm-sub'); if (sb && sb.textContent !== sub) sb.textContent = sub;
    renderTimerSessions();
}
function renderTimerSessions() {
    const box = document.getElementById('tm-sessions'); if (!box) return;
    const es = tmEs(), k = formatDateKey(new Date()), rows = [];
    (timeData[k] || []).forEach(b => {
        if ((b.type || 'actual') !== 'actual') return;
        if (b.liveTimer && !b.liveTimer.finished) {
            const ms = b.liveTimer.accumulatedMs + (b.liveTimer.runningSince ? Date.now() - b.liveTimer.runningSince : 0);
            rows.push({ s: b.liveTimer.startHour * 60 + b.liveTimer.startMin, a: tmP(b.liveTimer.startHour) + ':' + tmP(b.liveTimer.startMin), b: es ? 'ahora' : 'now', min: Math.floor(ms / 60000), cat: b.category });
            return;
        }
        const m = /^(\d{1,2}):(\d{2})\s*to\s*(\d{1,2}):(\d{2})/.exec(b.timeRange || ''); if (!m) return;
        const s = +m[1] * 60 + +m[2], e = +m[3] * 60 + +m[4];
        rows.push({ s, a: tmP(m[1]) + ':' + m[2], b: tmP(m[3]) + ':' + m[4], min: Math.max(0, e - s), cat: b.category });
    });
    rows.sort((x, y) => x.s - y.s);
    const dur = n => n >= 60 ? `${Math.floor(n / 60)} h` + (n % 60 ? ` ${n % 60} min` : '') : `${n} min`;
    const html = rows.length ? `<div class="tm-s-head"><b>${es ? 'Sesiones de hoy' : 'Today\'s sessions'}</b><span>${dur(rows.reduce((t, r) => t + r.min, 0))}</span></div>` +
        rows.map(r => `<div class="tm-s-row"><span>${r.a} – ${r.b}</span><span class="tm-s-cat">${hbEsc(r.cat || '')}</span><span>${dur(r.min)}</span></div>`).join('') : '';
    if (box.innerHTML !== html) box.innerHTML = html;
}
(function watchChrono() {
    let q = false;
    const go = () => { if (q) return; q = true; requestAnimationFrame(() => { q = false; renderTimerHead(); }); };
    const mo = new MutationObserver(go);
    if (stopwatchDisplay) mo.observe(stopwatchDisplay, { childList: true, characterData: true, subtree: true });
    [startBtn, stopBtn].forEach(b => b && mo.observe(b, { attributes: true, attributeFilter: ['disabled'] }));
    const tg = document.getElementById('stopwatch-link-toggle'); if (tg) tg.addEventListener('change', go);
    renderTimerHead();
})();

// #176 When the calendar is locked, say so on the calendar itself - a small
// "Locked" pill in the Today and Plan headers (tap it to unlock) and a lock
// on the folded floating-buttons tab - so it's clear why nothing can be moved.
(function setupLockedPills() {
    const lockSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
    const targets = ['#today-strip-section > summary > span:first-child', '#planner-section > summary > span:first-child'];
    const pills = [];
    targets.forEach(sel => {
        const host = document.querySelector(sel); if (!host) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'cal-locked-pill';
        b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); toggleCalendarLock(); });
        host.appendChild(b); pills.push(b);
    });
    const sync = () => {
        const es = typeof currentLang !== 'undefined' && currentLang === 'es';
        const txt = lockSvg + '<span>' + (es ? 'Bloqueado' : 'Locked') + '</span>';
        pills.forEach(b => { if (b.innerHTML !== txt) b.innerHTML = txt; b.title = es ? 'Toca para desbloquear' : 'Tap to unlock'; });
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    sync();
})();

// #181 laptop: the always-visible Start form in the Plan header
function startPlannerChronoInline() {
    const c = document.getElementById('pci-cat'), d = document.getElementById('pci-desc');
    const now = new Date();
    if (beginLiveTimer(formatDateKey(now), now.getHours(), now.getMinutes(), (c.value || '').trim() || 'General', (d.value || '').trim())) { c.value = ''; d.value = ''; if (typeof closeCatPicker === 'function') closeCatPicker(); }
    updatePlannerChronoBtn();
}
(function setupPlannerChronoInline() {
    const f = document.getElementById('planner-chrono-inline'); if (!f) return;
    const c = document.getElementById('pci-cat'), d = document.getElementById('pci-desc');
    f.addEventListener('keydown', e => { if (e.key === ' ' && e.target.matches('input')) e.stopPropagation(); if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); startPlannerChronoInline(); } });
    f.addEventListener('keyup', e => { if (e.key === ' ' && e.target.matches('input')) { e.preventDefault(); e.stopPropagation(); } });
    c.addEventListener('change', () => setTimeout(() => d.focus(), 0));
    d.addEventListener('focus', () => { if (typeof closeCatPicker === 'function') closeCatPicker(); });
    updatePlannerChronoBtn();
})();

// #193 the strong/soft calendar block style (#190-#192) is kept but switched off.
// Turn it on again with setCalStyleNew(true) (remembered on this device).
function setCalStyleNew(on) { try { localStorage.setItem('nabuCalStyleNew', on ? '1' : '0'); } catch (_) {} document.documentElement.classList.toggle('cal-style-new', !!on); }
(function () { let on = false; try { on = localStorage.getItem('nabuCalStyleNew') === '1'; } catch (_) {} document.documentElement.classList.toggle('cal-style-new', on); })();

// #196/#198 Stacking like Google Calendar: an activity that starts while another is still
// going is drawn on top, shifted to the right, with a white outline (the earlier one stays
// visible behind it). Activities that start at about the same time (within 30 min) share the
// width side by side. Pure layout - data untouched.
function stackOverlappingBlocks(col) {
    const items = [...col.querySelectorAll(':scope > .visual-block')].map(el => {
        const top = parseFloat(el.style.top) || 0, h = parseFloat(el.style.height) || 0;
        ['left', 'width', 'right', 'z-index'].forEach(p => el.style.removeProperty(p)); el.classList.remove('stacked');
        return { el, top, bot: top + Math.max(h, 18) };
    }).sort((a, b) => a.top - b.top || b.bot - a.bot);
    const groups = [];
    items.forEach(it => {
        const g = groups[groups.length - 1];
        if (g && it.top - g.top < 20 && it.top < g.end) { g.m.push(it); g.end = Math.max(g.end, it.bot); }
        else groups.push({ top: it.top, end: it.bot, m: [it] });
    });
    const placed = [];
    groups.forEach(g => {
        const active = placed.filter(p => p.m.some(x => x.bot > g.top + 0.5));
        g.depth = active.length ? Math.max(...active.map(p => p.depth)) + 1 : 0;
        placed.push(g);
        if (!g.depth && g.m.length === 1) return; // alone: full width
        const indent = Math.min(g.depth * 14, 56), n = g.m.length, w = (100 - indent) / n;
        g.m.forEach((it, i) => {
            it.el.style.left = `calc(${(indent + i * w).toFixed(3)}% + ${i || g.depth ? 2 : 4}px)`;
            it.el.style.width = `calc(${w.toFixed(3)}% - ${i || g.depth ? 4 : 6}px)`;
            it.el.style.right = 'auto';
            it.el.style.setProperty('z-index', String(13 + 2 * g.depth), 'important');
            it.el.classList.add('stacked');
        });
    });
}

// ===================================================================
// #200 "My week" share cards (like Spotify Wrapped). One number to be proud of:
// "Kept my word %" = of the hours you PLANNED, how many you actually DID
// (per category, doing more than planned counts as 100%, unplanned time is
// shown as "extra" and doesn't raise the score). Ranks, a weekly streak and
// badges make it a game. The cards are drawn on a <canvas> (1080x1920,
// Instagram story size) so what you see is exactly the image you share.
// Read-only: nothing here changes your data.
// ===================================================================
const MW = { off: -1, priv: false, imgs: [], canv: [] };
function mwEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
function mwSunday(off) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - d.getDay() + 7 * off); return d; }
function mwKeys(sun) { return Array.from({ length: 7 }, (_, i) => { const d = new Date(sun); d.setDate(sun.getDate() + i); return formatDateKey(d); }); }
function mwStats(sun) {
    const keys = mwKeys(sun), cats = {}, focus = new Array(24).fill(0);
    const days = keys.map(() => ({ plan: 0, done: 0, cat: {} }));
    let total = 0, longest = 0, early = 0;
    keys.forEach((k, di) => (timeData[k] || []).forEach(b => {
        if (!b || isUntimed(b)) return;
        const type = b.type || 'actual';
        if (type !== 'actual' && type !== 'projected') return;
        const key = String(b.category || 'General').trim().toLowerCase() || 'general';
        const c = cats[key] = cats[key] || { name: String(b.category || 'General').trim() || 'General', key, plan: 0, done: 0 };
        const dc = days[di].cat[key] = days[di].cat[key] || { plan: 0, done: 0 };
        if (type === 'projected') { const h = countedHours(b); c.plan += h; dc.plan += h; days[di].plan += h; return; }
        const h = daySumHours(b); c.done += h; dc.done += h; days[di].done += h; total += h; longest = Math.max(longest, h);
        const t = blockMinutes(b);
        if (t) { if (t[0] >= 240 && t[0] < 480) early++; for (let m = Math.floor(t[0]); m < Math.min(t[1], 1440); m += 5) focus[Math.floor(m / 60)] += 5; }
    }));
    const list = Object.values(cats);
    const planTotal = list.reduce((s, c) => s + c.plan, 0);
    const kept = list.reduce((s, c) => s + Math.min(c.done, c.plan), 0);
    const score = planTotal > 0.01 ? Math.round(100 * kept / planTotal) : null;
    let daysPlanned = 0, daysKept = 0, sharp = false;
    days.forEach(d => {
        if (d.plan < 0.01) return; daysPlanned++;
        const r = Object.values(d.cat).reduce((s, c) => s + Math.min(c.done, c.plan), 0) / d.plan;
        if (r >= 0.7) daysKept++; if (d.plan >= 1 && r >= 0.999) sharp = true;
    });
    let best = -1, bestH = 0; days.forEach((d, i) => { if (d.done > bestH) { bestH = d.done; best = i; } });
    let fStart = -1, fMax = 0; for (let h = 0; h <= 21; h++) { const v = focus[h] + focus[h + 1] + focus[h + 2]; if (v > fMax) { fMax = v; fStart = h; } }
    const everyDay = days.every(d => d.done > 0.01);
    // habits done on every due day of this week (up to today)
    const todayK = formatDateKey(new Date()); let habitWin = null;
    (typeof habits !== 'undefined' ? habits : []).forEach(h => {
        if (habitWin || h.weekly) return;
        let due = 0, ok = 0;
        keys.forEach((k, i) => { if (k > todayK) return; const d = new Date(sun); d.setDate(sun.getDate() + i); if (!hbDue(h, d)) return; due++; if (hbCount(h, k) >= hbPer(h)) ok++; });
        if (due >= 3 && ok === due) habitWin = { name: h.name, icon: h.icon || '✓', n: due };
    });
    return { keys, list, planTotal, kept, score, total, longest, early, daysPlanned, daysKept, sharp, best, bestH, fStart, fMax, everyDay, habitWin };
}
function mwRank(s) {
    const es = mwEs();
    if (s == null) return null;
    if (s >= 95) return { i: 4, e: '👑', n: es ? 'Leyenda' : 'Legend', c: ['#f9e27a', '#e8b923'] };
    if (s >= 85) return { i: 3, e: '💎', n: es ? 'Diamante' : 'Diamond', c: ['#a5f3fc', '#38bdf8'] };
    if (s >= 70) return { i: 2, e: '🥇', n: es ? 'Oro' : 'Gold', c: ['#f5c84c', '#e0a82e'] };
    if (s >= 50) return { i: 1, e: '🥈', n: es ? 'Plata' : 'Silver', c: ['#e5e7eb', '#9ca3af'] };
    return { i: 0, e: '🥉', n: es ? 'Bronce' : 'Bronze', c: ['#f0b27a', '#c0773a'] };
}
function mwStreak(off) { let n = 0; for (let o = off; o > off - 52; o--) { const s = mwStats(mwSunday(o)).score; if (s != null && s >= 70) n++; else break; } return n; }
function mwFmtH(h) { const m = Math.round(h * 60); if (m < 60) return m + ' m'; const hh = Math.floor(m / 60), mm = m % 60; return mm ? `${hh} h ${mm} m` : `${hh} h`; }
function mwRange(sun) {
    const es = mwEs(), e = new Date(sun); e.setDate(sun.getDate() + 6);
    const M = es ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return sun.getMonth() === e.getMonth() ? `${es ? '' : M[sun.getMonth()] + ' '}${sun.getDate()} – ${e.getDate()}${es ? ' ' + M[e.getMonth()] : ''}` : (es ? `${sun.getDate()} ${M[sun.getMonth()]} – ${e.getDate()} ${M[e.getMonth()]}` : `${M[sun.getMonth()]} ${sun.getDate()} – ${M[e.getMonth()]} ${e.getDate()}`);
}
function mwBadges(st) {
    const es = mwEs(), out = [];
    if (st.early >= 3) out.push(['🌅', es ? 'Madrugador' : 'Early Bird', es ? `${st.early} sesiones antes de las 8` : `${st.early} sessions before 8 am`]);
    if (st.longest >= 3) out.push(['🧠', es ? 'Buzo profundo' : 'Deep Diver', es ? `un bloque de ${mwFmtH(st.longest)}` : `a ${mwFmtH(st.longest)} focus block`]);
    if (st.sharp) out.push(['🎯', es ? 'Francotirador' : 'Sharpshooter', es ? 'un día al 100%' : 'a day at 100%']);
    if (st.habitWin) out.push([st.habitWin.icon || '✓', `${st.habitWin.n}/${st.habitWin.n} ${es ? 'hábito' : 'habit'}`, MW.priv ? (es ? 'todos los días' : 'every day') : st.habitWin.name]);
    if (st.everyDay) out.push(['📅', es ? 'Constante' : 'Every Day', es ? 'registré los 7 días' : 'logged all 7 days']);
    if (st.total >= 40) out.push(['🏃', es ? 'Maratón' : 'Marathon', es ? `${Math.round(st.total)} h en la semana` : `${Math.round(st.total)} h this week`]);
    if (st.score != null && st.score >= 95) out.push(['👑', es ? 'Palabra de oro' : 'Word of Gold', es ? '95%+ de mi plan' : '95%+ of my plan']);
    return out.slice(0, 4);
}
// ---------- canvas drawing ----------
const MW_FONT = 'Inter, -apple-system, "Segoe UI", Roboto, sans-serif';
function mwRR(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function mwText(x, t, X, Y, size, weight, color, align, maxW) {
    x.font = `${weight || 400} ${size}px ${MW_FONT}`; x.fillStyle = color || '#fff'; x.textAlign = align || 'left'; x.textBaseline = 'alphabetic';
    let s = String(t);
    if (maxW) while (s.length > 1 && x.measureText(s).width > maxW) s = s.slice(0, -2) + '…';
    x.fillText(s, X, Y); return x.measureText(s).width;
}
function mwCanvas(bg) {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
    const g = bg(x); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    return [c, x];
}
function mwHeader(x, sun, es) {
    mwText(x, '⧗  N A B U', 90, 150, 38, 800, 'rgba(255,255,255,.88)');
    mwText(x, `${es ? 'Mi semana' : 'My week'} · ${mwRange(sun)}`, 90, 210, 36, 400, 'rgba(255,255,255,.65)');
}
function mwFooter(x, es) {
    mwText(x, 'nabuapp.online', 90, 1840, 32, 500, 'rgba(255,255,255,.6)');
    mwText(x, es ? 'Planéalo. Hazlo. Demuéstralo.' : 'Plan it. Do it. Prove it.', 990, 1840, 32, 400, 'rgba(255,255,255,.6)', 'right');
}
function mwCard1(st, sun, prev, streak) {
    const es = mwEs(), rk = mwRank(st.score);
    const [c, x] = mwCanvas(x => { const g = x.createRadialGradient(540, 0, 50, 540, 300, 1500); g.addColorStop(0, '#3d5a4c'); g.addColorStop(.7, '#16231d'); g.addColorStop(1, '#0f1814'); return g; });
    mwHeader(x, sun, es);
    const cx = 540, cy = 690, R = 300, ring = rk ? rk.c[0] : '#8e8e93';
    x.lineWidth = 46; x.lineCap = 'round';
    x.strokeStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
    if (st.score) { x.strokeStyle = ring; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(st.score, 100) / 100); x.stroke(); }
    mwText(x, st.score == null ? '—' : st.score + '%', cx, cy + 40, 170, 800, '#fff', 'center');
    mwText(x, es ? 'de lo que dije' : 'of what I said', cx, cy + 105, 38, 400, 'rgba(255,255,255,.75)', 'center');
    mwText(x, es ? 'que haría' : 'I would do', cx, cy + 152, 38, 400, 'rgba(255,255,255,.75)', 'center');
    if (rk) {
        const label = `${rk.e}  ${(es ? 'SEMANA ' + rk.n : rk.n + ' WEEK').toUpperCase()}`;
        x.font = `800 44px ${MW_FONT}`; const w = x.measureText(label).width + 90;
        const g = x.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); g.addColorStop(0, rk.c[0]); g.addColorStop(1, rk.c[1]);
        x.fillStyle = g; mwRR(x, cx - w / 2, 1060, w, 96, 48); x.fill();
        mwText(x, label, cx, 1124, 44, 800, '#2a2000', 'center');
    } else mwText(x, es ? 'Planea tu semana en NABU para tener puntaje' : 'Plan your week in NABU to get a score', cx, 1120, 38, 500, 'rgba(255,255,255,.8)', 'center');
    if (!MW.priv && st.planTotal > 0) mwText(x, es ? `Planeé ${mwFmtH(st.planTotal)} e hice ${mwFmtH(st.kept)} de eso.` : `I planned ${mwFmtH(st.planTotal)} and did ${mwFmtH(st.kept)} of it.`, cx, 1250, 40, 500, '#fff', 'center');
    if (st.daysPlanned) mwText(x, es ? `Cumplí mi palabra ${st.daysKept} de ${st.daysPlanned} días.` : `Kept my word ${st.daysKept} of ${st.daysPlanned} days.`, cx, MW.priv ? 1250 : 1310, 40, 500, '#fff', 'center');
    const D = es ? ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const boxes = [[`🔥 ${streak}`, es ? 'racha (≥70%)' : 'week streak'] , [st.best >= 0 ? D[st.best] : '—', es ? 'mejor día' : 'best day'],
        [prev != null && st.score != null ? `${st.score - prev >= 0 ? '+' : ''}${st.score - prev}%` : '—', es ? 'vs semana pasada' : 'vs last week']];
    boxes.forEach((b, i) => {
        const bx = 90 + i * 310; x.fillStyle = 'rgba(255,255,255,.08)'; mwRR(x, bx, 1400, 280, 190, 34); x.fill();
        mwText(x, b[0], bx + 140, 1485, 58, 800, '#fff', 'center'); mwText(x, b[1], bx + 140, 1548, 28, 400, 'rgba(255,255,255,.8)', 'center', 260);
    });
    const R5 = es ? ['Bronce', 'Plata', 'Oro', 'Diamante', 'Leyenda'] : ['Bronze', 'Silver', 'Gold', 'Diamond', 'Legend'];
    x.font = `600 28px ${MW_FONT}`; const ws = R5.map(n => x.measureText(n).width + 44), tw = ws.reduce((a, b) => a + b, 0) + 14 * 4; let px = cx - tw / 2;
    R5.forEach((n, i) => { const on = rk && rk.i === i; x.fillStyle = on ? rk.c[0] : 'rgba(255,255,255,.08)'; mwRR(x, px, 1660, ws[i], 60, 18); x.fill(); mwText(x, n, px + ws[i] / 2, 1700, 28, on ? 800 : 500, on ? '#2a2000' : 'rgba(255,255,255,.6)', 'center'); px += ws[i] + 14; });
    mwFooter(x, es); return c;
}
function mwCard2(st, sun) {
    const es = mwEs();
    const [c, x] = mwCanvas(x => { const g = x.createLinearGradient(0, 0, 700, 1920); g.addColorStop(0, '#2b1055'); g.addColorStop(1, '#7597de'); return g; });
    mwHeader(x, sun, es);
    mwText(x, es ? 'Así invertí' : 'I spent my week', 90, 380, 74, 800); mwText(x, es ? 'mi semana 💪' : 'on what matters 💪', 90, 470, 74, 800);
    const rows = st.list.filter(cc => cc.done > 0.01 || cc.plan > 0.01).sort((a, b) => b.done - a.done || b.plan - a.plan).slice(0, 6);
    const maxDone = Math.max(1e-6, ...rows.map(r => r.done));
    if (!rows.length) mwText(x, es ? 'Aún no hay nada registrado esta semana.' : 'Nothing logged this week yet.', 90, 640, 40, 500, 'rgba(255,255,255,.85)');
    rows.forEach((r, i) => {
        const y = 620 + i * 160, col = getCategoryColor(r.key) || '#fff';
        const pct = r.plan > 0.01 ? Math.round(100 * Math.min(r.done / r.plan, 1)) : null;
        x.fillStyle = col; mwRR(x, 90, y - 34, 30, 30, 8); x.fill();
        const nm = MW.priv ? (es ? `Categoría ${i + 1}` : `Category ${i + 1}`) : r.name.charAt(0).toUpperCase() + r.name.slice(1);
        const right = pct == null ? (MW.priv ? (es ? 'extra' : 'extra') : `${mwFmtH(r.done)} · extra`) : (MW.priv ? `${pct}%` : `${mwFmtH(r.done)} · ${pct}%`);
        x.font = `500 38px ${MW_FONT}`; const rw = x.measureText(right).width;
        mwText(x, nm, 140, y - 6, 42, 700, '#fff', 'left', 850 - rw - 60); mwText(x, right, 990, y - 6, 38, 500, 'rgba(255,255,255,.9)', 'right');
        x.fillStyle = 'rgba(255,255,255,.15)'; mwRR(x, 90, y + 22, 900, 34, 17); x.fill();
        const w = 900 * (pct == null ? r.done / maxDone : pct / 100);
        if (w > 1) { x.fillStyle = col; x.globalAlpha = .95; mwRR(x, 90, y + 22, Math.max(w, 34), 34, 17); x.fill(); x.globalAlpha = 1; }
    });
    const pills = [];
    if (st.fStart >= 0 && st.fMax > 0) pills.push(`${es ? 'Mejor foco' : 'Top focus'}: ${st.fStart}:00–${st.fStart + 3}:00`);
    if (st.longest > 0) pills.push(`${es ? 'Sesión más larga' : 'Longest session'}: ${mwFmtH(st.longest)}`);
    let py = 620 + Math.max(rows.length, 1) * 160 + 40;
    pills.forEach(p => { x.font = `500 34px ${MW_FONT}`; const w = x.measureText(p).width + 60; x.fillStyle = 'rgba(255,255,255,.16)'; mwRR(x, 90, py, w, 70, 35); x.fill(); mwText(x, p, 120, py + 47, 34, 500); py += 90; });
    mwFooter(x, es); return c;
}
function mwCard3(st, sun, streak) {
    const es = mwEs(), bd = mwBadges(st);
    const [c, x] = mwCanvas(x => { const g = x.createLinearGradient(0, 0, 700, 1920); g.addColorStop(0, '#1a1a1a'); g.addColorStop(1, '#3a2a10'); return g; });
    mwHeader(x, sun, es);
    mwText(x, es ? 'Insignias' : 'New badges', 90, 380, 74, 800); mwText(x, es ? 'de la semana 🏅' : 'this week 🏅', 90, 470, 74, 800);
    const cells = bd.length ? bd : [['🌱', es ? '¡Sigue así!' : 'Keep going!', es ? 'planea y cumple para ganar' : 'plan & do to earn badges']];
    cells.forEach((b, i) => {
        const bx = 90 + (i % 2) * 460, by = 560 + Math.floor(i / 2) * 400;
        x.fillStyle = 'rgba(255,255,255,.07)'; mwRR(x, bx, by, 440, 370, 40); x.fill();
        x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; x.stroke();
        mwText(x, b[0], bx + 220, by + 150, 100, 400, '#fff', 'center');
        mwText(x, b[1], bx + 220, by + 240, 40, 800, '#fff', 'center', 400);
        mwText(x, b[2], bx + 220, by + 295, 30, 400, 'rgba(255,255,255,.7)', 'center', 400);
    });
    const sy = 560 + Math.ceil(cells.length / 2) * 400 + 20;
    x.fillStyle = 'rgba(245,200,76,.15)'; mwRR(x, 90, sy, 900, 210, 40); x.fill(); x.strokeStyle = 'rgba(245,200,76,.45)'; x.lineWidth = 2; x.stroke();
    mwText(x, '🔥', 160, sy + 135, 90, 400, '#fff', 'center');
    mwText(x, streak ? (es ? `Racha de ${streak} semana${streak === 1 ? '' : 's'}` : `${streak}-week streak`) : (es ? 'Empieza tu racha' : 'Start your streak'), 250, sy + 95, 48, 800, '#f5c84c');
    mwText(x, es ? 'semanas seguidas cumpliendo ≥70% del plan' : 'weeks in a row keeping ≥70% of my plan', 250, sy + 150, 30, 400, 'rgba(255,255,255,.8)', 'left', 710);
    mwFooter(x, es); return c;
}
// ---------- overlay ----------
function openMyWeek(off) {
    if (typeof off === 'number') MW.off = off;
    let ov = document.getElementById('mw-overlay');
    if (!ov) {
        ov = document.createElement('div'); ov.id = 'mw-overlay'; ov.className = 'mw-overlay';
        ov.addEventListener('click', e => { if (e.target === ov) closeMyWeek(); });
        document.body.appendChild(ov);
    }
    const es = mwEs(), sun = mwSunday(MW.off), st = mwStats(sun);
    const prevS = mwStats(mwSunday(MW.off - 1)).score, streak = mwStreak(MW.off);
    MW.canv = [mwCard1(st, sun, prevS, streak), mwCard2(st, sun), mwCard3(st, sun, streak)];
    const label = MW.off === 0 ? (es ? 'Esta semana (hasta hoy)' : 'This week (so far)') : MW.off === -1 ? (es ? 'Semana pasada' : 'Last week') : mwRange(sun);
    ov.innerHTML = `<div class="mw-box" role="dialog" aria-label="${es ? 'Mi semana' : 'My week'}">
        <div class="mw-top"><b>🏆 ${es ? 'Mi semana' : 'My week'}</b>
          <div class="mw-nav"><button type="button" data-a="prev">‹</button><span>${label}</span><button type="button" data-a="next" ${MW.off >= 0 ? 'disabled' : ''}>›</button></div>
          <button type="button" class="mw-x" data-a="close" aria-label="Close">✕</button></div>
        <div class="mw-cards">${MW.canv.map((c, i) => `<figure class="mw-card"><img alt="card ${i + 1}" src="${c.toDataURL('image/png')}"><button type="button" class="mw-one" data-a="one" data-i="${i}">${es ? 'Compartir esta' : 'Share this one'}</button></figure>`).join('')}</div>
        <div class="mw-bottom"><label class="mw-priv"><input type="checkbox" ${MW.priv ? 'checked' : ''} data-a="priv"> ${es ? 'Ocultar nombres y horas' : 'Hide names and hours'}</label>
          <button type="button" class="mw-share" data-a="all">⬆ ${es ? 'Compartir las 3' : 'Share all 3'}</button></div>
        <div class="mw-note">${es ? '“Palabra cumplida” = de las horas que planeaste, cuántas hiciste (hacer más de lo planeado cuenta 100%).' : '“Kept my word” = of the hours you planned, how many you did (doing more than planned counts as 100%).'}</div></div>`;
    ov.style.display = 'flex';
    ov.querySelectorAll('[data-a]').forEach(el => el.addEventListener(el.type === 'checkbox' ? 'change' : 'click', e => {
        const a = el.dataset.a;
        if (a === 'close') closeMyWeek();
        else if (a === 'prev') openMyWeek(MW.off - 1);
        else if (a === 'next' && MW.off < 0) openMyWeek(MW.off + 1);
        else if (a === 'priv') { MW.priv = el.checked; openMyWeek(); }
        else if (a === 'one') shareMyWeek([+el.dataset.i]);
        else if (a === 'all') shareMyWeek([0, 1, 2]);
    }));
}
function closeMyWeek() { const ov = document.getElementById('mw-overlay'); if (ov) ov.style.display = 'none'; }
async function shareMyWeek(idx) {
    const es = mwEs();
    const files = await Promise.all(idx.map(i => new Promise(res => MW.canv[i].toBlob(b => res(new File([b], `nabu-my-week-${i + 1}.png`, { type: 'image/png' })), 'image/png'))));
    try {
        if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title: es ? 'Mi semana en NABU' : 'My week on NABU', text: 'nabuapp.online' }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    files.forEach((f, n) => setTimeout(() => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }, n * 400));
    if (typeof showSaveToast === 'function') showSaveToast(es ? '⬇ Imágenes guardadas' : '⬇ Images saved', false);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMyWeek(); });

// #204 Kanban on the phone: a tap anywhere outside the category list (and its
// field) closes it, so it never gets stuck covering the Notes box.
document.addEventListener('pointerdown', e => {
    if (!catPick.input || !catPick.el || catPick.el.style.display === 'none') return;
    if (catPick.el.contains(e.target) || e.target === catPick.input) return;
    closeCatPicker();
}, true);
// Enter in the Kanban add form adds the card (category field: picks first, then adds on 2nd Enter)
document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !e.target) return;
    if (e.target.id === 'board-add-name') { e.preventDefault(); addBoardItem(); document.getElementById('board-add-category')?.focus(); }
});

// #208 Like Google Calendar: while the "add" popup is open, the new activity
// is already drawn on the calendar where you double-clicked, and it follows
// what you type (category/color, description, start time and length).
// Only a preview - nothing is saved until you press Add.
const QAP = { el: null };
function removeQuickAddPreview() { if (QAP.el) { QAP.el.remove(); QAP.el = null; } document.getElementById('quick-add-modal')?.classList.remove('qa-has-preview'); }
function showQuickAddPreview(clickEvent, dateKey) {
    removeQuickAddPreview();
    const col = clickEvent && clickEvent.target && clickEvent.target.closest ? clickEvent.target.closest('.matrix-day-col') : null;
    if (!col || (col.dataset.date && col.dataset.date !== dateKey)) return;
    const el = document.createElement('div');
    el.innerHTML = '<div class="visual-block-title"></div><div class="qa-p-name" style="font-size:0.65rem; line-height:1.1;"></div><div class="visual-block-time"></div>';
    col.appendChild(el); QAP.el = el;
    updateQuickAddPreview();
    // put the popup NEXT TO the new block (not on top of it) and don't dim the calendar
    const modal = document.getElementById('quick-add-modal'), box = document.getElementById('quick-add-modal-content');
    if (modal) modal.classList.add('qa-has-preview');
    if (box && window.innerWidth > 768) {
        const cr = col.getBoundingClientRect(), pr = el.getBoundingClientRect(), br = box.getBoundingClientRect(), m = 10;
        let x = (window.innerWidth - cr.right - 12 >= br.width + m) ? cr.right + 12 : cr.left - br.width - 12;
        x = Math.max(m, Math.min(x, window.innerWidth - br.width - m));
        const y = Math.max(m, Math.min(pr.top - 20, window.innerHeight - br.height - m));
        box.style.left = x + 'px'; box.style.top = y + 'px';
    }
}
function updateQuickAddPreview() {
    const el = QAP.el; if (!el || !quickAddSlotInfo || quickAddSlotInfo.mode !== 'add') return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const v = id => (document.getElementById(id)?.value || '');
    const cat = v('modal-category-name').trim(), name = v('modal-activity-name').trim();
    const [sh, sm] = (v('modal-start-time') || '09:00').split(':').map(Number);
    let start = sh * 60 + (sm || 0), end;
    if (typeof modalTimeMode !== 'undefined' && modalTimeMode === 'hours') end = start + Math.round((parseFloat(v('modal-duration-hours')) || 1) * 60);
    else { const [eh, em] = (v('modal-end-time') || '10:00').split(':').map(Number); end = eh * 60 + (em || 0); }
    end = Math.min(Math.max(end, start + 15), 1439);
    const f = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const col = cat ? getCategoryColor(cat.toLowerCase()) : '#8e8e93';
    el.className = `visual-block ${modalEntryType === 'projected' ? 'projected' : 'actual'} qa-preview`;
    el.style.top = (start / 60 * 40) + 'px'; el.style.height = ((end - start) / 60 * 40) + 'px';
    el.style.backgroundColor = col; el.style.setProperty('--block-color', col); el.style.setProperty('--bk', col);
    el.querySelector('.visual-block-title').textContent = cat || (es ? '(Sin título)' : '(No title)');
    el.querySelector('.qa-p-name').textContent = name;
    el.querySelector('.visual-block-time').textContent = `${f(start)} to ${f(end)}`;
}
['input', 'change', 'click'].forEach(ev => document.addEventListener(ev, e => {
    if (QAP.el && e.target && e.target.closest && (e.target.closest('#quick-add-modal') || e.target.closest('#cat-picker'))) setTimeout(updateQuickAddPreview, 0);
}, true));

// #209 Mini month calendar in the laptop side menu (like Google Calendar).
// Each day is tinted by how many hours you logged (hover shows the exact
// number); today is circled and the week shown in Plan is highlighted.
// Tap a day: the Plan calendar jumps to that week (Summary stays on Summary).
function railCalShift(n) { currentDate.setMonth(currentDate.getMonth() + n); renderCalendar(); }
function railCalPick(k) {
    selectedDateStr = k;
    const [y, m] = k.split('-').map(Number); currentDate = new Date(y, m - 1, 1);
    if (betaRailSection !== 'log' && betaRailSection !== 'plan') betaRailGo('plan');
    refreshApp();
}
function renderRailCal() {
    const el = document.getElementById('rail-cal'); if (!el) return;
    const es = typeof currentLang !== 'undefined' && currentLang === 'es';
    const y = currentDate.getFullYear(), mo = currentDate.getMonth();
    const name = t(`months.${mo}`);
    const W = es ? ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'] : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const first = new Date(y, mo, 1), start = new Date(first); start.setDate(1 - first.getDay());
    const todayK = formatDateKey(new Date());
    const sel = (selectedDateStr || todayK).split('-').map(Number), selD = new Date(sel[0], sel[1] - 1, sel[2]);
    const wk0 = new Date(selD); wk0.setDate(selD.getDate() - selD.getDay()); const wkA = formatDateKey(wk0); const wk1 = new Date(wk0); wk1.setDate(wk0.getDate() + 6); const wkB = formatDateKey(wk1);
    let cells = '';
    const d = new Date(start);
    for (let i = 0; i < 42; i++) {
        const k = formatDateKey(d);
        const hrs = (timeData[k] || []).filter(b => (b.type || 'actual') === 'actual').reduce((s, b) => s + countedHours(b), 0);
        const lvl = hrs <= 0 ? 0 : hrs < 2 ? 1 : hrs < 4 ? 2 : hrs < 6 ? 3 : 4;
        const cls = ['rc-d', d.getMonth() !== mo ? 'rc-out' : '', k === todayK ? 'rc-today' : '', k === selectedDateStr ? 'rc-sel' : '', k >= wkA && k <= wkB ? 'rc-wk' : '', lvl ? 'rc-l' + lvl : ''].filter(Boolean).join(' ');
        const tip = `${d.getDate()} ${name.slice(0, 3)}${hrs > 0 ? ' · ' + Number(hrs.toFixed(1)) + ' h' : ''}`;
        cells += `<button type="button" class="${cls}" title="${tip}" onclick="railCalPick('${k}')"><span>${d.getDate()}</span>${hrs > 0 ? `<small>${Number(hrs.toFixed(1))}h</small>` : ''}</button>`;
        d.setDate(d.getDate() + 1);
        if (i === 34 && d.getMonth() !== mo) break; // 5 rows are enough this month
    }
    el.innerHTML = `<div class="rc-head"><button type="button" class="rc-arr" onclick="railCalShift(-1)" aria-label="Previous month">◀</button><b>${name.charAt(0).toUpperCase() + name.slice(1)} ${y}</b><button type="button" class="rc-arr" onclick="railCalShift(1)" aria-label="Next month">▶</button></div>
        <div class="rc-grid">${W.map(w => `<i>${w}</i>`).join('')}${cells}</div>`;
}

// ===================================================================
// #214 STUDY MAPS - diagrams for studying (like Cacoo, made simpler).
// Its own page (side menu on the laptop, ☰ menu on the phone).
// Boxes, arrows (with labels), text, groups, colors, zoom/pan, undo.
//   Double-click empty space = new box · double-click a box = edit
//   drag the small dot on a selected box onto another box = arrow
//   Tab on a selected box = new connected box (fast mind maps)
//   Delete = remove · Ctrl+Z / Ctrl+Shift+Z = undo / redo
//   scroll = move around · Ctrl+scroll or pinch = zoom
// Saved like Kanban (automatically, a moment after each change) and
// synced to your account (studyMaps).
// ===================================================================
const MP = { id: null, tool: 'select', sel: null, drag: null, undo: {}, redo: {}, edit: null, ptrs: new Map(), pinch: null };
const MP_COLORS = ['plain', 'yellow', 'blue', 'purple', 'green', 'red', 'dark'];
function mpEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
function mpId(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function mpCur() { return studyMaps.find(m => m.id === MP.id) || null; }
function mpEsc(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function mpUnion(local, cloud) { // keep the newer copy of each map; maps only on this device are kept
    const out = new Map(); (cloud || []).forEach(m => out.set(m.id, m));
    (local || []).forEach(m => { const c = out.get(m.id); if (!c || (m.updated || 0) > (c.updated || 0)) out.set(m.id, m); });
    return [...out.values()];
}
let mpSaveTimer = null;
function mpSave() {
    clearTimeout(mpSaveTimer);
    mpSaveTimer = setTimeout(() => {
        try { localStorage.setItem('studyMaps', JSON.stringify(studyMaps)); } catch (e) { console.error('Could not save maps locally', e); }
        if (typeof queueCloudSync === 'function') queueCloudSync();
    }, 400);
}
function mpBefore() { // snapshot for undo, call BEFORE changing the map
    const m = mpCur(); if (!m) return;
    (MP.undo[m.id] = MP.undo[m.id] || []).push(JSON.stringify({ nodes: m.nodes, edges: m.edges }));
    if (MP.undo[m.id].length > 60) MP.undo[m.id].shift();
    MP.redo[m.id] = [];
}
function mpChanged() {
    const m = mpCur(); if (m) m.updated = Date.now(); mpSave(); MP.sig = JSON.stringify(studyMaps);
    const it = m && document.querySelector(`#maps-app .mp-item[data-id="${m.id}"] span`);
    if (it) it.textContent = `${m.nodes.filter(n => n.kind !== 'group').length} ${mpEs() ? 'elementos' : 'items'}${m.category ? ' · ' + m.category : ''}`;
}
function mpUndo(redo) {
    const m = mpCur(); if (!m) return;
    const from = (redo ? MP.redo : MP.undo)[m.id] || [], to = ((redo ? MP.undo : MP.redo)[m.id] = (redo ? MP.undo : MP.redo)[m.id] || []);
    if (!from.length) return;
    to.push(JSON.stringify({ nodes: m.nodes, edges: m.edges }));
    const st = JSON.parse(from.pop()); m.nodes = st.nodes; m.edges = st.edges; MP.sel = null;
    mpChanged(); mpRender();
}
// #217 full screen (laptop): the app's side menu shrinks to icons and the
// map takes the whole window. Remembered; only applies on the Maps page.
MP.lbarHidden = (() => { try { return !!localStorage.getItem('mpToolsHidden'); } catch (_) { return false; } })();
function mpIsFull() { return document.documentElement.classList.contains('mp-full'); }
function mpSetFull(on) {
    document.documentElement.classList.toggle('mp-full', !!on);
    try { localStorage.setItem('mpFull', on ? '1' : ''); } catch (_) {}
    const cv = document.querySelector('#maps-app .mp-canvas'), m = mpCur();
    const keep = cv && m ? { w: cv.clientWidth, h: cv.clientHeight } : null;
    mpRender();
    // keep the same spot in the middle of the screen
    const cv2 = document.querySelector('#maps-app .mp-canvas');
    if (keep && cv2 && m) { m.view.x += (cv2.clientWidth - keep.w) / 2; m.view.y += (cv2.clientHeight - keep.h) / 2; mpApplyView(); }
    window.dispatchEvent(new Event('resize'));
}
try { if (localStorage.getItem('mpFull')) document.documentElement.classList.add('mp-full'); } catch (_) {}
// #218 right panel listing your maps with a small preview (like Cacoo's Sheets)
MP.sheets = (() => { try { return !!localStorage.getItem('mpSheetsOpen'); } catch (_) { return false; } })();
function mpPanels(app) {
    try { localStorage.setItem('mpSheetsOpen', MP.sheets ? '1' : ''); } catch (_) {}
    app.querySelector('.mp-nav').hidden = !MP.nav; app.querySelector('.mp-sheets').hidden = !MP.sheets;
    app.querySelector('[data-act="nav"].mp-ibtn')?.classList.toggle('on', !!MP.nav);
    app.querySelector('[data-act="sheets"].mp-ibtn')?.classList.toggle('on', !!MP.sheets);
}
function mpThumb(m) { // tiny drawing of the map: gray = images, colored = boxes, dark lines = text
    const ns = (m.nodes || []).filter(n => n.x != null); if (!ns.length) return '';
    const hOf = n => n.kind === 'image' ? n.w * (n.ratio || .6) : n.kind === 'group' ? (n.h || 200) : n.kind === 'text' ? (n.hl ? 34 : 22) : n.kind === 'sticky' ? 110 : 50;
    const x0 = Math.min(...ns.map(n => n.x)), y0 = Math.min(...ns.map(n => n.y)), x1 = Math.max(...ns.map(n => n.x + n.w)), y1 = Math.max(...ns.map(n => n.y + hOf(n)));
    const W = 240, H = 120, k = Math.min((W - 16) / (x1 - x0 || 1), (H - 16) / (y1 - y0 || 1)), ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
    const fill = { yellow: '#f5c84c', blue: '#5b8def', purple: '#b06ad9', green: '#34a853', red: '#e5484d', dark: '#3d5a4c' };
    const r = n => { const x = ox + (n.x - x0) * k, y = oy + (n.y - y0) * k, w = Math.max(1, n.w * k), h = Math.max(1, hOf(n) * k);
        if (n.kind === 'image') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dcdcdc"/>`;
        if (n.kind === 'group') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#bbb" stroke-dasharray="2 2"/>`;
        if (n.kind === 'text') return `<rect x="${x}" y="${y}" width="${Math.min(w, String(n.text || '').length * (n.hl ? 14 : 7) * k + 2)}" height="${Math.max(1.5, h * .45)}" fill="${fill[n.color] || '#555'}" rx="1"/>`;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill[n.color] ? fill[n.color] + '33' : '#fff'}" stroke="${fill[n.color] || '#bbb'}" stroke-width=".8" rx="2"/>`; };
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${ns.map(r).join('')}</svg>`;
}
function mpActive() { const s = document.getElementById('maps-section'); return !!(s && s.offsetParent && mpCur()); }
function mpRefreshIfShown() { // after data loads/syncs: redraw, unless you're in the middle of editing or dragging
    const s = document.getElementById('maps-section'); if (!s || !s.offsetParent || MP.edit || MP.drag) return;
    const sig = JSON.stringify(studyMaps); if (sig === MP.sig && document.querySelector('#maps-app .mp-side')) return; // nothing new
    const cv = document.querySelector('#maps-app .mp-canvas'), had = cv && document.activeElement === cv;
    mpRender(); if (had) document.querySelector('#maps-app .mp-canvas')?.focus({ preventScroll: true });
}
function goMapsPage() {
    if (document.documentElement.classList.contains('beta-rail') && !(typeof isMobileNavViewport === 'function' && isMobileNavViewport())) betaRailGo('maps');
    else setMobileSection('maps');
    mpRender();
}
function mpNewMap() {
    const es = mpEs();
    MP.mapsOpen = false;
    const m = { id: mpId('map_'), name: es ? 'Mapa sin título' : 'Untitled map', bg: 'dots', category: '', nodes: [], edges: [], view: { x: 60, y: 60, z: 1 }, created: Date.now(), updated: Date.now() };
    studyMaps.unshift(m); MP.id = m.id; MP.sel = null; mpSave(); mpRender();
    setTimeout(() => { const t = document.querySelector('#maps-app .mp-name'); if (t) { t.focus({ preventScroll: true }); t.select(); } }, 30);
}
function mpDeleteMap(id) {
    const m = studyMaps.find(x => x.id === id); if (!m) return;
    if (!confirm((mpEs() ? '¿Eliminar el mapa "' : 'Delete the map "') + m.name + '"?')) return;
    studyMaps = studyMaps.filter(x => x.id !== id); if (MP.id === id) MP.id = studyMaps[0] ? studyMaps[0].id : null;
    mpSave(); mpRender();
}
// ---------- rendering ----------
function mpRender() {
    const app = document.getElementById('maps-app'); if (!app) return;
    MP.sig = JSON.stringify(studyMaps);
    const es = mpEs();
    if (!MP.id || !mpCur()) MP.id = studyMaps[0] ? studyMaps[0].id : null;
    const m = mpCur();
    if (m && m.nodes.some(n => n.live && n.id !== CP.nodeId)) { m.nodes = m.nodes.filter(n => !n.live || n.id === CP.nodeId); mpSave(); } // #219 a live sheet left from an earlier session
    // #216 laid out like Cacoo: tools down the left, undo/zoom bottom-right,
    // titles panel (like Word's navigation pane) on the right.
    const ic = {
        select: '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/></svg>',
        title: '<svg viewBox="0 0 24 24"><path d="M5 5v14M15 5v14M5 12h10M19 9l2-1v11"/></svg>',
        text: '<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
        box: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/></svg>',
        sticky: '<svg viewBox="0 0 24 24"><path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/></svg>',
        arrow: '<svg viewBox="0 0 24 24"><path d="M4 20L20 4M11 4h9v9"/></svg>',
        group: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke-dasharray="3 2.5"/></svg>',
        image: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 16l-5-5-9 8.5"/></svg>',
        del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
        undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
        redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
        fit: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
        nav: '<svg viewBox="0 0 24 24"><path d="M4 6h16M8 12h12M8 18h12M4 12h.01M4 18h.01"/></svg>',
        full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
        unfull: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
        tools: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
        toolsOpen: '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z"/><path d="M17 17l3 3"/></svg>',
        cam: '<svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></svg>',
        sheets: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="13" height="15" rx="2"/><path d="M8 5V3.5h11a1.5 1.5 0 0 1 1.5 1.5v12H16.5"/></svg>',
        bg: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1"/><circle cx="12" cy="6" r="1"/><circle cx="18" cy="6" r="1"/><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/><circle cx="6" cy="18" r="1"/><circle cx="12" cy="18" r="1"/><circle cx="18" cy="18" r="1"/></svg>'
    };
    const tool = (t, lb, key) => `<button type="button" class="mp-tool${MP.tool === t ? ' on' : ''}" data-tool="${t}" title="${lb} (${key})">${ic[t]}</button>`;
    const list = studyMaps.map(x => `<div class="mp-item${x.id === MP.id ? ' on' : ''}" data-id="${x.id}"><b>${mpEsc(x.name)}</b><span>${x.nodes.filter(n => n.kind !== 'group').length} ${es ? 'elementos' : 'items'}${x.category ? ' · ' + mpEsc(x.category) : ''}</span><button type="button" class="mp-del" data-del="${x.id}" title="${es ? 'Eliminar' : 'Delete'}">✕</button></div>`).join('');
    app.innerHTML = m ? `
      <div class="mp-top">
        <button type="button" class="mp-crumb" data-act="maps">${es ? 'Mapas' : 'Maps'} <span>▾</span></button><span class="mp-slash">/</span>
        <input class="mp-name" value="${mpEsc(m.name)}" aria-label="Map name">
        <input class="mp-cat category-combo-input" value="${mpEsc(m.category || '')}" placeholder="${es ? 'Categoría' : 'Category'}" autocomplete="off">
        <div class="mp-topr">
          <button type="button" class="mp-ibtn${m.bg === 'white' ? '' : ' on'}" data-act="bg" title="${es ? 'Fondo con puntos / blanco' : 'Dotted / white background'}">${ic.bg}</button>
          <button type="button" class="mp-ibtn mp-fullbtn${mpIsFull() ? ' on' : ''}" data-act="full" title="${mpIsFull() ? (es ? 'Salir de pantalla completa' : 'Exit full screen') : (es ? 'Pantalla completa' : 'Full screen')}">${mpIsFull() ? ic.unfull : ic.full}</button>
          <button type="button" class="mp-ibtn${MP.sheets ? ' on' : ''}" data-act="sheets" title="${es ? 'Mis mapas' : 'My maps'}">${ic.sheets}</button>
          <button type="button" class="mp-ibtn${MP.nav ? ' on' : ''}" data-act="nav" title="${es ? 'Títulos (navegación)' : 'Titles (navigation)'}">${ic.nav}</button>
        </div>
        <div class="mp-maps"${MP.mapsOpen ? '' : ' hidden'}><div class="mp-list">${list}</div><button type="button" class="mp-new" data-act="new">+ ${es ? 'Nuevo mapa' : 'New map'}</button></div>
      </div>
      <div class="mp-wrap">
        <div class="mp-canvas${m.bg === 'white' ? ' white' : ''}" tabindex="0"><div class="mp-stage"><svg class="mp-edges"><defs><marker id="mp-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#8e8e93"/></marker><marker id="mp-arrow-sel" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#3d5a4c"/></marker></defs></svg></div>
          ${m.nodes.length ? '' : `<div class="mp-hint">${es ? 'Pega capturas con <b>Ctrl/Cmd+V</b> · doble clic para una caja<br>La herramienta <b>Título</b> crea títulos que aparecen en la navegación' : 'Paste screenshots with <b>Ctrl/Cmd+V</b> · double-click for a box<br>The <b>Title</b> tool adds titles that show up in the navigation'}</div>`}
        </div>
        <button type="button" class="mp-lbar-open" data-act="tools" title="${es ? 'Mostrar herramientas' : 'Show tools'}"${MP.lbarHidden ? '' : ' hidden'}>${ic.toolsOpen}</button>
        <div class="mp-lbar"${MP.lbarHidden ? ' hidden' : ''}>
          ${tool('select', es ? 'Seleccionar' : 'Select', 'V')}${tool('title', es ? 'Título (aparece en la navegación)' : 'Title (shows in navigation)', 'H')}${tool('text', es ? 'Texto' : 'Text', 'T')}${tool('box', es ? 'Caja' : 'Box', 'B')}${tool('sticky', es ? 'Nota adhesiva' : 'Sticky note', 'S')}${tool('arrow', es ? 'Flecha (arrastra de una caja a otra)' : 'Arrow (drag from one box to another)', 'A')}${tool('group', es ? 'Grupo' : 'Group', 'G')}
          <button type="button" class="mp-tool" data-act="img" title="${es ? 'Imagen (o pega con Ctrl/Cmd+V)' : 'Image (or paste with Ctrl/Cmd+V)'}">${ic.image}</button>
          <button type="button" class="mp-tool mp-campen-btn" data-act="campen" title="${es ? 'Cámara de escritorio: tu teléfono mira tu hoja y tomas fotos desde aquí' : 'Desk camera: your phone watches your paper, you take pictures from here'}">${ic.cam}</button>
          <i class="mp-lsep"></i>
          <button type="button" class="mp-tool" data-act="delete" title="${es ? 'Eliminar selección' : 'Delete selection'} (Del)">${ic.del}</button>
          <button type="button" class="mp-tool mp-lbar-close" data-act="tools" title="${es ? 'Ocultar herramientas' : 'Hide tools'}">${ic.tools}</button>
        </div>
        <div class="mp-ctx" hidden>
          <span class="mp-ctx-h"><button type="button" data-hl="1">${es ? 'Título' : 'Title'}</button><button type="button" data-hl="2">${es ? 'Subtítulo' : 'Subtitle'}</button><button type="button" data-hl="0">${es ? 'Normal' : 'Normal'}</button><i class="mp-lsep v"></i></span>
          ${MP_COLORS.map(c => `<button type="button" class="mp-sw mp-c-${c}" data-color="${c}" title="${c}"></button>`).join('')}
        </div>
        <div class="mp-br">
          <div class="mp-grp"><button type="button" data-act="undo" title="${es ? 'Deshacer' : 'Undo'} (Ctrl+Z)">${ic.undo}</button><button type="button" data-act="redo" title="${es ? 'Rehacer' : 'Redo'} (Ctrl+Shift+Z)">${ic.redo}</button></div>
          <div class="mp-grp"><button type="button" data-act="zout" title="Zoom out">−</button><span class="mp-zl">${Math.round((m.view?.z || 1) * 100)}%</span><button type="button" data-act="zin" title="Zoom in">+</button></div>
          <div class="mp-grp"><button type="button" data-act="fit" title="${es ? 'Ver todo' : 'Fit to screen'}">${ic.fit}</button></div>
        </div>
        <div class="mp-sheets"${MP.sheets ? '' : ' hidden'}>
          <div class="mp-sh-top"><b>${es ? 'Mapas' : 'Maps'} (${studyMaps.length})</b><button type="button" class="mp-sh-x" data-act="sheets" title="${es ? 'Cerrar' : 'Close'}">✕</button></div>
          <button type="button" class="mp-sh-add" data-act="new">+ ${es ? 'Nuevo mapa' : 'Add map'}</button>
          <div class="mp-sh-list">${studyMaps.map(x => `<div class="mp-sh${x.id === MP.id ? ' on' : ''}" data-id="${x.id}"><div class="mp-sh-pv">${mpThumb(x)}</div><div class="mp-sh-ft"><b>${mpEsc(x.name)}</b><span>${x.nodes.filter(n => n.kind !== 'group').length}</span></div><button type="button" class="mp-del" data-del="${x.id}" title="${es ? 'Eliminar' : 'Delete'}">✕</button></div>`).join('')}</div>
        </div>
        <div class="mp-nav"${MP.nav ? '' : ' hidden'}><div class="mp-nav-h">${es ? 'Navegación' : 'Navigation'}</div><div class="mp-nav-list"></div></div>
        <input type="file" accept="image/*" multiple class="mp-file" hidden>
      </div>` : `<div class="mp-empty"><h3>${es ? 'Mapas para estudiar' : 'Study maps'}</h3><p>${es ? 'Pega capturas, dibuja cajas y flechas para entender un tema, comparar opciones o planear un proyecto.' : 'Paste screenshots, draw boxes and arrows to understand a topic, compare options or plan a project.'}</p><button type="button" class="mp-new big" data-act="new">+ ${es ? 'Crear mi primer mapa' : 'Create my first map'}</button></div>`;
    mpBindChrome(app);
    if (m) { mpDrawNodes(); mpApplyView(); }
    if (typeof dcMount === 'function') dcMount();
}
// Titles panel + the color/heading bar for the selected item
function mpTitles(m) {
    return m.nodes.filter(n => n.kind === 'text' && n.hl && String(n.text || '').trim()).sort((a, b) => (a.y - b.y) || (a.x - b.x));
}
function mpAfterDraw() {
    const m = mpCur(); if (!m) return;
    const nav = document.querySelector('#maps-app .mp-nav-list');
    if (nav) {
        const ts = mpTitles(m);
        nav.innerHTML = ts.length ? ts.map(n => `<button type="button" class="mp-nav-i h${n.hl}" data-go="${n.id}">${mpEsc(String(n.text).split('\n')[0])}</button>`).join('')
            : `<p class="mp-nav-empty">${mpEs() ? 'Usa la herramienta <b>Título</b> (H) para crear títulos. Aparecerán aquí y podrás saltar a ellos.' : 'Use the <b>Title</b> tool (H) to add titles. They show up here so you can jump to them.'}</p>`;
    }
    const ctx = document.querySelector('#maps-app .mp-ctx');
    if (ctx) {
        const n = MP.sel && MP.sel.type === 'node' && m.nodes.find(x => x.id === MP.sel.id);
        ctx.hidden = !n || n.kind === 'image';
        const h = ctx.querySelector('.mp-ctx-h'); if (h) h.style.display = n && n.kind === 'text' ? '' : 'none';
        if (n) { ctx.querySelectorAll('[data-hl]').forEach(b => b.classList.toggle('on', +b.dataset.hl === (n.hl || 0))); ctx.querySelectorAll('.mp-sw').forEach(b => b.classList.toggle('on', b.dataset.color === (n.color || 'plain'))); }
    }
}
function mpGoTo(id) { // jump to a title, like clicking a heading in Word's navigation pane
    const m = mpCur(), n = m && m.nodes.find(x => x.id === id), cv = document.querySelector('#maps-app .mp-canvas'), st = document.querySelector('#maps-app .mp-stage'); if (!n || !cv) return;
    const v = m.view, z = v.z < 0.6 ? 1 : v.z, r = mpRect(n);
    m.view = { z, x: Math.round(cv.clientWidth / 2 - (r.x + r.w / 2) * z), y: Math.round(70 - r.y * z) };
    if (st) { st.style.transition = 'transform .35s ease'; setTimeout(() => { st.style.transition = ''; }, 380); }
    MP.sel = { type: 'node', id: n.id }; mpDrawNodes(); mpApplyView(); mpSave();
}
function mpApplyView() {
    const m = mpCur(), st = document.querySelector('#maps-app .mp-stage'); if (!m || !st) return;
    const v = m.view = m.view || { x: 60, y: 60, z: 1 };
    st.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.z})`;
    const zl = document.querySelector('#maps-app .mp-zl'); if (zl) zl.textContent = Math.round(v.z * 100) + '%';
    const cv = document.querySelector('#maps-app .mp-canvas'); if (cv) { cv.style.backgroundSize = `${20 * v.z}px ${20 * v.z}px`; cv.style.backgroundPosition = `${v.x}px ${v.y}px`; }
}
function mpNodeHtml(n) {
    const sel = MP.sel && MP.sel.type === 'node' && MP.sel.id === n.id;
    const lines = String(n.text || '').split('\n'), title = lines.shift() || '', rest = lines.join('\n');
    const inner = n.kind === 'image' && n.live && !CP.lastPng ? `<div class="cp-qrbox"><div class="cp-qr">${CP.qrSvg || ''}</div><b>${mpEs() ? 'Escanea con la cámara de tu teléfono' : 'Scan with your phone camera'}</b><span>${mpEs() ? 'o en el teléfono: Mapas → 📷 → código' : 'or on the phone: Maps → 📷 → code'} <b>${mpEsc(CP.code || '')}</b></span></div><div class="cp-live-badge">● ${mpEs() ? 'Esperando el teléfono' : 'Waiting for phone'}</div>`
        : n.kind === 'image' && n.live ? `<img class="cp-live-img" src="${CP.lastPng || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='}" alt="" draggable="false"><div class="cp-live-badge">● ${mpEs() ? 'En vivo' : 'Live'} · ${mpEs() ? 'código' : 'code'} <b>${mpEsc(CP.code || '')}</b></div>`
        : n.kind === 'image' ? `<img src="${mpEsc(n.src)}" alt="" draggable="false" onload="mpDrawEdges()">`
        : n.kind === 'group' ? `<div class="mp-glabel">${mpEsc(title) || '&nbsp;'}</div>`
        : n.kind === 'text' ? `<div class="mp-ttext">${mpEsc(n.text || '') || '&nbsp;'}</div>`
        : `<b>${mpEsc(title) || '&nbsp;'}</b>${rest ? `<small>${mpEsc(rest)}</small>` : ''}`;
    return `<div class="mp-node mp-${n.kind}${n.kind === 'sticky' ? ' mp-box' : ''}${n.hl ? ' mp-h' + n.hl : ''}${n.live ? ' live' : ''}${n.ink ? ' mp-ink' : ''} mp-c-${n.color || 'plain'}${sel ? ' sel' : ''}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px;width:${n.w}px;${n.kind === 'group' ? `height:${n.h}px;` : ''}">${inner}${sel ? `<i class="mp-rs" data-rs="1"></i>${n.kind !== 'group' ? '<i class="mp-link" data-link="1" title="Drag onto another box"></i>' : ''}` : ''}</div>`;
}
function mpDrawNodes() {
    const m = mpCur(), st = document.querySelector('#maps-app .mp-stage'); if (!m || !st) return;
    st.querySelectorAll('.mp-node, .mp-elabel').forEach(e => e.remove());
    const order = [...m.nodes.filter(n => n.kind === 'group'), ...m.nodes.filter(n => n.kind !== 'group')];
    st.insertAdjacentHTML('beforeend', order.map(mpNodeHtml).join(''));
    mpDrawEdges();
    mpAfterDraw();
}
function mpRect(n) {
    const el = document.querySelector(`#maps-app .mp-node[data-id="${n.id}"]`);
    return { x: n.x, y: n.y, w: el ? el.offsetWidth : n.w, h: el ? el.offsetHeight : (n.h || 50) };
}
function mpBorder(r, tx, ty) { // where the line from the box centre toward (tx,ty) leaves the box
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return [cx, cy];
    const s = Math.min(Math.abs((r.w / 2 + 4) / (dx || 1e-9)), Math.abs((r.h / 2 + 4) / (dy || 1e-9)));
    return [cx + dx * s, cy + dy * s];
}
function mpDrawEdges(temp) {
    const m = mpCur(), svg = document.querySelector('#maps-app .mp-edges'), st = document.querySelector('#maps-app .mp-stage'); if (!m || !svg) return;
    svg.querySelectorAll('g.e, line.tmp').forEach(e => e.remove());
    st.querySelectorAll('.mp-elabel').forEach(e => e.remove());
    let labels = '';
    m.edges.forEach(e => {
        const a = m.nodes.find(n => n.id === e.from), b = m.nodes.find(n => n.id === e.to); if (!a || !b) return;
        const ra = mpRect(a), rb = mpRect(b);
        const [x1, y1] = mpBorder(ra, rb.x + rb.w / 2, rb.y + rb.h / 2), [x2, y2] = mpBorder(rb, ra.x + ra.w / 2, ra.y + ra.h / 2);
        const sel = MP.sel && MP.sel.type === 'edge' && MP.sel.id === e.id;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'e' + (sel ? ' sel' : '')); g.dataset.id = e.id;
        g.innerHTML = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="hit"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="vis" marker-end="url(#${sel ? 'mp-arrow-sel' : 'mp-arrow'})"/>`;
        svg.appendChild(g);
        if (e.label || sel) labels += `<div class="mp-elabel${sel ? ' sel' : ''}${e.label ? '' : ' empty'}" data-eid="${e.id}" style="left:${(x1 + x2) / 2}px;top:${(y1 + y2) / 2}px">${mpEsc(e.label) || (mpEs() ? '+ texto' : '+ label')}</div>`;
    });
    if (temp) { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); l.setAttribute('class', 'tmp'); ['x1', 'y1', 'x2', 'y2'].forEach((k, i) => l.setAttribute(k, temp[i])); l.setAttribute('marker-end', 'url(#mp-arrow-sel)'); svg.appendChild(l); }
    st.insertAdjacentHTML('beforeend', labels);
}
// ---------- helpers ----------
function mpWorld(e) {
    const m = mpCur(), cv = document.querySelector('#maps-app .mp-canvas'), r = cv.getBoundingClientRect(), v = m.view;
    return [(e.clientX - r.left - v.x) / v.z, (e.clientY - r.top - v.y) / v.z];
}
function mpAddNode(kind, x, y, extra) {
    const m = mpCur(); if (!m) return null;
    mpBefore();
    const n = Object.assign({ id: mpId('n'), kind, x: Math.round(x), y: Math.round(y), w: kind === 'group' ? 320 : kind === 'text' ? 200 : 170, h: kind === 'group' ? 220 : undefined, text: '', color: kind === 'group' ? 'plain' : (MP.lastColor || 'plain') }, extra || {});
    m.nodes.push(n); MP.sel = { type: 'node', id: n.id }; mpChanged(); mpDrawNodes();
    const hint = document.querySelector('#maps-app .mp-hint'); if (hint) hint.remove();
    return n;
}
function mpInsideGroup(g, n) { const r = mpRect(n), cx = r.x + r.w / 2, cy = r.y + r.h / 2; return n !== g && n.kind !== 'group' && cx > g.x && cx < g.x + g.w && cy > g.y && cy < g.y + g.h; }
function mpZoomAt(f, cx, cy) {
    const m = mpCur(); if (!m) return; const v = m.view;
    const nz = Math.max(0.05, Math.min(3, v.z * f)); const k = nz / v.z;
    v.x = cx - (cx - v.x) * k; v.y = cy - (cy - v.y) * k; v.z = nz; mpApplyView(); mpSave();
}
function mpFit() {
    const m = mpCur(), cv = document.querySelector('#maps-app .mp-canvas'); if (!m || !cv) return;
    if (!m.nodes.length) { m.view = { x: 60, y: 60, z: 1 }; mpApplyView(); return; }
    const rs = m.nodes.map(mpRect), x0 = Math.min(...rs.map(r => r.x)), y0 = Math.min(...rs.map(r => r.y)), x1 = Math.max(...rs.map(r => r.x + r.w)), y1 = Math.max(...rs.map(r => r.y + r.h));
    const z = Math.max(0.05, Math.min(1.5, Math.min((cv.clientWidth - 80) / (x1 - x0 || 1), (cv.clientHeight - 80) / (y1 - y0 || 1))));
    m.view = { z, x: (cv.clientWidth - (x1 - x0) * z) / 2 - x0 * z, y: (cv.clientHeight - (y1 - y0) * z) / 2 - y0 * z }; mpApplyView(); mpSave();
}
// ---------- editing text ----------
function mpEditNode(id) {
    const m = mpCur(), n = m && m.nodes.find(x => x.id === id), el = document.querySelector(`#maps-app .mp-node[data-id="${id}"]`); if (!n || !el || n.kind === 'image') return;
    mpEndEdit();
    const es = mpEs();
    const ta = document.createElement('textarea'); ta.className = 'mp-ta'; ta.value = n.text || '';
    ta.placeholder = n.kind === 'group' ? (es ? 'Nombre del grupo' : 'Group name') : n.kind === 'text' ? (es ? 'Texto' : 'Text') : (es ? 'Título\n(Shift+Enter: descripción)' : 'Title\n(Shift+Enter: description)');
    el.classList.add('editing'); el.appendChild(ta);
    const grow = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }; grow();
    ta.addEventListener('input', grow);
    ta.addEventListener('keydown', e => {
        e.stopPropagation();
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); mpEndEdit(); }
        else if (e.key === 'Escape') { e.preventDefault(); mpEndEdit(); }
        else if (e.key === 'Tab') { e.preventDefault(); mpEndEdit(); mpChild(); }
    });
    ta.addEventListener('pointerdown', e => e.stopPropagation());
    ta.addEventListener('blur', () => setTimeout(() => { if (MP.edit && MP.edit.ta === ta) mpEndEdit(); }, 0));
    MP.edit = { id, ta, before: n.text || '' };
    ta.focus({ preventScroll: true }); ta.select();
}
function mpEndEdit() {
    const ed = MP.edit; if (!ed) return; MP.edit = null;
    const m = mpCur(), n = m && m.nodes.find(x => x.id === ed.id);
    if (n && ed.ta.value !== ed.before) { const v = ed.ta.value; n.text = ed.before; mpBefore(); n.text = v; mpChanged(); }
    mpDrawNodes();
    document.querySelector('#maps-app .mp-canvas')?.focus({ preventScroll: true });
}
function mpEditEdge(id) {
    const m = mpCur(), e = m && m.edges.find(x => x.id === id), lb = document.querySelector(`#maps-app .mp-elabel[data-eid="${id}"]`); if (!e || !lb) return;
    const inp = document.createElement('input'); inp.className = 'mp-ein'; inp.value = e.label || ''; inp.placeholder = mpEs() ? 'texto de la flecha' : 'arrow label';
    lb.textContent = ''; lb.classList.remove('empty'); lb.appendChild(inp); inp.focus({ preventScroll: true });
    const done = () => { if (inp.value !== (e.label || '')) { mpBefore(); e.label = inp.value.trim(); mpChanged(); } mpDrawEdges(); };
    inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Escape') { ev.preventDefault(); inp.blur(); } });
    inp.addEventListener('pointerdown', ev => ev.stopPropagation());
    inp.addEventListener('blur', done, { once: true });
}
function mpChild() { // Tab: new box to the right, connected
    const m = mpCur(); if (!m || !MP.sel || MP.sel.type !== 'node') return;
    const p = m.nodes.find(n => n.id === MP.sel.id); if (!p || p.kind === 'group') return;
    const r = mpRect(p), kids = m.edges.filter(e => e.from === p.id).length;
    const n = mpAddNode('box', r.x + r.w + 70, r.y + kids * 80, { color: p.color });
    mpBefore(); m.edges.push({ id: mpId('e'), from: p.id, to: n.id, label: '' }); mpChanged(); mpDrawNodes();
    mpEditNode(n.id);
}
function mpDeleteSel() {
    const m = mpCur(); if (!m || !MP.sel) return;
    mpBefore();
    if (MP.sel.type === 'node') { m.nodes = m.nodes.filter(n => n.id !== MP.sel.id); m.edges = m.edges.filter(e => e.from !== MP.sel.id && e.to !== MP.sel.id); }
    else m.edges = m.edges.filter(e => e.id !== MP.sel.id);
    MP.sel = null; mpChanged(); mpDrawNodes();
}
// ---------- events ----------
function mpBindChrome(app) {
    app.querySelectorAll('.mp-sh').forEach(el => el.addEventListener('click', e => { if (e.target.closest('.mp-del')) return; if (el.dataset.id === MP.id) return; MP.id = el.dataset.id; MP.sel = null; MP.lastImg = null; mpRender(); }));
    app.querySelectorAll('.mp-item').forEach(el => el.addEventListener('click', e => { if (e.target.closest('.mp-del')) return; MP.id = el.dataset.id; MP.sel = null; MP.lastImg = null; MP.mapsOpen = false; mpRender(); }));
    app.querySelectorAll('.mp-del').forEach(b => b.addEventListener('click', () => mpDeleteMap(b.dataset.del)));
    app.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.act, cv = app.querySelector('.mp-canvas');
        if (a === 'new') mpNewMap();
        else if (a === 'delete') mpDeleteSel();
        else if (a === 'zin' || a === 'zout') mpZoomAt(a === 'zin' ? 1.2 : 1 / 1.2, cv.clientWidth / 2, cv.clientHeight / 2);
        else if (a === 'fit') mpFit();
        else if (a === 'undo') mpUndo(false); else if (a === 'redo') mpUndo(true);
        else if (a === 'img') app.querySelector('.mp-file')?.click();
        else if (a === 'campen') { dcOpen(); } // #226 desk camera (the live-writing test is hidden)
        else if (a === 'full') { mpSetFull(!mpIsFull()); }
        else if (a === 'tools') { MP.lbarHidden = !MP.lbarHidden; try { localStorage.setItem('mpToolsHidden', MP.lbarHidden ? '1' : ''); } catch (_) {} app.querySelector('.mp-lbar').hidden = MP.lbarHidden; app.querySelector('.mp-lbar-open').hidden = !MP.lbarHidden; }
        else if (a === 'maps') { MP.mapsOpen = !MP.mapsOpen; app.querySelector('.mp-maps').hidden = !MP.mapsOpen; }
        else if (a === 'nav') { MP.nav = !MP.nav; if (MP.nav) MP.sheets = false; mpPanels(app); mpAfterDraw(); }
        else if (a === 'sheets') { MP.sheets = !MP.sheets; if (MP.sheets) MP.nav = false; mpPanels(app); }
        else if (a === 'bg') { const m = mpCur(); m.bg = m.bg === 'white' ? 'dots' : 'white'; app.querySelector('.mp-canvas').classList.toggle('white', m.bg === 'white'); b.classList.toggle('on', m.bg !== 'white'); mpChanged(); }
    }));
    app.querySelector('.mp-nav-list')?.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) mpGoTo(g.dataset.go); });
    app.querySelectorAll('[data-hl]').forEach(b => b.addEventListener('click', () => {
        const m = mpCur(), n = m && MP.sel && m.nodes.find(x => x.id === MP.sel.id); if (!n || n.kind !== 'text') return;
        mpBefore(); const v = +b.dataset.hl; if (v) { n.hl = v; if (n.w < 300) n.w = v === 1 ? 420 : 340; } else delete n.hl; mpChanged(); mpDrawNodes();
    }));
    const fi = app.querySelector('.mp-file'); if (fi) fi.addEventListener('change', () => { mpAddImages([...fi.files]); fi.value = ''; });
    app.querySelectorAll('.mp-tool[data-tool]').forEach(b => b.addEventListener('click', () => { MP.tool = b.dataset.tool; app.querySelectorAll('.mp-tool[data-tool]').forEach(x => x.classList.toggle('on', x === b)); app.querySelector('.mp-canvas')?.classList.toggle('mp-adding', MP.tool !== 'select'); }));
    app.querySelectorAll('.mp-sw').forEach(b => b.addEventListener('click', () => {
        MP.lastColor = b.dataset.color; const m = mpCur();
        if (m && MP.sel && MP.sel.type === 'node') { const n = m.nodes.find(x => x.id === MP.sel.id); if (n) { mpBefore(); n.color = b.dataset.color; mpChanged(); mpDrawNodes(); } }
    }));
    const name = app.querySelector('.mp-name'), cat = app.querySelector('.mp-cat');
    if (name) { name.addEventListener('change', () => { const m = mpCur(); if (m) { m.name = name.value.trim() || m.name; mpChanged(); const it = app.querySelector(`.mp-item[data-id="${m.id}"] b`); if (it) it.textContent = m.name; } }); name.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') name.blur(); }); }
    if (cat) { cat.addEventListener('change', () => { const m = mpCur(); if (m) { m.category = cat.value.trim().toLowerCase(); mpChanged(); } }); cat.addEventListener('keydown', e => e.stopPropagation()); }
    const cv = app.querySelector('.mp-canvas'); if (!cv) return;
    cv.addEventListener('pointerdown', mpDown);
    cv.addEventListener('dblclick', mpDbl);
    cv.addEventListener('wheel', e => {
        e.preventDefault(); const r = cv.getBoundingClientRect();
        if (e.ctrlKey || e.metaKey) mpZoomAt(Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top);
        else { const m = mpCur(); m.view.x -= e.deltaX; m.view.y -= e.deltaY; mpApplyView(); mpSave(); }
    }, { passive: false });
    cv.addEventListener('keydown', mpKey);
}
function mpDown(e) {
    if (MP.mapsOpen) { MP.mapsOpen = false; const pm = document.querySelector('#maps-app .mp-maps'); if (pm) pm.hidden = true; }
    if (MP.edit) { if (e.target.closest('.mp-ta')) return; mpEndEdit(); }
    const m = mpCur(); if (!m) return;
    const cv = e.currentTarget; cv.focus({ preventScroll: true });
    MP.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (MP.ptrs.size === 2) { // pinch to zoom
        try { cv.setPointerCapture(e.pointerId); } catch (_) {} // #225 keep following the 2nd finger too
        if (MP.drag && MP.drag.kind === 'move' && MP.drag.moved) MP.drag.items.forEach(it => { it.n.x = it.x; it.n.y = it.y; }); // undo the tiny drag the 1st finger made
        const [a, b] = [...MP.ptrs.values()]; MP.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: m.view.z }; MP.drag = null; mpDrawNodes(); return;
    }
    const [wx, wy] = mpWorld(e);
    const nodeEl = e.target.closest('.mp-node'), edgeG = e.target.closest('g.e'), lab = e.target.closest('.mp-elabel');
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    if (lab) { e.preventDefault(); const eid = lab.dataset.eid; MP.sel = { type: 'edge', id: eid }; mpDrawNodes(); setTimeout(() => mpEditEdge(eid), 0); return; }
    if (e.target.dataset.link || (nodeEl && MP.tool === 'arrow')) {
        MP.drag = { kind: 'link', from: nodeEl.dataset.id }; return;
    }
    if (e.target.dataset.rs) {
        const n = m.nodes.find(x => x.id === nodeEl.dataset.id); const r = mpRect(n);
        MP.drag = { kind: 'resize', id: n.id, sx: wx, sy: wy, w: r.w, h: r.h, before: JSON.stringify({ nodes: m.nodes, edges: m.edges }) }; return;
    }
    if (nodeEl) {
        const n = m.nodes.find(x => x.id === nodeEl.dataset.id);
        const moving = [n, ...(n.kind === 'group' ? m.nodes.filter(x => mpInsideGroup(n, x)) : [])];
        const wasSel = MP.sel && MP.sel.type === 'node' && MP.sel.id === n.id;
        MP.sel = { type: 'node', id: n.id };
        // #225 on touch, don't redraw under the finger now (an iPhone loses the touch, so pinch-zoom failed) - redraw when the finger lifts
        const later = !wasSel && e.pointerType === 'touch';
        if (!wasSel && !later) mpDrawNodes();
        MP.drag = { pendingSel: later, kind: 'move', sx: wx, sy: wy, items: moving.map(x => ({ n: x, x: x.x, y: x.y })), moved: false, before: JSON.stringify({ nodes: m.nodes, edges: m.edges }) };
        return;
    }
    if (edgeG) { MP.sel = { type: 'edge', id: edgeG.dataset.id }; mpDrawNodes(); return; }
    if (['box', 'text', 'group', 'title', 'sticky'].includes(MP.tool)) {
        const t = MP.tool;
        const n = t === 'title' ? mpAddNode('text', wx - 10, wy - 20, { hl: 1, w: 420, color: MP.lastColor && MP.lastColor !== 'plain' ? MP.lastColor : 'plain' })
            : t === 'sticky' ? mpAddNode('sticky', wx - 80, wy - 20, { color: 'yellow', w: 170 })
            : mpAddNode(t, wx - (t === 'group' ? 20 : 85), wy - 20);
        MP.tool = 'select'; document.querySelectorAll('#maps-app .mp-tool[data-tool]').forEach(x => x.classList.toggle('on', x.dataset.tool === 'select')); cv.classList.remove('mp-adding');
        e.preventDefault(); // keep the typing box focused (the press would otherwise move focus to the canvas)
        if (n) mpEditNode(n.id); return;
    }
    if (MP.sel) { MP.sel = null; mpDrawNodes(); }
    MP.drag = { kind: 'pan', cx: e.clientX, cy: e.clientY, vx: m.view.x, vy: m.view.y };
}
function mpMove(e) {
    if (!MP.ptrs.has(e.pointerId)) return;
    MP.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    const m = mpCur(); if (!m) return;
    if (MP.pinch && MP.ptrs.size >= 2) {
        const [a, b] = [...MP.ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = document.querySelector('#maps-app .mp-canvas').getBoundingClientRect();
        mpZoomAt((MP.pinch.z * d / MP.pinch.d) / m.view.z, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); return;
    }
    const d = MP.drag; if (!d) return;
    if (d.kind === 'pan') { m.view.x = d.vx + e.clientX - d.cx; m.view.y = d.vy + e.clientY - d.cy; mpApplyView(); return; }
    const [wx, wy] = mpWorld(e);
    if (d.kind === 'move') {
        const dx = wx - d.sx, dy = wy - d.sy; if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true;
        d.items.forEach(it => { it.n.x = Math.round(it.x + dx); it.n.y = Math.round(it.y + dy); const el = document.querySelector(`#maps-app .mp-node[data-id="${it.n.id}"]`); if (el) { el.style.left = it.n.x + 'px'; el.style.top = it.n.y + 'px'; } });
        mpDrawEdges();
    } else if (d.kind === 'resize') {
        const n = m.nodes.find(x => x.id === d.id); n.w = Math.max(80, Math.round(d.w + wx - d.sx)); if (n.kind === 'group') n.h = Math.max(80, Math.round(d.h + wy - d.sy));
        const el = document.querySelector(`#maps-app .mp-node[data-id="${n.id}"]`); if (el) { el.style.width = n.w + 'px'; if (n.kind === 'group') el.style.height = n.h + 'px'; }
        mpDrawEdges();
    } else if (d.kind === 'link') {
        const a = m.nodes.find(x => x.id === d.from), r = mpRect(a), [x1, y1] = mpBorder(r, wx, wy); mpDrawEdges([x1, y1, wx, wy]);
    }
}
function mpUp(e) {
    if (!MP.ptrs.has(e.pointerId)) return;
    MP.ptrs.delete(e.pointerId);
    if (MP.pinch) { if (MP.ptrs.size < 2) MP.pinch = null; return; }
    const d = MP.drag; MP.drag = null; const m = mpCur(); if (!d || !m) return;
    if (d.pendingSel) mpDrawNodes();
    if (d.kind === 'pan') { mpSave(); return; }
    if ((d.kind === 'move' && d.moved) || d.kind === 'resize') { (MP.undo[m.id] = MP.undo[m.id] || []).push(d.before); MP.redo[m.id] = []; mpChanged(); return; }
    if (d.kind === 'link') {
        const t = document.elementFromPoint(e.clientX, e.clientY), tgt = t && t.closest && t.closest('.mp-node');
        if (tgt && tgt.dataset.id !== d.from && !m.edges.some(x => x.from === d.from && x.to === tgt.dataset.id)) { mpBefore(); m.edges.push({ id: mpId('e'), from: d.from, to: tgt.dataset.id, label: '' }); mpChanged(); }
        else if (!tgt) { // dropped on empty space: create a new connected box there
            const [wx, wy] = mpWorld(e); const n = mpAddNode('box', wx - 85, wy - 20); if (n) { mpBefore(); m.edges.push({ id: mpId('e'), from: d.from, to: n.id, label: '' }); mpChanged(); mpDrawNodes(); mpEditNode(n.id); return; }
        }
        mpDrawNodes();
    }
}
window.addEventListener('pointermove', mpMove);
window.addEventListener('pointerup', mpUp);
window.addEventListener('pointercancel', mpUp);
function mpDbl(e) {
    if (MP.edit) return;
    const nodeEl = e.target.closest('.mp-node'), edgeG = e.target.closest('g.e');
    if (nodeEl) { MP.sel = { type: 'node', id: nodeEl.dataset.id }; mpDrawNodes(); mpEditNode(nodeEl.dataset.id); return; }
    if (edgeG) { MP.sel = { type: 'edge', id: edgeG.dataset.id }; mpDrawNodes(); mpEditEdge(edgeG.dataset.id); return; }
    if (e.target.closest('.mp-zoom, .mp-elabel')) return;
    const [wx, wy] = mpWorld(e); const n = mpAddNode('box', wx - 85, wy - 20); if (n) mpEditNode(n.id);
}
function mpKey(e) {
    if (MP.edit || e.target.closest('input, textarea')) return;
    const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (mod) return;
    if (k === ' ' || k.startsWith('arrow') || k === 'pageup' || k === 'pagedown') { e.preventDefault(); return; } // never scroll the page
    if (k === 'delete' || k === 'backspace') { e.preventDefault(); mpDeleteSel(); }
    else if (k === 'escape' && MP.sel) { MP.sel = null; mpDrawNodes(); }
    else if (k === 'enter' && MP.sel) { e.preventDefault(); if (MP.sel.type === 'node') mpEditNode(MP.sel.id); else mpEditEdge(MP.sel.id); }
    else if (k === 'tab') { e.preventDefault(); mpChild(); }
    else if (k === 'escape') { MP.sel = null; mpDrawNodes(); }
    else { const t = { v: 'select', b: 'box', a: 'arrow', t: 'text', g: 'group', h: 'title', s: 'sticky' }[k]; if (t) document.querySelector(`#maps-app .mp-tool[data-tool="${t}"]`)?.click(); }
}
// draw once the page is opened
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#beta-rail .beta-rail-item[data-sec="maps"]'); if (b) setTimeout(mpRender, 0); });
setTimeout(() => { if (document.getElementById('maps-app') && !document.querySelector('#maps-app .mp-side')) mpRender(); }, 0);

// ---------- #215 images: paste screenshots (Ctrl/Cmd+V), drop files, or the 🖼 button ----------
// Each new image goes right BELOW the last one you added (or below the
// selected box/image), so screenshots stack one under the other like in
// Cacoo. Images are shrunk to at most 1600px wide and uploaded to your
// account's photo storage (the same one Notes uses); the map only keeps
// the link. Without an account / offline they're kept inside the map.
function mpShrink(file) {
    return new Promise(res => {
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = () => {
            const k = Math.min(1, 1600 / img.naturalWidth), w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
            URL.revokeObjectURL(url);
            c.toBlob(b => res({ blob: b || file, w, h }), 'image/jpeg', 0.86);
        };
        img.onerror = () => { URL.revokeObjectURL(url); res({ blob: file, w: 600, h: 400 }); };
        img.src = url;
    });
}
function mpNextImageSpot(w) {
    const m = mpCur(), cv = document.querySelector('#maps-app .mp-canvas');
    let anchor = null;
    if (MP.sel && MP.sel.type === 'node') anchor = m.nodes.find(n => n.id === MP.sel.id);
    if (!anchor && MP.lastImg) anchor = m.nodes.find(n => n.id === MP.lastImg);
    if (anchor) { const r = mpRect(anchor); return [r.x, r.y + r.h + 16]; }
    const v = m.view; return [Math.round((40 - v.x) / v.z), Math.round((40 - v.y) / v.z)];
}
async function mpAddImages(files, at) {
    const m = mpCur(); if (!m || !files.length) return;
    for (const f of files) {
        if (!f || !f.type || !f.type.startsWith('image/')) continue;
        const { blob, w, h } = await mpShrink(f);
        const showW = Math.min(520, w);
        const [x, y] = at ? [Math.round(at[0]), Math.round(at[1])] : mpNextImageSpot(showW); at = null;
        let src = null, path = null;
        if (typeof uploadNoteMediaBlob === 'function') { const up = await uploadNoteMediaBlob(blob, 'jpg'); if (up && typeof up.url === 'string') { src = up.url; path = up.path; } }
        if (!src) src = await blobToDataUrl(blob);
        const n = mpAddNode('image', x, y, { w: showW, ratio: h / w, src, path: path || undefined, text: '' });
        if (n) { n.color = 'plain'; MP.lastImg = n.id; }
        // keep the new image in view
        const cv = document.querySelector('#maps-app .mp-canvas'), v = m.view;
        if (cv && n) { const bottom = (n.y + showW * h / w) * v.z + v.y; if (bottom > cv.clientHeight - 20) { v.y -= bottom - cv.clientHeight + 40; mpApplyView(); mpSave(); } }
    }
}
document.addEventListener('paste', e => {
    if (typeof mpActive !== 'function' || !mpActive() || MP.edit) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, [contenteditable="true"]')) return;
    const items = (e.clipboardData && e.clipboardData.items) || [];
    const files = []; for (const it of items) if (it.kind === 'file' && it.type.startsWith('image/')) { const f = it.getAsFile(); if (f) files.push(f); }
    if (!files.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); // never into a note
    mpAddImages(files);
}, true);
document.addEventListener('dragover', e => { if (e.target.closest && e.target.closest('#maps-app .mp-canvas')) e.preventDefault(); });
document.addEventListener('drop', e => {
    const cv = e.target.closest && e.target.closest('#maps-app .mp-canvas'); if (!cv) return;
    e.preventDefault(); const files = [...(e.dataTransfer?.files || [])]; if (!files.length) return;
    mpAddImages(files, mpWorld(e)); // first image where you dropped it, the rest below it
});

// ===================================================================
// #219 CAMERA PEN (test) - write on paper, it appears on the map.
// The phone looks at the paper through its camera, keeps ONLY the pen
// marks and sends them live to the map on the laptop. Nothing is
// recorded: each camera frame is checked and thrown away right away.
// Phone and laptop talk through a short-lived live channel on your own
// account (same login on both, plus a 6-character code). Nothing is
// saved until you press "Done" - then the writing becomes a normal
// image on the map (see-through background, like ink).
// ===================================================================
const CP = { code: null, ch: null, nodeId: null, mapId: null, lastPng: null, phone: null, qrSvg: null, corners: null };
function cpEs() { return mpEs(); }
// The QR code / 6-letter code alone links the two devices (no login needed on the phone).
function cpChannel(code) {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || typeof supabaseClient.channel !== 'function') return null;
    return supabaseClient.channel('nabu-campen-' + code, { config: { broadcast: { self: false, ack: false } } });
}
function cpSendMsg(ch, event, payload) { try { return ch ? ch.send({ type: 'broadcast', event, payload: payload || {} }) : Promise.resolve(); } catch (e) { return Promise.resolve(); } }
function cpOpenChooser() {
    const es = cpEs();
    document.getElementById('cp-chooser')?.remove();
    const d = document.createElement('div'); d.id = 'cp-chooser'; d.className = 'cp-modal';
    d.innerHTML = `<div class="cp-card"><h3>${es ? 'Cámara-lápiz' : 'Camera pen'} <small>${es ? 'prueba' : 'test'}</small></h3>
      <p>${es ? 'Tu teléfono graba la hoja y tú ves todo aquí. Pon el teléfono en un soporte mirando el papel.' : 'Your phone films the paper and you see everything here. Put the phone on a stand looking down at the paper.'}</p>
      <button type="button" class="cp-big" data-cp="show">🖥  ${es ? 'Empezar aquí' : 'Start here'}<span>${es ? 'aparece un código QR para el teléfono' : 'shows a QR code for your phone'}</span></button>
      <button type="button" class="cp-big" data-cp="camera">📷  ${es ? 'Este dispositivo es la cámara' : 'This device is the camera'}<span>${es ? 'si no puedes escanear: escribe el código' : "if you can't scan: type the code"}</span></button>
      <button type="button" class="cp-x" data-cp="close">${es ? 'Cancelar' : 'Cancel'}</button></div>`;
    document.body.appendChild(d);
    d.addEventListener('click', e => { const b = e.target.closest('[data-cp]'); if (!b && e.target !== d) return; d.remove(); if (!b) return;
        if (b.dataset.cp === 'show') cpStartReceiver(); else if (b.dataset.cp === 'camera') cpStartPhone(); });
}
// ---------- laptop: you see and control everything here ----------
function cpStartReceiver() {
    const m = mpCur(); if (!m) return;
    cpStopReceiver(true);
    const cv = document.querySelector('#maps-app .mp-canvas'), v = m.view;
    const AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let code = ''; for (let i = 0; i < 6; i++) code += AL[Math.floor(Math.random() * AL.length)];
    CP.code = code; CP.lastPng = null; CP.mapId = m.id; CP.corners = null; CP.state = 'waiting';
    const w = 520, cx = cv ? (cv.clientWidth / 2 - v.x) / v.z - w / 2 : 0, cy = cv ? (80 - v.y) / v.z : 0;
    const n = mpAddNode('image', cx, cy, { w, ratio: 1.414, src: '', live: true, color: 'plain' });
    CP.nodeId = n.id;
    const ch = cpChannel(code); CP.ch = ch;
    if (ch) {
        ch.on('broadcast', { event: 'hello' }, () => { if (!CP.corners) cpCornerModal(); else cpSendMsg(CP.ch, 'corners', { pts: CP.corners }); cpBar(CP.corners ? 'live' : 'connected'); })
          .on('broadcast', { event: 'preview' }, ({ payload }) => { if (payload && payload.jpg) cpPreview(payload); })
          .on('broadcast', { event: 'ink' }, ({ payload }) => {
              if (!payload || !payload.png) return;
              const first = !CP.lastPng; CP.lastPng = payload.png;
              const node = mpCur() && mpCur().nodes.find(x => x.id === CP.nodeId);
              if (node && payload.ratio && Math.abs((node.ratio || 0) - payload.ratio) > .01) node.ratio = payload.ratio;
              const img = document.querySelector(`#maps-app .mp-node[data-id="${CP.nodeId}"] .cp-live-img`);
              if (img && !first) img.src = payload.png; else mpDrawNodes();
              cpBar('live');
          })
          .on('broadcast', { event: 'bye' }, () => { CP.corners = null; document.getElementById('cp-corners')?.remove(); cpBar('waiting'); })
          .subscribe();
    }
    cpBar('waiting'); mpDrawNodes();
    const url = location.origin + location.pathname + '?campen=' + code;
    cpLoadQR().then(() => { if (CP.code !== code) return; const q = qrcode(0, 'M'); q.addData(url); q.make(); CP.qrSvg = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); mpDrawNodes(); }).catch(() => {});
}
function cpLoadQR() {
    if (window.qrcode) return Promise.resolve();
    return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'nabu-qrcode.js?v=1'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
}
// Click the 4 corners of the paper on the laptop, on the phone's live picture
function cpCornerModal() {
    const es = cpEs(); if (document.getElementById('cp-corners')) return;
    const d = document.createElement('div'); d.id = 'cp-corners'; d.className = 'cp-modal';
    d.innerHTML = `<div class="cp-card cp-cc"><h3>${es ? 'Marca las 4 esquinas de tu hoja' : 'Click the 4 corners of your paper'}</h3>
      <p class="cp-cstep"></p>
      <div class="cp-pv"><img alt=""><svg class="cp-pvsvg"></svg><span class="cp-pvwait">${es ? 'Esperando la imagen del teléfono…' : 'Waiting for the picture from your phone…'}</span></div>
      <div class="cp-crow"><button type="button" class="cp-x" data-c="reset">${es ? 'Empezar de nuevo' : 'Start over'}</button><button type="button" class="cp-x" data-c="close">${es ? 'Cancelar' : 'Cancel'}</button></div></div>`;
    document.body.appendChild(d);
    const pts = []; d._pts = pts;
    const names = es ? ['arriba-izquierda', 'arriba-derecha', 'abajo-derecha', 'abajo-izquierda'] : ['top-left', 'top-right', 'bottom-right', 'bottom-left'];
    const step = () => { d.querySelector('.cp-cstep').innerHTML = pts.length < 4 ? `${es ? 'Esquina' : 'Corner'} <b>${pts.length + 1}</b> ${es ? 'de 4' : 'of 4'}: <b>${names[pts.length]}</b>` : ''; cpDrawPts(d); };
    step();
    d.querySelector('.cp-pv').addEventListener('click', e => {
        const img = d.querySelector('.cp-pv img'); if (!img.naturalWidth || pts.length >= 4) return;
        const r = img.getBoundingClientRect(); pts.push([(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]); step();
        if (pts.length === 4) { CP.corners = pts.slice(); cpSendMsg(CP.ch, 'corners', { pts: CP.corners }); setTimeout(() => { d.remove(); cpBar('live'); }, 350); }
    });
    d.querySelector('[data-c="reset"]').addEventListener('click', () => { pts.length = 0; step(); });
    d.querySelector('[data-c="close"]').addEventListener('click', () => d.remove());
    if (CP.lastPreview) cpPreview(CP.lastPreview);
}
function cpDrawPts(d) {
    const svg = d.querySelector('.cp-pvsvg'), pts = d._pts || [], im = d.querySelector('.cp-pv img'); if (!svg) return;
    if (im) Object.assign(svg.style, { left: im.offsetLeft + 'px', top: im.offsetTop + 'px', width: im.offsetWidth + 'px', height: im.offsetHeight + 'px' });
    const P = pts.map(p => `${p[0] * 100},${p[1] * 100}`).join(' ');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = (pts.length > 1 ? `<polyline points="${P}${pts.length === 4 ? ' ' + pts[0][0] * 100 + ',' + pts[0][1] * 100 : ''}" fill="${pts.length === 4 ? 'rgba(52,199,89,.15)' : 'none'}" stroke="#34c759" stroke-width=".6" vector-effect="non-scaling-stroke"/>` : '')
        + pts.map((p, i) => `<circle cx="${p[0] * 100}" cy="${p[1] * 100}" r="1.4" fill="#34c759"/><text x="${p[0] * 100 + 2}" y="${p[1] * 100 - 2}" font-size="3.5" fill="#34c759" font-weight="700">${i + 1}</text>`).join('');
}
function cpPreview(p) {
    CP.lastPreview = p;
    const d = document.getElementById('cp-corners'); if (!d) return;
    let warn = d.querySelector('.cp-dark'); if (!warn) { warn = document.createElement('p'); warn.className = 'cp-dark'; d.querySelector('.cp-pv').after(warn); }
    const es = cpEs(); warn.innerHTML = p.dark ? (es ? '⚠️ La imagen del teléfono está negra. <b>Toca la pantalla del teléfono una vez</b> y revisa que nada tape la cámara (y que el teléfono no esté bloqueado).' : '⚠️ The picture from your phone is black. <b>Tap your phone\'s screen once</b>, and check that nothing covers the camera (and that the phone isn\'t locked).') : '';
    warn.style.display = p.dark ? '' : 'none';
    const img = d.querySelector('.cp-pv img'); if (!img.naturalWidth) img.onload = () => { img.onload = null; cpDrawPts(d); }; img.src = p.jpg; d.querySelector('.cp-pvwait').style.display = 'none';
}
function cpBar(state) {
    const es = cpEs(); let bar = document.getElementById('cp-bar');
    if (!CP.code) { bar?.remove(); return; }
    CP.state = state;
    if (!bar) bar = document.createElement('div'); bar.id = 'cp-bar';
    if (!bar.isConnected) document.querySelector('#maps-app .mp-wrap')?.appendChild(bar);
    const txt = state === 'live' ? (es ? 'Grabando tu hoja' : 'Recording your paper') : state === 'connected' ? (es ? 'Teléfono conectado · marca las esquinas' : 'Phone connected · mark the corners') : (es ? 'Escanea el QR con tu teléfono · o código' : 'Scan the QR with your phone · or code');
    bar.className = 'cp-bar ' + state;
    bar.innerHTML = `<i></i><span>${txt}</span>${state === 'waiting' ? `<b class="cp-code">${CP.code}</b>` : ''}${state !== 'waiting' ? `<button type="button" data-cpb="corners" class="ghost">${es ? 'Esquinas' : 'Corners'}</button><button type="button" data-cpb="clear" class="ghost">${es ? 'Borrar' : 'Clear'}</button>` : ''}<button type="button" data-cpb="done">${es ? 'Listo' : 'Done'}</button><button type="button" data-cpb="cancel" class="ghost">${es ? 'Cancelar' : 'Cancel'}</button>`;
    bar.onclick = e => { const b = e.target.closest('[data-cpb]'); if (!b) return; const a = b.dataset.cpb;
        if (a === 'done') cpFinish(); else if (a === 'cancel') cpStopReceiver();
        else if (a === 'clear') { cpSendMsg(CP.ch, 'clear'); CP.lastPng = null; mpDrawNodes(); }
        else if (a === 'corners') { CP.corners = null; cpSendMsg(CP.ch, 'redo'); cpCornerModal(); cpBar('connected'); } };
}
async function cpFinish() { // turn the live sheet into a normal image on the map; the phone stops
    const id = CP.nodeId, png = CP.lastPng, mapId = CP.mapId;
    const m = studyMaps.find(x => x.id === mapId), n = m && m.nodes.find(x => x.id === id);
    cpStopReceiver(true, true);
    if (!n) return;
    if (!png) { m.nodes = m.nodes.filter(x => x !== n); mpChanged(); mpDrawNodes(); return; }
    let src = null, path = null;
    try {
        const blob = await (await fetch(png)).blob();
        if (typeof uploadNoteMediaBlob === 'function') { const up = await uploadNoteMediaBlob(blob, 'png'); if (up && typeof up.url === 'string') { src = up.url; path = up.path; } }
    } catch (_) {}
    n.src = src || png; if (path) n.path = path; delete n.live; n.ink = true;
    mpChanged(); if (MP.id === mapId) mpDrawNodes();
}
function cpStopReceiver(keepNode, keepLive) {
    const ch = CP.ch;
    if (ch) { cpSendMsg(ch, 'stop'); setTimeout(() => { try { ch.unsubscribe(); supabaseClient.removeChannel && supabaseClient.removeChannel(ch); } catch (_) {} }, 300); }
    if (!keepNode && CP.nodeId) { const m = studyMaps.find(x => x.id === CP.mapId); if (m) { m.nodes = m.nodes.filter(x => x.id !== CP.nodeId); mpChanged(); } }
    CP.ch = null; CP.code = null; CP.qrSvg = null; CP.corners = null; CP.lastPreview = null; if (!keepLive) { CP.nodeId = null; }
    document.getElementById('cp-bar')?.remove(); document.getElementById('cp-corners')?.remove();
    if (!keepNode) mpDrawNodes();
}
// ---------- phone: only the camera ----------
function cpStartPhone(given) {
    const es = cpEs();
    const code = (given || prompt(es ? 'Escribe el código que aparece en el computador:' : 'Type the code shown on the laptop:') || '').trim().toUpperCase();
    if (!code) return;
    if (CP.phone) cpStopPhone(true);
    const ov = document.createElement('div'); ov.id = 'cp-phone'; ov.className = 'cp-phone';
    ov.innerHTML = `<video playsinline muted autoplay></video>
      <div class="cp-ptop"><b class="cp-dot"></b><span class="cp-msg">${es ? 'Conectando…' : 'Connecting…'}</span></div>
      <button type="button" class="cp-tapstart" hidden>📷 ${es ? 'Toca para iniciar la cámara' : 'Tap to start the camera'}</button>
      <div class="cp-pbot"><button type="button" data-p="stop">${es ? 'Detener' : 'Stop'}</button></div>`;
    document.body.appendChild(ov);
    const P = CP.phone = { ov, code, running: true, H: null, lastSend: 0, lastPrev: 0, dirty: false, video: ov.querySelector('video'), dark: 0 };
    // #224 iPhone: set these as properties too (the HTML attributes alone are not always applied), or the video stays black
    P.video.muted = true; P.video.defaultMuted = true; P.video.playsInline = true; P.video.setAttribute('playsinline', ''); P.video.setAttribute('webkit-playsinline', '');
    const wake = () => { P.video.play().catch(() => {}); };
    ov.addEventListener('click', e => { if (!e.target.closest('[data-p]')) wake(); }); // any tap on the phone restarts the video
    const msg = t => { ov.querySelector('.cp-msg').textContent = t; };
    P.msg = msg;
    P.ch = cpChannel(code);
    if (P.ch) {
        P.ch.on('broadcast', { event: 'corners' }, ({ payload }) => { if (payload && payload.pts && payload.pts.length === 4) cpSetup(P, payload.pts); })
            .on('broadcast', { event: 'redo' }, () => { P.H = null; ov.classList.remove('rec'); msg(es ? 'Marca las esquinas en el computador' : 'Mark the corners on your laptop'); })
            .on('broadcast', { event: 'clear' }, () => { if (P.ink) { P.ink.fill(0); P.stable.fill(0); P.dirty = true; } })
            .on('broadcast', { event: 'stop' }, () => cpStopPhone(false, true))
            .subscribe(st => { if (st === 'SUBSCRIBED') { P.joined = true; cpSendMsg(P.ch, 'hello'); } });
    }
    const start = () => {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false })
            .then(st => {
                P.stream = st; P.video.srcObject = st;
                const tb = ov.querySelector('.cp-tapstart');
                P.video.play().then(() => { tb.hidden = true; }).catch(() => { tb.hidden = false; tb.onclick = () => P.video.play().then(() => { tb.hidden = true; }).catch(() => {}); });
                msg(es ? 'Conectado · mira tu computador y marca las 4 esquinas' : 'Connected · look at your laptop and click the 4 corners');
                try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => { P.lock = l; }).catch(() => {}); } catch (_) {}
                if (P.joined) cpSendMsg(P.ch, 'hello');
                cpLoop(P);
            })
            .catch(err => {
                if (err && err.name === 'NotAllowedError' && !P.askedTap) { P.askedTap = true; const b = ov.querySelector('.cp-tapstart'); b.hidden = false; b.onclick = () => start(); msg(es ? 'Permite usar la cámara' : 'Allow the camera'); return; }
                msg((es ? 'No se pudo abrir la cámara: ' : 'Could not open the camera: ') + (err && err.message || err));
            });
    };
    start();
    ov.querySelector('[data-p="stop"]').addEventListener('click', () => cpStopPhone());
}
function cpStopPhone(silent, fromLaptop) {
    const P = CP.phone; if (!P) return; P.running = false;
    if (!fromLaptop) cpSendMsg(P.ch, 'bye');
    setTimeout(() => { try { P.ch && (P.ch.unsubscribe(), supabaseClient.removeChannel && supabaseClient.removeChannel(P.ch)); } catch (_) {} }, 250);
    if (P.stream) P.stream.getTracks().forEach(t => t.stop());
    try { P.lock && P.lock.release(); } catch (_) {}
    CP.phone = null;
    if (silent) { P.ov.remove(); return; }
    const es = cpEs();
    P.ov.innerHTML = `<div class="cp-fin"><b>✓</b><p>${fromLaptop ? (es ? 'Listo. Tu escritura quedó en el mapa.' : 'Done. Your writing is on the map.') : (es ? 'Cámara detenida.' : 'Camera stopped.')}</p><button type="button">${es ? 'Cerrar' : 'Close'}</button></div>`;
    P.ov.querySelector('button').onclick = () => P.ov.remove();
}
function cpHomography(src, dst) { // 3x3 matrix mapping dst(u,v) -> src(x,y)
    const A = [], b = [];
    for (let i = 0; i < 4; i++) { const [x, y] = src[i], [u, v] = dst[i];
        A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]); b.push(x);
        A.push([0, 0, 0, u, v, 1, -u * y, -v * y]); b.push(y); }
    for (let c = 0; c < 8; c++) { let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
        [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
        for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; } }
    const h = b.map((v, i) => v / A[i][i]); return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
}
function cpSetup(P, pts) { // pts: the 4 corners as fractions of the picture (from the laptop)
    const es = cpEs(), vw = P.video.videoWidth, vh = P.video.videoHeight; if (!vw) return;
    const c = pts.map(p => [p[0] * vw, p[1] * vh]), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const w = (d(c[0], c[1]) + d(c[3], c[2])) / 2, h = (d(c[0], c[3]) + d(c[1], c[2])) / 2;
    const OW = 760, OH = Math.max(200, Math.min(1400, Math.round(OW * h / w)));
    P.OW = OW; P.OH = OH; P.H = cpHomography(c, [[0, 0], [OW, 0], [OW, OH], [0, OH]]);
    const N = OW * OH; P.ink = new Uint8Array(N); P.stable = new Uint8Array(N); P.inkRGB = new Uint8ClampedArray(N * 3);
    P.L = new Uint8Array(N); P.R = new Uint8Array(N); P.G = new Uint8Array(N); P.B = new Uint8Array(N); P.cand = new Uint8Array(N);
    P.dark = null; P.blob = null; P.ib = null;
    P.out = document.createElement('canvas'); P.out.width = OW; P.out.height = OH;
    if (!P.frame) P.frame = document.createElement('canvas');
    P.ov.classList.add('rec');
    P.msg(es ? 'Grabando · deja el teléfono quieto y escribe. Mira tu computador.' : 'Recording · keep the phone still and write. Watch your laptop.');
    P.dirty = true;
}
function cpLoop(P) {
    if (!P.running) return;
    const t0 = performance.now();
    if (P.H) {
        try { cpProcess(P); } catch (e) { console.error('camera pen', e); }
        if (P.dirty && performance.now() - P.lastSend > 700) cpSend(P);
    } else if (t0 - P.lastPrev > 700) cpSendPreview(P);
    setTimeout(() => cpLoop(P), Math.max(60, 250 - (performance.now() - t0)));
}
function cpSendPreview(P) { // a small picture so you can mark the corners on the laptop
    const v = P.video, vw = v.videoWidth, vh = v.videoHeight; if (!vw || !P.joined) return;
    P.lastPrev = performance.now();
    const k = 560 / Math.max(vw, vh), c = P.pc || (P.pc = document.createElement('canvas'));
    c.width = Math.round(vw * k); c.height = Math.round(vh * k); const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(v, 0, 0, c.width, c.height);
    // #224 is the picture black? (video not really playing, or the lens is covered)
    const px = g.getImageData(0, 0, c.width, c.height).data; let sum = 0, n = 0; for (let i = 0; i < px.length; i += 40) { sum += px[i] + px[i + 1] + px[i + 2]; n += 3; }
    const dark = sum / n < 14; P.dark = dark ? P.dark + 1 : 0;
    const es = cpEs(), tb = P.ov.querySelector('.cp-tapstart');
    if (P.dark >= 3) { v.play().catch(() => {}); tb.hidden = false; tb.textContent = es ? '📷 Toca aquí para activar la cámara' : '📷 Tap here to wake the camera'; tb.onclick = () => { v.play().catch(() => {}); }; }
    else if (!P.dark && tb.textContent.includes(es ? 'activar' : 'wake')) tb.hidden = true;
    cpSendMsg(P.ch, 'preview', { jpg: c.toDataURL('image/jpeg', .62), w: vw, h: vh, dark: P.dark >= 3 });
}
function cpProcess(P) {
    const v = P.video, vw = v.videoWidth, vh = v.videoHeight; if (!vw) return;
    if (P.frame.width !== vw) { P.frame.width = vw; P.frame.height = vh; }
    const fc = P.frame.getContext('2d', { willReadFrequently: true }); fc.drawImage(v, 0, 0, vw, vh);
    const src = fc.getImageData(0, 0, vw, vh).data;
    const { OW, OH, H, L, R, G, B, cand, stable, ink, inkRGB } = P, N = OW * OH;
    // 1) straighten the paper (perspective) and read each pixel
    for (let y = 0, i = 0; y < OH; y++) for (let x = 0; x < OW; x++, i++) {
        const z = H[6] * x + H[7] * y + 1, sx = ((H[0] * x + H[1] * y + H[2]) / z) | 0, sy = ((H[3] * x + H[4] * y + H[5]) / z) | 0;
        if (sx < 0 || sy < 0 || sx >= vw || sy >= vh) { L[i] = 255; R[i] = G[i] = B[i] = 255; continue; }
        const j = (sy * vw + sx) * 4, r = src[j], g = src[j + 1], b = src[j + 2];
        R[i] = r; G[i] = g; B[i] = b; L[i] = (r * 77 + g * 150 + b * 29) >> 8;
    }
    // 2) paper brightness around each spot (so shadows don't count as ink)
    const BS = 32, bw = Math.ceil(OW / BS), bh = Math.ceil(OH / BS), bm = new Float32Array(bw * bh);
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
        // the 80th-percentile-ish brightness of the block: average of its brighter half
        let s = 0, n = 0, s2 = 0, n2 = 0;
        for (let y = by * BS; y < Math.min(OH, by * BS + BS); y += 2) for (let x = bx * BS; x < Math.min(OW, bx * BS + BS); x += 2) { s += L[y * OW + x]; n++; }
        const mean = s / n;
        for (let y = by * BS; y < Math.min(OH, by * BS + BS); y += 2) for (let x = bx * BS; x < Math.min(OW, bx * BS + BS); x += 2) { const l = L[y * OW + x]; if (l >= mean) { s2 += l; n2++; } }
        bm[by * bw + bx] = n2 ? s2 / n2 : mean;
    }
    const sorted = Array.from(bm).sort((a, b) => a - b), paper = sorted[Math.floor(sorted.length * .75)] || 200;
    // 3) ink candidates: clearly darker than the paper nearby, and not skin-colored
    for (let y = 0, i = 0; y < OH; y++) { const fy = Math.min(bh - 1.001, Math.max(0, y / BS - .5)), y0 = fy | 0, ty = fy - y0;
        for (let x = 0; x < OW; x++, i++) { const fx = Math.min(bw - 1.001, Math.max(0, x / BS - .5)), x0 = fx | 0, tx = fx - x0;
            const bg = (bm[y0 * bw + x0] * (1 - tx) + bm[y0 * bw + x0 + 1] * tx) * (1 - ty) + (bm[(y0 + 1) * bw + x0] * (1 - tx) + bm[(y0 + 1) * bw + x0 + 1] * tx) * ty;
            const r = R[i], g = G[i], b = B[i];
            const skin = r > 70 && r > g + 12 && r > b + 18 && (r - Math.min(g, b)) > 22 && Math.abs(r - g) < 120 && !(b > r);
            const edge = x < 10 || y < 10 || x >= OW - 10 || y >= OH - 10; // the paper's border / desk peeking in
            cand[i] = (!edge && L[i] < bg * 0.72 && bg > paper * 0.75 && !skin) ? 1 : 0;
        } }
    // 4) hand / big shadow: dark areas that are thick (ink lines are thin) - and a margin around them
    const ii = new Uint32Array((OW + 1) * (OH + 1)), W1 = OW + 1;
    const integ = (arr, out) => { for (let y = 0; y < OH; y++) { let row = 0; for (let x = 0; x < OW; x++) { row += arr[y * OW + x]; out[(y + 1) * W1 + x + 1] = out[y * W1 + x + 1] + row; } } };
    let area = 0;
    const box = (out, x, y, r) => { const xa = x > r ? x - r : 0, ya = y > r ? y - r : 0, xb = x + r + 1 < OW ? x + r + 1 : OW, yb = y + r + 1 < OH ? y + r + 1 : OH; area = (xb - xa) * (yb - ya); return out[yb * W1 + xb] - out[ya * W1 + xb] - out[yb * W1 + xa] + out[ya * W1 + xa]; };
    // darkness including skin (the hand itself), measured against the whole paper
    const dark = P.dark || (P.dark = new Uint8Array(N));
    for (let i = 0; i < N; i++) dark[i] = (L[i] < paper * 0.8 && !ink[i]) ? 1 : 0; // already-kept ink doesn't count as hand
    integ(dark, ii);
    const blob = P.blob || (P.blob = new Uint8Array(N));
    for (let y = 0, i = 0; y < OH; y++) for (let x = 0; x < OW; x++, i++) { const s = box(ii, x, y, 22); blob[i] = s / area > 0.55 ? 1 : 0; } // a hand fills most of a ~1 cm square; writing never does
    const ib = P.ib || (P.ib = new Uint32Array((OW + 1) * (OH + 1))); integ(blob, ib);
    // 5) a mark becomes ink once it has stayed the same for ~1 second, away from the hand
    let changed = false;
    for (let y = 0, i = 0; y < OH; y++) for (let x = 0; x < OW; x++, i++) {
        if (ink[i]) continue;
        if (!cand[i]) { stable[i] = 0; continue; }
        if (box(ib, x, y, 26) > 0) { stable[i] = 0; continue; }
        if (++stable[i] >= 4) { ink[i] = 1; inkRGB[i * 3] = R[i] * .6; inkRGB[i * 3 + 1] = G[i] * .6; inkRGB[i * 3 + 2] = B[i] * .6; changed = true; }
    }
    if (changed) P.dirty = true;
}
function cpInkPng(P) {
    const { OW, OH, ink, inkRGB } = P, ctx = P.out.getContext('2d'), im = ctx.createImageData(OW, OH), d = im.data;
    for (let i = 0; i < OW * OH; i++) if (ink[i]) { const j = i * 4; d[j] = inkRGB[i * 3]; d[j + 1] = inkRGB[i * 3 + 1]; d[j + 2] = inkRGB[i * 3 + 2]; d[j + 3] = 255; }
    ctx.putImageData(im, 0, 0); return P.out.toDataURL('image/png');
}
async function cpSend(P) {
    if (!P.ink) return; P.dirty = false; P.lastSend = performance.now();
    const png = cpInkPng(P);
    await cpSendMsg(P.ch, 'ink', { png, ratio: P.OH / P.OW });
}
// #221 opened from the QR code (…?campen=CODE): the phone starts the camera right away
(function cpFromLink() {
    let code = null, desk = false; try { const q = new URLSearchParams(location.search); desk = !!q.get('deskcam'); code = q.get('deskcam') || q.get('campen'); } catch (_) {}
    if (!code || !/^[A-Z0-9]{4,8}$/i.test(code)) return;
    // #226 a desk-camera link stays in the address, so if the phone reloads it reconnects by itself
    if (!desk) try { const u = new URL(location.href); u.searchParams.delete('campen'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (_) {}
    let tries = 0;
    const go = () => { if (typeof supabaseClient === 'undefined' || !supabaseClient) { if (++tries < 40) setTimeout(go, 250); return; } dcStartPhone(code.toUpperCase()); };
    setTimeout(go, 300);
})();


// ===================================================================
// #226 DESK CAMERA - an (extra) phone stays pointed at your paper and
// streams to the laptop. Nothing is recorded or saved on the phone.
// Whenever you want, click "Take picture" on the laptop (or drag over
// the live view to take only that part): the phone sends a sharp photo
// and it lands on the map, stacked below your last image.
// The laptop remembers the phone (same QR code every time), and the
// phone sends live pictures only while your laptop is watching.
// ===================================================================
const DC = { code: null, ch: null, open: false, lastFrame: 0, frame: null, parts: {}, wait: null, beat: null, qr: null, err: '' };
function dcCode(fresh) {
    let c = null; try { c = !fresh && localStorage.getItem('nabuDeskCam'); } catch (_) {}
    if (!c || !/^[A-Z0-9]{6}$/.test(c)) { const AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; c = ''; for (let i = 0; i < 6; i++) c += AL[Math.floor(Math.random() * AL.length)]; try { localStorage.setItem('nabuDeskCam', c); } catch (_) {} }
    return c;
}
function dcOpen(fresh) {
    if (DC.open && !fresh) { dcClose(); return; } // the 📷 button opens and closes it
    dcClose(true);
    DC.code = dcCode(fresh); DC.open = true; DC.frame = null; DC.lastFrame = 0; DC.parts = {}; DC.err = ''; DC.qr = null;
    const ch = DC.ch = cpChannel(DC.code);
    if (ch) {
        ch.on('broadcast', { event: 'frame' }, ({ payload }) => { if (!payload || !payload.jpg) return; const was = dcLive(); DC.frame = payload; DC.lastFrame = Date.now(); if (!was) dcDraw(); else { const im = document.querySelector('#dc-panel .dc-view img'); if (im) im.src = payload.jpg; } })
          .on('broadcast', { event: 'part' }, ({ payload }) => dcPart(payload))
          .on('broadcast', { event: 'hello' }, () => cpSendMsg(DC.ch, 'watch'))
          .on('broadcast', { event: 'bye' }, () => { DC.lastFrame = 0; dcDraw(); })
          .subscribe(st => { if (st === 'SUBSCRIBED') cpSendMsg(DC.ch, 'watch'); });
    }
    // tell the phone every few seconds that you're watching (it only streams while you are)
    DC.beat = setInterval(() => { cpSendMsg(DC.ch, 'watch'); if (DC.lastFrame && Date.now() - DC.lastFrame > 7000) { DC.lastFrame = 0; dcDraw(); } }, 2500);
    // #227 the QR opens a tiny camera-only page (fast, never an old saved copy of the app)
    const url = location.origin + location.pathname.replace(/[^/]*$/, '') + 'cam.html?c=' + DC.code;
    cpLoadQR().then(() => { const q = qrcode(0, 'M'); q.addData(url); q.make(); DC.qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); dcDraw(); }).catch(() => {});
    dcDraw();
}
function dcClose(quiet) {
    if (DC.ch) { const ch = DC.ch; cpSendMsg(ch, 'unwatch'); setTimeout(() => { try { ch.unsubscribe(); supabaseClient.removeChannel && supabaseClient.removeChannel(ch); } catch (_) {} }, 300); }
    clearInterval(DC.beat); clearTimeout(DC.wait);
    DC.ch = null; DC.open = false; DC.beat = null; DC.wait = null; DC.busy = false;
    document.getElementById('dc-panel')?.remove();
}
function dcLive() { return DC.lastFrame && Date.now() - DC.lastFrame < 7000; }
function dcMount() { const p = document.getElementById('dc-panel'), w = document.querySelector('#maps-app .mp-wrap'); if (DC.open && w && (!p || !w.contains(p))) dcDraw(); }
function dcDraw() {
    if (!DC.open) return;
    const es = mpEs(), w = document.querySelector('#maps-app .mp-wrap'); if (!w) return;
    let p = document.getElementById('dc-panel');
    if (!p) { p = document.createElement('div'); p.id = 'dc-panel'; p.className = 'dc-panel'; }
    if (!w.contains(p)) w.appendChild(p);
    const live = dcLive();
    p.classList.toggle('live', !!live);
    p.innerHTML = `<div class="dc-h"><i></i><b>${es ? 'Cámara de escritorio' : 'Desk camera'}</b><span>${live ? (es ? 'En vivo' : 'Live') : (es ? 'Esperando el teléfono' : 'Waiting for phone')}</span><button type="button" class="dc-x" data-dc="close" title="${es ? 'Cerrar' : 'Close'}">✕</button></div>`
      + (live ? `<div class="dc-view" title="${es ? 'Arrastra para tomar solo una parte' : 'Drag to take only a part'}"><img src="${DC.frame.jpg}" alt="" draggable="false"><div class="dc-sel" hidden></div><div class="dc-flash"></div></div>
          <button type="button" class="dc-snap" data-dc="snap">${DC.busy ? (es ? 'Tomando…' : 'Taking…') : '📸 ' + (es ? 'Tomar foto' : 'Take picture')}</button>
          <p class="dc-tip">${DC.err ? `<span class="dc-err">${mpEsc(DC.err)}</span>` : (es ? 'O arrastra sobre la imagen para tomar solo esa parte.' : 'Or drag over the picture to take just that part.')}</p>`
        : `<div class="dc-qr">${DC.qr || ''}</div>
          <p class="dc-tip">${es ? 'Escanea con el teléfono que usarás como cámara y apúntalo a tu hoja. Puedes dejarlo conectado: la próxima vez se vuelve a conectar solo.' : 'Scan with the phone you\u2019ll use as a camera and point it at your paper. You can leave it plugged in: next time it reconnects by itself.'}</p>
          <p class="dc-code">${es ? 'Código' : 'Code'} <b>${DC.code}</b> · <button type="button" data-dc="fresh">${es ? 'Nuevo QR' : 'New QR'}</button></p>`);
    p.onclick = e => { const b = e.target.closest('[data-dc]'); if (!b) return; const a = b.dataset.dc;
        if (a === 'close') dcClose(); else if (a === 'snap') dcSnap(); else if (a === 'fresh') dcOpen(true); };
    const view = p.querySelector('.dc-view');
    if (view) { // drag a box over the live picture = take only that part
        const sel = view.querySelector('.dc-sel'); let st = null;
        view.addEventListener('pointerdown', e => { const r = view.querySelector('img').getBoundingClientRect(); st = { r, x: e.clientX, y: e.clientY }; try { view.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
        view.addEventListener('pointermove', e => { if (!st) return; const x1 = Math.max(st.r.left, Math.min(e.clientX, st.r.right)), y1 = Math.max(st.r.top, Math.min(e.clientY, st.r.bottom));
            const L = Math.min(st.x, x1), T = Math.min(st.y, y1), W = Math.abs(x1 - st.x), H = Math.abs(y1 - st.y); st.box = [L, T, W, H];
            const vr = view.getBoundingClientRect(); Object.assign(sel.style, { left: L - vr.left + 'px', top: T - vr.top + 'px', width: W + 'px', height: H + 'px' }); sel.hidden = W < 4 || H < 4; });
        const up = () => { if (!st) return; const b = st.box, r = st.r; st = null; sel.hidden = true;
            if (b && b[2] > 14 && b[3] > 14) dcSnap([(b[0] - r.left) / r.width, (b[1] - r.top) / r.height, b[2] / r.width, b[3] / r.height]); };
        view.addEventListener('pointerup', up); view.addEventListener('pointercancel', () => { st = null; sel.hidden = true; });
    }
}
function dcSnap(crop) {
    if (!DC.ch || DC.busy) return;
    const id = Math.random().toString(36).slice(2, 9);
    DC.busy = id; DC.err = ''; dcDraw();
    const f = document.querySelector('#dc-panel .dc-flash'); if (f) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
    cpSendMsg(DC.ch, 'snap', { id, crop: crop || null });
    clearTimeout(DC.wait);
    DC.wait = setTimeout(() => { if (DC.busy !== id) return; DC.busy = false; DC.err = mpEs() ? 'El teléfono no respondió. Revisa que siga abierto.' : 'The phone didn\u2019t answer. Check that it\u2019s still open.'; dcDraw(); }, 15000);
}
async function dcPart(p) {
    if (!p || !p.id || typeof p.data !== 'string') return;
    const a = DC.parts[p.id] = DC.parts[p.id] || { n: p.n, got: 0, d: [] };
    if (a.d[p.i] == null) { a.d[p.i] = p.data; a.got++; }
    if (DC.busy === p.id) clearTimeout(DC.wait), DC.wait = setTimeout(() => { if (DC.busy === p.id) { DC.busy = false; DC.err = mpEs() ? 'La foto llegó incompleta. Intenta de nuevo.' : 'The picture arrived incomplete. Try again.'; dcDraw(); } }, 8000);
    if (a.got < a.n) return;
    delete DC.parts[p.id];
    try {
        const blob = await (await fetch(a.d.join(''))).blob();
        const file = new File([blob], 'desk-camera.jpg', { type: 'image/jpeg' });
        if (DC.busy === p.id || p.fromPhone) { DC.busy = false; clearTimeout(DC.wait); }
        await mpAddImages([file]);
    } catch (e) { DC.busy = false; DC.err = mpEs() ? 'No se pudo agregar la foto.' : 'Could not add the picture.'; }
    dcDraw();
}
// ---------- phone: just the camera, left pointing at the paper ----------
function dcStartPhone(code) {
    const es = mpEs();
    document.getElementById('dc-phone')?.remove();
    const ov = document.createElement('div'); ov.id = 'dc-phone'; ov.className = 'cp-phone dc-phone';
    ov.innerHTML = `<video playsinline muted autoplay></video><div class="dc-pflash"></div>
      <div class="cp-ptop"><b class="cp-dot"></b><span class="cp-msg">${es ? 'Conectando…' : 'Connecting…'}</span></div>
      <button type="button" class="cp-tapstart" hidden>📷 ${es ? 'Toca para iniciar la cámara' : 'Tap to start the camera'}</button>
      <div class="cp-pbot dc-pbot"><button type="button" data-p="stop">${es ? 'Detener' : 'Stop'}</button><button type="button" class="dc-shutter" data-p="shot" aria-label="${es ? 'Tomar foto' : 'Take picture'}"></button><span></span></div>`;
    document.body.appendChild(ov);
    const v = ov.querySelector('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    const P = { ov, v, code, running: true, watch: 0, joined: false, sent: 0 };
    DC.phone = P;
    const msg = t => { ov.querySelector('.cp-msg').textContent = t; };
    const status = () => { const w = Date.now() - P.watch < 7000; ov.classList.toggle('rec', w); msg(!P.stream ? (es ? 'Abriendo la cámara…' : 'Opening the camera…') : w ? (es ? 'Tu computador está mirando · deja el teléfono apuntando a tu hoja' : 'Your laptop is watching · keep the phone pointed at your paper') : (es ? 'Listo · esperando tu computador (Mapas → 📷)' : 'Ready · waiting for your laptop (Maps → 📷)')); };
    P.status = status;
    const ch = P.ch = cpChannel(code);
    if (ch) {
        ch.on('broadcast', { event: 'watch' }, () => { const was = Date.now() - P.watch < 7000; P.watch = Date.now(); if (!was) { status(); dcPhoneFrame(P); } })
          .on('broadcast', { event: 'unwatch' }, () => { P.watch = 0; status(); })
          .on('broadcast', { event: 'snap' }, ({ payload }) => dcPhoneShot(P, payload && payload.id, payload && payload.crop))
          .subscribe(st => { if (st === 'SUBSCRIBED') { P.joined = true; cpSendMsg(ch, 'hello'); } });
    }
    const wakeLock = () => { try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => { P.lock = l; }).catch(() => {}); } catch (_) {} };
    P.onVis = () => { if (document.visibilityState === 'visible' && P.running) { v.play().catch(() => {}); wakeLock(); } };
    document.addEventListener('visibilitychange', P.onVis);
    const start = () => {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false })
            .then(st => {
                P.stream = st; v.srcObject = st;
                const tb = ov.querySelector('.cp-tapstart');
                v.play().then(() => { tb.hidden = true; }).catch(() => { tb.hidden = false; tb.onclick = () => v.play().then(() => { tb.hidden = true; }).catch(() => {}); });
                wakeLock(); status(); dcPhoneLoop(P);
            })
            .catch(err => {
                if (err && err.name === 'NotAllowedError' && !P.askedTap) { P.askedTap = true; const b = ov.querySelector('.cp-tapstart'); b.hidden = false; b.onclick = () => start(); msg(es ? 'Permite usar la cámara' : 'Allow the camera'); return; }
                msg((es ? 'No se pudo abrir la cámara: ' : 'Could not open the camera: ') + (err && err.message || err));
            });
    };
    start();
    ov.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) { v.play().catch(() => {}); return; }
        if (b.dataset.p === 'shot') dcPhoneShot(P, null, null, true); else dcStopPhone(P); });
}
function dcPhoneLoop(P) {
    if (!P.running) return;
    if (Date.now() - P.watch < 7000) dcPhoneFrame(P); else if (P.ov.classList.contains('rec')) P.status();
    setTimeout(() => dcPhoneLoop(P), 1000);
}
function dcPhoneFrame(P) { // small live picture, only while the laptop is watching
    const v = P.v, vw = v.videoWidth, vh = v.videoHeight; if (!vw || !P.joined || P.shooting) return;
    const k = 520 / Math.max(vw, vh), c = P.fc || (P.fc = document.createElement('canvas'));
    c.width = Math.round(vw * k); c.height = Math.round(vh * k); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    cpSendMsg(P.ch, 'frame', { jpg: c.toDataURL('image/jpeg', .6), w: vw, h: vh });
}
async function dcPhoneShot(P, id, crop, fromPhone) { // a sharp photo, sent in pieces
    const v = P.v, vw = v.videoWidth, vh = v.videoHeight; if (!vw || !P.running) return;
    P.shooting = true;
    const f = P.ov.querySelector('.dc-pflash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    let sx = 0, sy = 0, sw = vw, sh = vh;
    if (crop && crop.length === 4) { sx = Math.max(0, crop[0] * vw); sy = Math.max(0, crop[1] * vh); sw = Math.min(vw - sx, crop[2] * vw); sh = Math.min(vh - sy, crop[3] * vh); }
    const k = Math.min(1, 1600 / Math.max(sw, sh)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k));
    c.getContext('2d').drawImage(v, sx, sy, sw, sh, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/jpeg', .86), CH = 60000, n = Math.ceil(url.length / CH);
    id = id || Math.random().toString(36).slice(2, 9);
    for (let i = 0; i < n; i++) { await cpSendMsg(P.ch, 'part', { id, i, n, data: url.slice(i * CH, (i + 1) * CH), fromPhone: !!fromPhone }); await new Promise(r => setTimeout(r, 40)); }
    P.shooting = false;
    const es = mpEs(); P.ov.querySelector('.cp-msg').textContent = es ? 'Foto enviada ✓' : 'Picture sent ✓'; setTimeout(() => P.running && P.status(), 1800);
}
function dcStopPhone(P) {
    P.running = false; document.removeEventListener('visibilitychange', P.onVis);
    try { P.ch && (P.ch.unsubscribe(), supabaseClient.removeChannel && supabaseClient.removeChannel(P.ch)); } catch (_) {}
    if (P.stream) P.stream.getTracks().forEach(t => t.stop());
    try { P.lock && P.lock.release(); } catch (_) {}
    try { const u = new URL(location.href); u.searchParams.delete('deskcam'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (_) {}
    DC.phone = null;
    const es = mpEs();
    P.ov.innerHTML = `<div class="cp-fin"><b>✓</b><p>${es ? 'Cámara detenida.' : 'Camera stopped.'}</p><button type="button">${es ? 'Cerrar' : 'Close'}</button></div>`;
    P.ov.querySelector('button').onclick = () => P.ov.remove();
}
