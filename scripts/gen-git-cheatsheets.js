const fs = require('fs');
const data = {};

const GIT_ICON = '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>';

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon || GIT_ICON}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, iconPaths) {
  data[id] = {
    id, title, description: desc, category: 'Git',
    icon: svg(iconPaths || GIT_ICON),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: [{title:'Documentación oficial de Git', href:'https://git-scm.com/docs/' + title.replace(/ .*/,'')},{title:'Pro Git Book', href:'https://git-scm.com/book/es/v2'}],
    faq
  };
}

// ==========================================
// 1. git init
// ==========================================
add('git-init','git init','Inicializa un nuevo repositorio Git.',
  'El comando <code>git init</code> crea un nuevo repositorio Git en el directorio actual o en la ruta especificada. Genera una carpeta oculta <code>.git/</code> que contiene todos los metadatos del repositorio, incluyendo el historial de commits, configuración y referencias.',
  'git init [directorio]',
  [{flag:'--bare',description:'Crea un repositorio sin directorio de trabajo (para servidores)'},{flag:'-q, --quiet',description:'Modo silencioso, solo muestra errores'},{flag:'--template=DIR',description:'Usa una plantilla personalizada de directorio'}],
  [{desc:'Inicializar repositorio en el directorio actual',cmd:'git init'},{desc:'Inicializar en un directorio específico',cmd:'git init mi-proyecto'},{desc:'Inicializar repositorio bare',cmd:'git init --bare mi-repo.git'},{desc:'Inicializar con plantilla',cmd:'git init --template=/mi/plantilla mi-repo'}],
  [{desc:'Inicializar y hacer el primer commit',cmd:'git init && echo "# Mi Proyecto" > README.md && git add . && git commit -m "Primer commit"'},{desc:'Crear repositorio bare para servidor central',cmd:'git init --bare /srv/git/proyecto.git'}],
  [{error:'fatal: bad revision in stash',solution:'No intentes ejecutar git stash en un repositorio no inicializado. Ejecuta git init primero.'},{error:'fatal: not a git repository',solution:'No estás dentro de un repositorio Git. Ejecuta git init o navega a un repositorio existente.'}],
  ['Inicializa el repositorio en un directorio vacío para resultados limpios','Un repositorio bare no tiene archivos checkout, ideal para servidores','Usa --template para estandarizar la configuración en tu organización'],
  ['git-clone','git-add','git-commit'],
  [{q:'¿git init crea el primer commit?',a:'No, solo crea la estructura .git/. Debes agregar archivos con git add y luego git commit para el primer commit.'},{q:'¿git init o git clone?',a:'git init crea un repositorio nuevo vacío. git clone copia un repositorio existente remoto.'}]);

// ==========================================
// 2. git clone
// ==========================================
add('git-clone','git clone','Clona un repositorio existente.',
  'El comando <code>git clone</code> crea una copia completa de un repositorio remoto en tu máquina local, incluyendo todo el historial de commits, ramas y etiquetas. Es la forma más común de obtener un proyecto Git.',
  'git clone [opciones] URL [directorio]',
  [{flag:'-b RAMA',description:'Clona una rama específica'},{flag:'--depth N',description:'Clona con historial superficial de N commits'},{flag:'--recurse-submodules',description:'Clona submódulos también'},{flag:'-l, --local',description:'Clona del repositorio local'},{flag:'-q, --quiet',description:'Modo silencioso'},{flag:'--mirror',description:'Crea un espelo del repositorio'}],
  [{desc:'Clonar repositorio',cmd:'git clone https://github.com/usuario/repo.git'},{desc:'Clonar en directorio específico',cmd:'git clone https://github.com/usuario/repo.git mi-carpeta'},{desc:'Clonar rama específica',cmd:'git clone -b develop https://github.com/usuario/repo.git'},{desc:'Clonar historial superficial',cmd:'git clone --depth 1 https://github.com/usuario/repo.git'}],
  [{desc:'Clonar submódulos también',cmd:'git clone --recurse-submodules https://github.com/usuario/repo.git'},{desc:'Clonar solo los últimos 10 commits',cmd:'git clone --depth 10 https://github.com/usuario/repo.git'}],
  [{error:'fatal: repository not found',solution:'Verifica que la URL sea correcta y que tengas permisos de acceso al repositorio.'},{error:'error: RPC failed',solution:'El repositorio es muy grande. Usa --depth para un clon superficial.'}],
  ['Usa --depth 1 para repositorios grandes cuando solo necesitas el estado actual','Clona por SSH para repositorios privados: git clone git@github.com:user/repo.git','--recurse-submodules es esencial para proyectos con dependencias Git'],
  ['git-init','git-fetch','git-pull'],
  [{q:'¿Qué se descarga al clonar?',a:'Todo el historial de commits, todas las ramas, etiquetas y archivos del repositorio. Se configura un remote "origin" apuntando a la URL original.'},{q:'¿Cómo clonar por SSH?',a:'git clone git@github.com:usuario/repo.git. Necesitas tener configuradas claves SSH.'}]);

// ==========================================
// 3. git add
// ==========================================
add('git-add','git add','Agrega archivos al área de preparación (staging).',
  'El comando <code>git add</code> mueve cambios del directorio de trabajo al área de preparación (staging area), preparándolos para ser incluidos en el siguiente commit. Sin git add, los cambios no se guardarán en el historial.',
  'git add [archivo|ruta]',
  [{flag:'-A, --all',description:'Agrega todos los cambios (nuevos, modificados, eliminados)'},{flag:'-u',description:'Agrega archivos modificados y eliminados (no nuevos)'},{flag:'-p, --patch',description:'Selecciona qué partes del archivo agregar (interactivo)'},{flag:'-f, --force',description:'Agrega archivos ignorados por .gitignore'},{flag:'-i, --interactive',description:'Modo interactivo para elegir archivos'}],
  [{desc:'Agregar archivo específico',cmd:'git add archivo.txt'},{desc:'Agregar todos los cambios',cmd:'git add .'},{desc:'Agregar todos los archivos nuevos y modificados',cmd:'git add -A'},{desc:'Agregar solo modificados y eliminados',cmd:'git add -u'}],
  [{desc:'Agregar solo partes de un archivo',cmd:'git add -p archivo.txt'},{desc:'Agregar archivos ignorados forzadamente',cmd:'git add -f archivo.log'},{desc:'Agregar todos los .js del directorio src',cmd:'git add src/*.js'}],
  [{error:'fatal: Pathspec is in the working directory',solution:'El archivo no existe o la ruta es incorrecta. Verifica con git status.'},{error:'warning: CRLF will be replaced by LF',solution:'Git está normalizando los saltos de línea. No es un error, pero considera configurar core.autocrlf.'}],
  ['Usa git add -p para revisar cambios antes de agregarlos','git add . agrega todo el directorio actual y subdirectorios','Evita git add * si no quieres agregar archivos ignorados'],
  ['git-commit','git-status','git-reset'],
  [{q:'¿Qué es el staging area?',a:'Es una zona intermedia entre tu directorio de trabajo y el repositorio. Permite seleccionar qué cambios incluir en un commit.'},{q:'¿git add . o git add -A?',a:'En la raíz del repo son equivalentes. En subdirectorios, -A agrega cambios en todo el repo, . solo en el directorio actual.'}]);

// ==========================================
// 4. git commit
// ==========================================
add('git-commit','git commit','Guarda los cambios preparados en el historial.',
  'El comando <code>git commit</code> toma los cambios del staging area y los guarda permanentemente en el historial del repositorio como un nuevo "snapshot". Cada commit tiene un SHA-1 único, un autor, una fecha y un mensaje descriptivo.',
  'git commit [opciones]',
  [{flag:'-m MSG',description:'Especifica el mensaje del commit directamente'},{flag:'-a, --all',description:'Agrega todos los archivos modificados automáticamente'},{flag:'--amend',description:'Modifica el último commit'},{flag:'-v, --verbose',description:'Muestra los cambios en el editor'},{flag:'--no-edit',description:'Usa el mensaje del último commit (con --amend)'}],
  [{desc:'Commit con mensaje',cmd:'git commit -m "Agrega funcionalidad de login"'},{desc:'Agregar y commitear todo',cmd:'git commit -am "Corrige bug en formulario"'},{desc:'Modificar último commit',cmd:'git commit --amend -m "Nuevo mensaje"'},{desc:'Agregar archivo al último commit',cmd:'git add archivo.txt && git commit --amend --no-edit'}],
  [{desc:'Commit multilinea',cmd:'git commit -m "Agrega API" -m "Implementa endpoints REST para usuarios"'},{desc:'Commit sin agregar archivos',cmd:'git commit -m "WIP: trabajo en progreso"'},{desc:'Ampliar último commit con más cambios',cmd:'git add . && git commit --amend --no-edit'}],
  [{error:'nothing to commit',solution:'No hay cambios en el staging area. Ejecuta git add primero.'},{error:'Please enter the commit message',solution:'Se abrió el editor. Escribe el mensaje y guarda (Ctrl+X en nano).'}],
  ['Escribe mensajes en imperativo: "Agrega" no "Agregué"','Mantén la primera línea bajo 50 caracteres','Usa --amend solo para commits no empujados al remoto'],
  ['git-add','git-log','git-push'],
  [{q:'¿Qué es un commit?',a:'Un snapshot de todos los archivos rastreados en un momento dado. Tiene un hash único, autor, fecha, mensaje y apunta a su commit padre.'},{q:'¿Cuándo usar --amend?',a:'Solo cuando el commit NO ha sido push. Para corregir commits ya enviados, usa git revert o git reset + force push.'}]);

// ==========================================
// 5. git status
// ==========================================
add('git-status','git status','Muestra el estado del directorio de trabajo.',
  'El comando <code>git status</code> muestra el estado actual del directorio de trabajo y del staging area. Indica qué archivos están modificados, cuáles están preparados para commit y cuáles no están rastreados por Git.',
  'git status [opciones]',
  [{flag:'-s, --short',description:'Formato corto y compacto'},{flag:'--branch',description:'Muestra la rama actual y su tracking'},{flag:'-u[GUARDA]',description:'Muestra archivos no rastreados (con nivel de detalle)'}],
  [{desc:'Ver estado completo',cmd:'git status'},{desc:'Formato corto',cmd:'git status -s'},{desc:'Estado con rama',cmd:'git status --branch'}],
  [{desc:'Ver solo archivos no rastreados',cmd:'git status -u'},{desc:'Formato corto con detalle',cmd:'git status -s -u'}],
  [{error:'fatal: not a git repository',solution:'No estás en un directorio Git. Navega a un repositorio o ejecuta git init.'}],
  ['Combina con git status -s para una vista rápida','Git 2.x muestra branch y tracking por defecto','Usa git status antes de cada commit para verificar qué se va a commitear'],
  ['git-add','git-diff','git-log'],
  [{q:'¿Qué significan los colores en git status?',a:'Verde = staged (preparado para commit), Rojo = modificado pero no staged, Gris = no rastreado (untracked).'},{q:'¿git status o git diff?',a:'git status muestra qué archivos cambiaron. git diff muestra los detalles de los cambios.'}]);

// ==========================================
// 6. git diff
// ==========================================
add('git-diff','git diff','Muestra las diferencias entre versiones.',
  'El comando <code>git diff</code> muestra las diferencias exactas entre archivos en diferentes estados: working directory vs staging, staging vs último commit, o entre dos commits/ramas.',
  'git diff [opciones]',
  [{flag:'--cached',description:'Diferencias entre staging y último commit'},{flag:'HEAD',description:'Diferencias entre working directory y último commit'},{flag:'rama1..rama2',description:'Diferencias entre dos ramas'},{flag:'--stat',description:'Resumen de cambios en una línea por archivo'},{flag:'--name-only',description:'Solo muestra nombres de archivos'},{flag:'-p',description:'Muestra el patch completo (por defecto)'},{flag:'--word-diff',description:'Diferencias a nivel de palabra'}],
  [{desc:'Diferencias sin staging',cmd:'git diff'},{desc:'Diferencias staged',cmd:'git diff --cached'},{desc:'Diferencias entre ramas',cmd:'git diff main..feature'},{desc:'Resumen de cambios',cmd:'git diff --stat'}],
  [{desc:'Diferencias de un archivo específico',cmd:'git diff -- archivo.js'},{desc:'Diferencias entre dos commits',cmd:'git diff abc1234 def5678'},{desc:'Diferencias solo nombres',cmd:'git diff --name-only HEAD~3'}],
  [{error:'fatal: ambiguous argument',solution:'Verifica los nombres de las ramas o commits que estás comparando.'}],
  ['Usa git diff --stat para un resumen rápido','git diff --cached es esencial antes de commitear','git diff HEAD muestra todo lo que difiere del último commit'],
  ['git-log','git-status','git-show'],
  [{q:'¿git diff o git status?',a:'git status muestra qué archivos cambiaron. git diff muestra exactamente qué líneas cambiaron.'},{q:'¿git diff o git diff --cached?',a:'git diff muestra cambios sin staging. --cached muestra cambios ya staged para el próximo commit.'}]);

// ==========================================
// 7. git log
// ==========================================
add('git-log','git log','Muestra el historial de commits.',
  'El comando <code>git log</code> muestra el historial de commits de una rama o del repositorio completo. Permite filtrar, buscar y personalizar la visualización del historial.',
  'git log [opciones]',
  [{flag:'--oneline',description:'Un commit por línea'},{flag:'--graph',description:'Muestra ramas como gráfico ASCII'},{flag:'--all',description:'Muestra commits de todas las ramas'},{flag:'-n NUM',description:'Muestra solo los últimos N commits'},{flag:'--author="nombre"',description:'Filtra por autor'},{q:'--since="2025-01-01"',description:'Commits desde una fecha'},{flag:'--grep="texto"',description:'Busca commits cuyo mensaje contenga el texto'},{flag:'--stat',description:'Muestra archivos modificados por commit'},{flag:'-p',description:'Muestra los cambios completos (patch)'}],
  [{desc:'Historial completo',cmd:'git log'},{desc:'Últimos 10 commits',cmd:'git log -10'},{desc:'Formato compacto',cmd:'git log --oneline'},{desc:'Con gráfico de ramas',cmd:'git log --oneline --graph --all'}],
  [{desc:'Commits de un autor',cmd:'git log --author="Juan"'},{desc:'Commits desde una fecha',cmd:'git log --since="2025-01-01"'},{desc:'Commits que mencionan "bug"',cmd:'git log --grep="bug"'},{desc:'Historial de un archivo',cmd:'git log --follow -- archivo.js'}],
  [{error:'fatal: bad revision',solution:'Verifica el rango de commits o la referencia de rama que estás usando.'}],
  ['git log --oneline --graph --all es el comando más informativo','Combina con --author y --grep para buscar commits específicos','git log --follow -- archivo rastrea renombramientos'],
  ['git-blame','git-show','git-log-short'],
  [{q:'¿Cómo ver el historial de un archivo?',a:'git log --follow -- ruta/archivo.js muestra todos los commits que modificaron ese archivo.'},{q:'¿git log --oneline o git log --graph?',a:'--oneline es más compacto. --graph muestra visualmente las ramas. Combínalos para máxima claridad.'}]);

// ==========================================
// 8. git push
// ==========================================
add('git-push','git push','Envía commits al repositorio remoto.',
  'El comando <code>git push</code> sube los commits locales al repositorio remoto, actualizando la rama correspondiente. Es la forma de compartir tu trabajo con otros.',
  'git push [remoto] [rama]',
  [{flag:'-u, --set-upstream',description:'Establece el tracking de la rama remota'},{flag:'--force',description:'Fuerza el push (¡peligroso!)'},{flag:'--force-with-lease',description:'Fuerza solo si el remoto no cambió'},{flag:'-f',description:'Atajo para --force'},{flag:'--tags',description:'Envía todas las etiquetas'},{flag:'-d, --delete',description:'Elimina una rama en el remoto'},{flag:'--all',description:'Envía todas las ramas'}],
  [{desc:'Enviar rama actual',cmd:'git push'},{desc:'Enviar y configurar tracking',cmd:'git push -u origin main'},{desc:'Enviar una rama específica',cmd:'git push origin feature/login'},{desc:'Enviar todas las ramas',cmd:'git push --all origin'}],
  [{desc:'Forzar push con verificación',cmd:'git push --force-with-lease origin main'},{desc:'Eliminar rama remota',cmd:'git push -d origin rama-antigua'},{desc:'Enviar etiquetas',cmd:'git push --tags origin'}],
  [{error:'fatal: The current branch has no upstream branch',solution:'Usa git push -u origin rama para configurar el upstream.'},{error:'rejected (non-fast-forward)',solution:'El remoto tiene commits que no tienes. Haz pull primero o usa --force-with-lease.'}],
  ['Siempre usa --force-with-lease en lugar de --force','Usa -u la primera vez para configurar tracking','Verifica con git status antes de push'],
  ['git-pull','git-fetch','git-remote'],
  [{q:'¿git push --force o --force-with-lease?',a:'--force-with-lease es más seguro: falla si alguien más hizo push desde que hiciste pull. --force sobreescribe sin verificar.'},{q:'¿Cómo eliminar un commit del remoto?',a:'Usa git reset --hard HEAD~1 y luego git push --force-with-lease. Ten cuidado en ramas compartidas.'}]);

// ==========================================
// 9. git pull
// ==========================================
add('git-pull','git pull','Descarga e integra cambios del remoto.',
  'El comando <code>git pull</code> descarga los cambios del repositorio remoto y los fusiona automáticamente con la rama local. Es equivalente a ejecutar git fetch seguido de git merge.',
  'git pull [remoto] [rama]',
  [{flag:'--rebase',description:'Aplica los commits locales sobre los remotos (rebase en vez de merge)'},{flag:'--no-rebase',description:'Usa merge por defecto (no rebase)'},{flag:'--ff-only',description:'Solo acepta fast-forward (no crea merge commit)'},{flag:'-v, --verbose',description:'Muestra más detalles'}],
  [{desc:'Pull del remoto configurado',cmd:'git pull'},{desc:'Pull con rebase',cmd:'git pull --rebase'},{desc:'Pull de rama específica',cmd:'git pull origin develop'},{desc:'Pull sin merge automático',cmd:'git pull --no-ff'}],
  [{desc:'Pull con verificación de fast-forward',cmd:'git pull --ff-only'},{desc:'Simular pull sin aplicar cambios',cmd:'git fetch origin && git diff HEAD..origin/main'}],
  [{error:'CONFLICT (merge conflict)',solution:'Resuelve los conflictos manualmente, luego git add y git commit.'},{error:'fatal: refusing to merge unrelated histories',solution:'Usa --allow-unrelated-histories si es intencional.'}],
  ['Usa git pull --rebase para un historial más limpio','Haz pull antes de push para evitar conflictos','git fetch + git diff te permite revisar antes de integrar'],
  ['git-fetch','git-merge','git-push'],
  [{q:'¿git pull o git fetch + git merge?',a:'git pull es un atajo. git fetch + merge te da más control para revisar antes de fusionar.'},{q:'¿Cuándo usar --rebase?',a:'Cuando quieras un historial lineal sin merge commits. Ideal para ramas feature que trabajas solo.'}]);

// ==========================================
// 10. git fetch
// ==========================================
add('git-fetch','git-fetch','Descarga cambios del remoto sin integrarlos.',
  'El comando <code>git fetch</code> descarga referencias, commits y objetos del repositorio remoto pero NO los fusiona con tu rama local. Te permite inspeccionar los cambios antes de integrarlos.',
  'git fetch [remoto]',
  [{flag:'--all',description:'Descarga de todos los remotos'},{flag:'--prune',description:'Elimina referencias a ramas que ya no existen en el remoto'},{flag:'-p',description:'Atajo para --prune'},{flag:'--tags',description:'Descarga también todas las etiquetas'},{flag:'--depth N',description:'Descarga con historial superficial'}],
  [{desc:'Descargar del remoto por defecto',cmd:'git fetch'},{desc:'Descargar de un remoto específico',cmd:'git fetch origin'},{desc:'Descargar y limpiar ramas obsoletas',cmd:'git fetch --prune'},{desc:'Descargar todas las ramas de todos los remotos',cmd:'git fetch --all --prune'}],
  [{desc:'Comparar con lo que tienes local',cmd:'git fetch && git log HEAD..origin/main'},{desc:'Ver ramas remotas nuevas',cmd:'git fetch && git branch -r'}],
  [{error:'fatal: Could not resolve host',solution:'Verifica tu conexión a internet y la URL del remoto.'},{error:'! [rejected] (fetch)',solution:'La rama tiene divergencias. Usa git pull --rebase o resuelve manualmente.'}],
  ['git fetch es seguro: no modifica tu trabajo local','Siempre fetch antes de pull para inspeccionar cambios','Usa --prune para limpiar ramas remotas eliminadas'],
  ['git-pull','git-remote','git-log'],
  [{q:'¿git fetch o git pull?',a:'fetch solo descarga, pull descarga + fusiona. fetch es más seguro cuando quieres revisar antes de integrar.'},{q:'¿Qué cambia después de fetch?',a:'Tienes referencias actualizadas en origin/main, etc., pero tu rama local no cambia.'}]);

// ==========================================
// 11. git branch
// ==========================================
add('git-branch','git branch','Gestiona ramas del repositorio.',
  'El comando <code>git branch</code> crea, lista, renombra y elimina ramas. Las ramas permiten trabajar en diferentes líneas de desarrollo de forma aislada.',
  'git branch [opciones] [rama]',
  [{flag:'-a, --all',description:'Muestra todas las ramas (locales y remotas)'},{flag:'-r, --remotes',description:'Muestra solo ramas remotas'},{flag:'-d, --delete',description:'Elimina una rama'},{flag:'-D',description:'Fuerza eliminación de una rama'},{flag:'-m, --move',description:'Renombra una rama'},{flag:'--merged',description:'Muestra ramas que ya están fusionadas'},{flag:'--no-merged',description:'Muestra ramas no fusionadas'}],
  [{desc:'Listar ramas',cmd:'git branch'},{desc:'Listar todas las ramas',cmd:'git branch -a'},{desc:'Crear rama nueva',cmd:'git branch feature/nueva-api'},{desc:'Cambiar a otra rama',cmd:'git checkout feature/nueva-api'}],
  [{desc:'Eliminar rama fusionada',cmd:'git branch -d feature/antigua'},{desc:'Renombrar rama actual',cmd:'git branch -m nuevo-nombre'},{desc:'Ver ramas fusionadas en main',cmd:'git branch --merged main'}],
  [{error:'error: Cannot delete branch',solution:'No puedes eliminar la rama en la que estás. Cambia a otra rama primero.'},{error:'error: branch not found',solution:'Verifica el nombre exacto de la rama con git branch -a.'}],
  ['Siempre elimina ramas fusionadas para mantener limpio el repo','git branch -a es esencial para ver ramas remotas','Usa --merged para identificar ramas listas para eliminar'],
  ['git-checkout','git-merge','git-push'],
  [{q:'¿git branch o git checkout?',a:'git branch crea/elimina/lista ramas. git checkout (o git switch) cambia entre ramas.'},{q:'¿Cómo eliminar rama remota?',a:'git push -d origin nombre-rama para eliminar en el remoto.'}]);

// ==========================================
// 12. git checkout
// ==========================================
add('git-checkout','git checkout','Cambia de rama o restaura archivos.',
  'El comando <code>git checkout</code> cambia la rama actual, crea ramas nuevas o restaura archivos a una versión anterior. Es uno de los comandos más versátiles de Git.',
  'git checkout [rama|commit|archivo]',
  [{flag:'-b',description:'Crea y cambia a una nueva rama'},{flag:'--orphan',description:'Crea una rama huérfana (sin historial)'},{flag:'-f, --force',description:'Descarta cambios en working directory'},{flag:'-p, --patch',description:'Selecciona partes del archivo a restaurar'}],
  [{desc:'Cambiar de rama',cmd:'git checkout develop'},{desc:'Crear y cambiar a rama nueva',cmd:'git checkout -b feature/auth'},{desc:'Restaurar archivo',cmd:'git checkout -- archivo.txt'},{desc:'Ver un commit específico',cmd:'git checkout abc1234'}],
  [{desc:'Crear rama huérfana para docs',cmd:'git checkout --orphan gh-pages'},{desc:'Restaurar archivo de otra rama',cmd:'git checkout main -- config.js'}],
  [{error:'error: pathspec did not match',solution:'El archivo o rama especificado no existe. Verifica con git branch -a o git status.'},{error:'Your local changes would be overwritten',solution:'Tienes cambios sin commitear. Haz stash o commit primero.'}],
  ['Usa git switch en lugar de checkout para cambiar ramas (Git 2.23+)','git checkout -b crea y cambia a la vez','git checkout -- archivo descarta cambios en ese archivo'],
  ['git-branch','git-switch','git-stash'],
  [{q:'¿git checkout o git switch?',a:'git switch es más claro para cambiar ramas. checkout hace demasiadas cosas. En Git 2.23+ usa switch/restore.'},{q:'¿Cómo deshacer un checkout de archivo?',a:'Si no commiteaste antes, los cambios originales se perdieron. Usa git reflog para recuperar el commit.'}]);

// ==========================================
// 13. git merge
// ==========================================
add('git-merge','git merge','Fusiona ramas en la rama actual.',
  'El comando <code>git merge</code> integra los cambios de una rama en la rama actual. Crea un commit de fusión que combina el historial de ambas ramas.',
  'git merge [rama]',
  [{flag:'--no-ff',description:'Crea un commit de fusión siempre (no fast-forward)'},{flag:'--ff-only',description:'Solo acepta fast-forward'},{flag:'--squash',description:'Aplana todos los commits de la rama en uno solo'},{flag:'--abort',description:'Cancela un merge en progreso por conflictos'},{flag:'-m MSG',description:'Mensaje personalizado para el merge commit'}],
  [{desc:'Fusionar rama develop en main',cmd:'git checkout main && git merge develop'},{desc:'Merge con commit explícito',cmd:'git merge --no-ff feature/login -m "Fusiona feature de login"'},{desc:'Merge con squash',cmd:'git merge --squash feature/experimental'},{desc:'Abortar merge con conflictos',cmd:'git merge --abort'}],
  [{desc:'Merge preservando historial lineal',cmd:'git merge --ff-only develop'},{desc:'Merge y squash commits menores',cmd:'git merge --squash feature && git commit -m "Agrega nueva funcionalidad"'}],
  [{error:'CONFLICT (content): Merge conflict',solution:'Resuelve los conflictos manualmente en los archivos, luego git add y git commit.'},{error:'fatal: refusing to merge unrelated histories',solution:'Si es intencional, usa --allow-unrelated-histories.'}],
  ['Usa --no-ff para mantener un historial claro de ramas','Siempre verifica con git log antes de merge','git merge --squash es útil para agrupar commits de una feature'],
  ['git-rebase','git-checkout','git-branch'],
  [{q:'¿merge o rebase?',a:'merge preserva el historial completo (incluye merge commits). rebase crea un historial lineal. Usa merge para ramas compartidas.'},{q:'¿Qué es un fast-forward?',a:'Cuando la rama destino no tiene commits nuevos, Git simplemente mueve el puntero en vez de crear un merge commit.'}]);

// ==========================================
// 14. git rebase
// ==========================================
add('git-rebase','git rebase','Reaplica commits sobre una base diferente.',
  'El comando <code>git rebase</code> toma los commits de una rama y los reaplica sobre otra base. Útil para mantener un historial lineal y limpio.',
  'git rebase [base]',
  [{flag:'-i, --interactive',description:'Modo interactivo: permite reordenar, editar, squash'},{flag:'--onto NUEVA_BASE',description:'Reaplica sobre una base diferente'},{flag:'--abort',description:'Cancela el rebase en progreso'},{flag:'--continue',description:'Continúa después de resolver conflictos'},{flag:'--skip',description:'Omite el commit actual problematico'}],
  [{desc:'Reaplicar rama actual sobre main',cmd:'git rebase main'},{desc:'Rebase interactivo de los últimos 5 commits',cmd:'git rebase -i HEAD~5'},{desc:'Rebase abortado',cmd:'git rebase --abort'},{desc:'Continuar después de resolver conflictos',cmd:'git rebase --continue'}],
  [{desc:'Mover rama a nueva base',cmd:'git rebase --onto main feature-old feature-new'},{desc:'Rebase interactivo para squash',cmd:'git rebase -i HEAD~3  # luego pick/squash/edit'}],
  [{error:'CONFLICT (merge conflict)',solution:'Resuelve los conflictos, luego git add . && git rebase --continue.'},{error:'fatal: Need to specify how to reconcile divergent branches',solution:'Configura pull.rebase: git config --global pull.rebase true'}],
  ['NUNCA hagas rebase de ramas que otros están usando','git rebase -i es poderoso para limpiar historial antes de merge','Usa rebase para ramas personales, merge para ramas compartidas'],
  ['git-merge','git-interactive-rebase','git-reset'],
  [{q:'¿Cuándo NO usar rebase?',a:'Cuando la rama es compartida por otros desarrolladores. rebase reescribe el historial, causando problemas a otros.'},{q:'¿Qué es --onto?',a:'--onto permite cambiar la base de una rama. Ej: rebase feature sobre main cuando feature se creó desde develop.'}]);

// ==========================================
// 15. git stash
// ==========================================
add('git-stash','git stash','Guarda temporalmente cambios sin commit.',
  'El comando <code>git stash</code> guarda los cambios modificados del directorio de trabajo y del staging area, permitiéndote volver a un estado limpio. Ideal para cambiar de rama rápidamente.',
  'git stash [comando]',
  [{flag:'push',description:'Guarda cambios (comportamiento por defecto)'},{flag:'pop',description:'Aplica y elimina el stash más reciente'},{flag:'apply',description:'Aplica el stash sin eliminarlo'},{flag:'list',description:'Lista todos los stashes guardados'},{flag:'drop',description:'Elimina un stash específico'},{flag:'clear',description:'Elimina todos los stashes'},{flag:'-m MSG',description:'Etiqueta el stash con un mensaje'}],
  [{desc:'Guardar cambios',cmd:'git stash'},{desc:'Guardar con mensaje',cmd:'git stash push -m "WIP: trabajo en login"'},{desc:'Aplicar y eliminar',cmd:'git stash pop'},{desc:'Listar stashes',cmd:'git stash list'}],
  [{desc:'Aplicar sin eliminar',cmd:'git stash apply'},{desc:'Aplicar stash específico',cmd:'git stash apply stash@{2}'},{desc:'Eliminar stash específico',cmd:'git stash drop stash@{0}'},{desc:'Guardar también archivos no rastreados',cmd:'git stash push -u'}],
  [{error:'No stash entries found',solution:'No hay cambios guardados. Modifica archivos antes de usar stash.'},{error:'Cannot apply stash: conflicts',solution:'Resuelve los conflictos y luego haz commit del resultado.'}],
  ['Usa git stash push -m "descripcion" para recordar qué guardaste','git stash pop aplica y elimina, stash apply solo aplica','Stash es ideal para cambiar de rama sin perder cambios'],
  ['git-checkout','git-branch','git-commit'],
  [{q:'¿stash o commit temporal?',a:'stash es para cambios temporales sin significado. Un commit es mejor si los cambios representan progreso real.'},{q:'¿Cómo recuperar stash eliminado?',a:'git reflog muestra los hashes, puedes recuperar con git stash apply stash@{n}.'}]);

// ==========================================
// 16. git tag
// ==========================================
add('git-tag','git tag','Crea y gestiona etiquetas de versiones.',
  'El comando <code>git tag</code> crea, lista y elimina etiquetas (tags) que marcan puntos específicos en el historial, comúnmente usados para versiones de software (v1.0, v2.1.0, etc.).',
  'git tag [opciones] [nombre]',
  [{flag:'-l, --list',description:'Lista etiquetas'},{flag:'-a',description:'Crea una etiqueta anotada (con autor, fecha, mensaje)'},{flag:'-m MSG',description:'Mensaje para la etiqueta anotada'},{flag:'-d',description:'Elimina una etiqueta local'},{flag:'-f',description:'Fuerza sobreescritura de una etiqueta existente'},{flag:'--push',description:'Envía la etiqueta al remoto'}],
  [{desc:'Crear etiqueta lightweight',cmd:'git tag v1.0.0'},{desc:'Crear etiqueta anotada',cmd:'git tag -a v1.0.0 -m "Versión 1.0.0 estable"'},{desc:'Listar etiquetas',cmd:'git tag'},{desc:'Eliminar etiqueta local',cmd:'git tag -d v1.0.0'}],
  [{desc:'Etiquetar un commit pasado',cmd:'git tag -a v0.9.0 abc1234 -m "Versión beta"'},{desc:'Enviar etiqueta al remoto',cmd:'git push origin v1.0.0'},{desc:'Enviar todas las etiquetas',cmd:'git push --tags'},{desc:'Eliminar etiqueta remota',cmd:'git push -d origin v1.0.0'}],
  [{error:'fatal: tag \'v1.0.0\' already exists',solution:'La etiqueta ya existe. Usa -f para sobreescribir (no recomendado para etiquetas públicas).'},{error:'fatal: Named ref "v1.0.0" not found',solution:'Verifica el nombre exacto de la etiqueta con git tag -l.'}],
  ['Usa etiquetas anotadas (-a) para versiones oficiales','Las etiquetas lightweight son para marcas temporales rápidas','Siempre haz push de las etiquetas manualmente, no se envían con git push por defecto'],
  ['git-log','git-push','git-show'],
  [{q:'¿etiqueta anotada o lightweight?',a:'Anotada (-a) guarda autor, fecha y mensaje. Lightweight solo guarda el hash. Para versiones usa anotadas.'},{q:'¿Cómo verificar una versión deployada?',a:'git describe --tags muestra la etiqueta más reciente desde el último tag.'}]);

// ==========================================
// 17. git rm
// ==========================================
add('git-rm','git rm','Elimina archivos del repositorio y del working directory.',
  'El comando <code>git rm</code> elimina archivos del directorio de trabajo y los marca para eliminación en el staging area. Los archivos se eliminarán definitivamente en el próximo commit.',
  'git rm [opciones] archivo...',
  [{flag:'-f, --force',description:'Fuerza eliminación incluso si hay cambios sin commit'},{flag:'-r, --recursive',description:'Elimina directorios recursivamente'},{flag:'--cached',description:'Solo elimina del staging (mantiene el archivo local)'},{flag:'-n, --dry-run',description:'Muestra qué archivos se eliminarían sin hacerlo'}],
  [{desc:'Eliminar archivo',cmd:'git rm archivo.txt'},{desc:'Eliminar directorio recursivo',cmd:'git rm -r build/'},{desc:'Eliminar del staging pero mantener local',cmd:'git rm --cached archivo.log'},{desc:'Forzar eliminación',cmd:'git rm -f temp.txt'}],
  [{desc:'Eliminar archivos .txt',cmd:'git rm *.txt'},{desc:'Eliminar y commitear',cmd:'git rm archivo.txt && git commit -m "Elimina archivo obsoleto"'}],
  [{error:'error: the following files have local modifications',solution:'Usa -f para forzar o haz stash/commit primero para guardarter los cambios.'},{error:'fatal: pathspec did not match',solution:'El archivo no está rastreado por Git.'}],
  ['git rm --cached es útil para dejar de rastrear un archivo sin eliminarlo','Combina con git rm para eliminar del staging y del disco','Usa git rm --cached en archivos sensibles que se subieron por accidente'],
  ['git-add','git-reset','git-clean'],
  [{q:'¿git rm o rm + git add?',a:'git rm hace ambas cosas: elimina el archivo y lo marca para eliminación. rm + git add es equivalente.'},{q:'¿Cómo dejar de rastrear un archivo?',a:'git rm --cached archivo lo quita del tracking pero lo mantiene en disco. Actualiza .gitignore después.'}]);

// ==========================================
// 18. git reset
// ==========================================
add('git-reset','git reset','Deshace cambios moviendo el puntero de HEAD.',
  'El comando <code>git reset</code> mueve el puntero HEAD a un commit anterior, deshaciendo cambios. Puede afectar el staging area y el working directory según el modo elegido (soft, mixed, hard).',
  'git reset [modo] [commit]',
  [{flag:'--soft',description:'Mueve HEAD, mantiene staging y working directory intactos'},{flag:'--mixed',description:'Mueve HEAD y resetea staging, mantiene working directory (por defecto)'},{flag:'--hard',description:'Mueve HEAD, resetea staging Y working directory (¡peligro!)'},{flag:'--merge',description:'Resetea el merge para abortarlo'},{flag:'--keep',description:'Mantiene cambios en working directory (si no conflictúan)'}],
  [{desc:'Deshacer último commit (mantener cambios staged)',cmd:'git reset --soft HEAD~1'},{desc:'Deshacer último commit (mantener cambios sin staged)',cmd:'git reset HEAD~1'},{desc:'Deshacer último commit (perder cambios)',cmd:'git reset --hard HEAD~1'},{desc:'Ir a un commit específico',cmd:'git reset abc1234'}],
  [{desc:'Deshacer y volver al estado del último commit',cmd:'git reset --hard HEAD'},{desc:'Resetear un archivo específico',cmd:'git reset HEAD -- archivo.txt'},{desc:'Deshacer un merge',cmd:'git reset --hard HEAD@{1}'}],
  [{error:'fatal: Cannot hard reset in the middle of a merge',solution:'Usa git reset --merge o git merge --abort para cancelar el merge.'},{error:'warning: You are resetting to commit which is already on',solution:'Verifica el hash del commit destino.'}],
  ['--hard elimina cambios sin posibilidad de recuperación, ¡úsal con cuidado!','--soft es ideal para reorganizar commits','--mixed (por defecto) es el más versátil'],
  ['git-revert','git-checkout','git-stash'],
  [{q:'¿git reset o git revert?',a:'reset mueve el puntero HEAD (reescribe historial). revert crea un commit nuevo que deshace cambios. revert es seguro en ramas compartidas.'},{q:'¿Cómo recuperar un reset --hard?',a:'git reflog muestra el hash anterior. Usa git reset --hard HEAD@{1} para recuperarlo.'}]);

// ==========================================
// 19. git revert
// ==========================================
add('git-revert','git revert','Crea un commit que deshace cambios anteriores.',
  'El comando <code>git revert</code> crea un nuevo commit que invierte los cambios de un commit anterior. Es una forma segura de deshacer cambios sin reescribir el historial.',
  'git revert [commit]',
  [{flag:'--no-commit',description:'No crea commit automáticamente'},{flag:'-n',description:'Atajo para --no-commit'},{flag:'--edit',description:'Permite editar el mensaje del commit de revert'},{flag:'--abort',description:'Cancela un revert en progreso'},{flag:'--continue',description:'Continúa después de resolver conflictos'}],
  [{desc:'Revertir un commit',cmd:'git revert abc1234'},{desc:'Revertir último commit',cmd:'git revert HEAD'},{desc:'Revertir sin crear commit',cmd:'git revert --no-commit abc1234'},{desc:'Revertir varios commits',cmd:'git revert abc1234..def5678'}],
  [{desc:'Revertir merge commit',cmd:'git revert -m 1 commit_hash'},{desc:'Revertir y editar mensaje',cmd:'git revert --edit abc1234'}],
  [{error:'error: could not revert due to uncommitted changes',solution:'Haz stash o commit de los cambios actuales antes de revertir.'},{error:'CONFLICT',solution:'Resuelve los conflictos manualmente y haz git revert --continue.'}],
  ['Revert es seguro para ramas compartidas porque no reescribe historial','git revert -m 1 es necesario para revertir merge commits','--no-commit permite revisar antes de commitear el revert'],
  ['git-reset','git-log','git-push'],
  [{q:'¿git revert o git reset?',a:'revert crea un commit nuevo (seguro para ramas compartidas). reset mueve HEAD (solo para ramas personales).'},{q:'¿Cómo revertir un merge?',a:'git revert -m 1 hash del merge. El -m 1 indica el parent que quieres mantener.'}]);

// ==========================================
// 20. git log --oneline
// ==========================================
add('git-log-short','git log --oneline','Muestra el historial de commits en formato compacto.',
  'El comando <code>git log --oneline</code> muestra cada commit en una sola línea con el hash abreviado y el mensaje. Es la forma más rápida de ver el historial reciente del repositorio.',
  'git log --oneline [opciones]',
  [{flag:'-n NUM',description:'Muestra las últimas N entradas'},{flag:'--graph',description:'Agrega gráfico de ramas'},{flag:'--all',description:'Incluye commits de todas las ramas'},{flag:'--decorate',description:'Muestra etiquetas y ramas'},{flag:'--author="nombre"',description:'Filtra por autor'}],
  [{desc:'Últimos 10 commits',cmd:'git log --oneline -10'},{desc:'Historial con ramas',cmd:'git log --oneline --graph --all'},{desc:'Commits del autor',cmd:'git log --oneline --author="Juan"'},{desc:'Commits de los últimos 7 días',cmd:'git log --oneline --since="7 days ago"'}],
  [{desc:'Commits que tocaron un archivo',cmd:'git log --oneline --follow -- api.js'},{desc:'Historial de una rama',cmd:'git log --oneline feature/auth..main'}],
  [{error:'fatal: bad revision',solution:'Verifica la referencia o rango de commits.'}],
  ['Combina --oneline --graph --all para la vista más completa','--oneline es ideal para ver el historial rápido antes de un rebase','Usa -n para limitar la cantidad de resultados'],
  ['git-log','git-blame','git-show'],
  [{q:'¿git log --oneline o git log?',a:'--oneline es más rápido y compacto. El formato completo muestra autor, fecha y diff.'},{q:'¿Cómo ver solo mis commits?',a:'git log --oneline --author="$(git config user.name)"'}]);

// ==========================================
// 21. git blame
// ==========================================
add('git-blame','git blame','Muestra quién modificó cada línea de un archivo.',
  'El comando <code>git blame</code> muestra línea por línea quién escribió o modificó cada parte de un archivo, junto con el commit y la fecha. Esencial para entender la historia de un código.',
  'git blame [opciones] archivo',
  [{flag:'-L A,B',description:'Muestra solo las líneas del rango A a B'},{flag:'-e',description:'Muestra email del autor en lugar del nombre'},{flag:'-w',description:'Ignora cambios de whitespace'},{flag:'-C',description:'Detecta líneas movidas desde otros commits'},{flag:'--since=FECHA',description:'Solo blame de commits desde una fecha'}],
  [{desc:'Blame completo de un archivo',cmd:'git blame archivo.js'},{desc:'Blame de líneas específicas',cmd:'git blame -L 10,20 archivo.js'},{desc:'Blame con email',cmd:'git blame -e archivo.js'},{desc:'Blame ignorando espacios',cmd:'git blame -w archivo.js'}],
  [{desc:'Blame de código movido',cmd:'git blame -C archivo.js'},{desc:'Blame reciente',cmd:'git blame --since="2025-01-01" archivo.js'}],
  [{error:'fatal: file or path does not exist',solution:'El archivo no existe o no está rastreado por Git.'}],
  ['Blame es útil para encontrar al responsable de un bug','Usa -L para enfocarte en líneas específicas','Combina con git log para ver el contexto completo del commit'],
  ['git-log','git-show','git-log-short'],
  [{q:'¿Qué significa el resultado de blame?',a:'Cada línea muestra: hash del commit, autor, fecha y el contenido de la línea. Permite rastrear la historia de cada línea.'},{q:'¿Cómo ver el blame de un commit específico?',a:'git blame <commit> -- archivo.js muestra el blame en ese punto del tiempo.'}]);

// ==========================================
// 22. git show
// ==========================================
add('git-show','git show','Muestra los detalles de un commit.',
  'El comando <code>git show</code> muestra la información detallada de un commit incluyendo los cambios (diff), autor, fecha y mensaje. También puede mostrar el contenido de un objeto Git.',
  'git show [commit]',
  [{flag:'--stat',description:'Solo muestra archivos modificados'},{flag:'--name-only',description:'Solo nombres de archivos'},{flag:'-p, --patch',description:'Muestra el diff completo'},{flag:'--format=FORMATO',description:'Formato personalizado de salida'},{flag:'--diff-filter=ACDMR',description:'Filtra por tipo de cambio'}],
  [{desc:'Ver último commit',cmd:'git show'},{desc:'Ver commit específico',cmd:'git show abc1234'},{desc:'Solo archivos modificados',cmd:'git show --stat abc1234'},{desc:'Ver diff de un commit',cmd:'git show -p abc1234'}],
  [{desc:'Ver archivos en un commit',cmd:'git show --name-only abc1234'},{desc:'Ver el contenido de un archivo en un commit',cmd:'git show abc1234:archivo.js'}],
  [{error:'bad object abc1234',solution:'El hash del commit es incorrecto. Verifica con git log.'}],
  ['git show es como ver un commit en detalle','--stat es útil para ver rápidamente qué archivos cambiaron','Puedes ver archivos de commits pasados con git show hash:archivo'],
  ['git-log','git-blame','git-diff'],
  [{q:'¿git show o git log?',a:'git show muestra un commit específico en detalle. git log muestra una lista de commits.'},{q:'¿Cómo ver un archivo en un commit pasado?',a:'git show hash:ruta/archivo.js muestra el contenido del archivo en ese commit.'}]);

// ==========================================
// 23. git remote
// ==========================================
add('git-remote','git remote','Gestiona los repositorios remotos.',
  'El comando <code>git remote</code> gestiona los repositorios remotos conectados al repositorio local. Permite agregar, eliminar y modificar las referencias a servidores remotos.',
  'git remote [subcomando]',
  [{flag:'-v, --verbose',description:'Muestra URLs de los remotos'},{flag:'add NOMBRE URL',description:'Agrega un nuevo remoto'},{flag:'remove NOMBRE',description:'Elimina un remoto'},{flag:'rename VIEJO NUEVO',description:'Renombra un remoto'},{flag:'set-url NOMBRE URL',description:'Cambia la URL de un remoto'},{flag:'show NOMBRE',description:'Muestra información detallada del remoto'}],
  [{desc:'Listar remotos',cmd:'git remote'},{desc:'Listar con URLs',cmd:'git remote -v'},{desc:'Agregar remoto',cmd:'git remote add upstream https://github.com/otro/repo.git'},{desc:'Eliminar remoto',cmd:'git remote remove upstream'}],
  [{desc:'Renombrar remoto',cmd:'git remote rename origin github'},{desc:'Cambiar URL a SSH',cmd:'git remote set-url origin git@github.com:user/repo.git'},{desc:'Ver info del remoto',cmd:'git remote show origin'}],
  [{error:'error: remote origin already exists',solution:'Ya existe un remote llamado "origin". Usa otro nombre o elimina el existente.'}],
  ['origin es el nombre por defecto del remote principal','Agrega upstream para mantener sincronizado con el fork original','git remote -v es esencial para verificar configuración'],
  ['git-push','git-pull','git-fetch'],
  [{q:'¿Qué es upstream?',a:'Es un remote adicional que apunta al repositorio original cuando hiciste fork. Permite sincronizar cambios del proyecto original.'},{q:'¿Cómo cambiar la URL?',a:'git remote set-url origin git@github.com:user/repo.git para cambiar a SSH.'}]);

// ==========================================
// 24. git config
// ==========================================
add('git-config','git config','Configura opciones de Git.',
  'El comando <code>git config</code> establece configuraciones de Git a nivel de repositorio, usuario o global. Es esencial para configurar tu identidad, editor, alias y comportamiento.',
  'git config [nivel] [clave] [valor]',
  [{flag:'--global',description:'Configuración a nivel de usuario (~/.gitconfig)'},{flag:'--local',description:'Configuración del repositorio (por defecto)'},{flag:'--system',description:'Configuración del sistema'},{flag:'--list',description:'Muestra toda la configuración'},{flag:'--get',description:'Obtiene un valor de configuración'},{flag:'--unset',description:'Elimina una configuración'}],
  [{desc:'Configurar nombre',cmd:'git config --global user.name "Tu Nombre"'},{desc:'Configurar email',cmd:'git config --global user.email "tu@email.com"'},{desc:'Configurar editor',cmd:'git config --global core.editor "code --wait"'},{desc:'Ver configuración',cmd:'git config --list'}],
  [{desc:'Crear alias',cmd:'git config --global alias.st status'},{desc:'Configurar pull con rebase por defecto',cmd:'git config --global pull.rebase true'},{desc:'Configurar color',cmd:'git config --global color.ui auto'}],
  [{error:'error: invalid key',solution:'La clave de configuración no es válida. Verifica el formato.'}],
  ['Configura tu identidad después de instalar Git','--global afecta a todos los repos, --local solo al actual','Los alias ahorran tiempo: st=status, co=checkout, br=branch'],
  ['git-init','git-remote','git-clean'],
  [{q:'¿Dónde se guarda la configuración?',a:'Global: ~/.gitconfig. Local: .git/config en el repositorio. System: /etc/gitconfig.'},{q:'¿Cómo ver la configuración de un repositorio?',a:'git config --local --list o cat .git/config'}]);

// ==========================================
// 25. git clean
// ==========================================
add('git-clean','git clean','Elimina archivos no rastreados del working directory.',
  'El comando <code>git clean</code> elimina archivos del directorio de trabajo que no están rastreados por Git y no están en el staging area. Útil para limpiar el repositorio.',
  'git clean [opciones]',
  [{flag:'-f, --force',description:'Fuerza la eliminación (necesario para ejecutar)'},{flag:'-d',description:'Elimina directorios no rastreados'},{flag:'-x',description:'También elimina archivos ignorados (.gitignore)'},{flag:'-n, --dry-run',description:'Muestra qué se eliminaría sin hacerlo'},{flag:'-X',description:'Solo elimina archivos ignorados'}],
  [{desc:'Ver qué se eliminaría',cmd:'git clean -n'},{desc:'Eliminar archivos no rastreados',cmd:'git clean -f'},{desc:'Eliminar archivos y directorios',cmd:'git clean -fd'},{desc:'Eliminar archivos ignorados también',cmd:'git clean -fxd'}],
  [{desc:'Limpiar solo archivos ignorados',cmd:'git clean -fX'},{desc:'Limpieza completa',cmd:'git clean -fxd'}],
  [{error:'fatal: Clean requires the force option',solution:'Agrega -f para forzar: git clean -f (la limpieza destructiva requiere confirmación explícita).'},{error:'fatal: Cannot clean project directory',solution:'No estás en la raíz del proyecto o hay permisos incorrectos.'}],
  ['Siempre usa -n/--dry-run primero para ver qué se eliminará','git clean es destructivo, no hay recuperación fácil','Combina con git status para entender qué es rastreado y qué no'],
  ['git-reset','git-status','git-rm'],
  [{q:'¿git clean o git reset?',a:'reset deshace cambios en archivos rastreados. clean elimina archivos NO rastreados. Ambos juntos = limpieza completa.'},{q:'¿Cómo limpiar todo incluyendo ignorados?',a:'git clean -fxd elimina todos los archivos no rastreados e ignorados.'}]);

// ==========================================
// 26. git cherry-pick
// ==========================================
add('git-cherry-pick','git cherry-pick','Aplica un commit específico en la rama actual.',
  'El comando <code>git cherry-pick</code> toma los cambios de un commit específico y los aplica como un nuevo commit en la rama actual. Útil para trasplantar commits entre ramas.',
  'git cherry-pick [commit]',
  [{flag:'-n, --no-commit',description:'Aplica los cambios sin crear commit'},{flag:'-e, --edit',description:'Permite editar el mensaje del commit'},{flag:'--continue',description:'Continúa después de resolver conflictos'},{flag:'--abort',description:'Cancela el cherry-pick en progreso'}],
  [{desc:'Aplicar un commit',cmd:'git cherry-pick abc1234'},{desc:'Aplicar varios commits',cmd:'git cherry-pick abc1234 def5678'},{desc:'Aplicar sin crear commit',cmd:'git cherry-pick --no-commit abc1234'},{desc:'Aplicar rango de commits',cmd:'git cherry-pick abc1234..def5678'}],
  [{desc:'Aplicar un commit editado',cmd:'git cherry-pick --edit abc1234'},{desc:'Aplicar solo los cambios sin commit',cmd:'git cherry-pick --no-commit abc1234 && git commit'}],
  [{error:'CONFLICT',solution:'Resuelve los conflictos manualmente y ejecuta git cherry-pick --continue.'},{error:'error: commit abc1234 is a merge',solution:'No puedes cherry-pick un merge directamente. Usa -m 1 para especificar el parent.'}],
  ['Cherry-pick es ideal para portar fix de una rama a otra','Usa --no-commit para agrupar varios cherry-picks en un solo commit','Evita cherry-picks masivos, prefiere merge o rebase'],
  ['git-rebase','git-merge','git-log'],
  [{q:'¿Cuándo usar cherry-pick?',a:'Cuando necesitas un commit específico de otra rama sin fusionar toda la rama. Común para portar fixes de develop a main.'},{q:'¿Cherry-pick o merge?',a:'merge integra toda la rama. cherry-pick toma commits individuales. Usa merge para integrar ramas completas.'}]);

// ==========================================
// 27. git reflog
// ==========================================
add('git-reflog','git reflog','Muestra el historial de movimientos de HEAD.',
  'El comando <code>git reflog</code> muestra un registro de todas las actualizaciones de referencias (HEAD, ramas, etiquetas). Es el "deshacer" definitivo de Git, permitiendo recuperar commits "perdidos".',
  'git reflog [subcomando]',
  [{flag:'show',description:'Muestra el reflog de una rama (por defecto HEAD)'},{flag:'expire',description:'Elimina entradas antiguas del reflog'},{flag:'delete',description:'Elimina una entrada específica'},{flag:'-n NUM',description:'Muestra solo las últimas N entradas'}],
  [{desc:'Ver reflog completo',cmd:'git reflog'},{desc:'Ver últimas 5 entradas',cmd:'git reflog -5'},{desc:'Reflog de una rama',cmd:'git reflog show develop'},{desc:'Recuperar commit perdido',cmd:'git reflog && git checkout abc1234'}],
  [{desc:'Restaurar rama después de reset --hard',cmd:'git reflog && git reset --hard HEAD@{2}'},{desc:'Ver movimiento de una rama',cmd:'git reflog show feature/auth'}],
  [{error:'fatal: invalid reflog',solution:'Verifica el formato de la referencia (HEAD@{N}).'}],
  ['reflog es tu seguro contra resets accidentales','Las entradas expiran después de 90 días por defecto','reflog es local, no se comparte con el remoto'],
  ['git-reset','git-log','git-checkout'],
  [{q:'¿git log o git reflog?',a:'git log muestra commits de la rama actual. reflog muestra TODOS los movimientos de HEAD, incluyendo resets, checkouts, etc.'},{q:'¿Cómo recuperar un commit después de reset?',a:'git reflog muestra el hash anterior. Usa git reset --hard <hash> para recuperarlo.'}]);

// ==========================================
// 28. git rebase -i
// ==========================================
add('git-interactive-rebase','git rebase -i','Reorganiza commits de forma interactiva.',
  'El comando <code>git rebase -i</code> abre un editor con la lista de commits para reorganizar, editar, combinar (squash), reword o eliminar commits. Es la herramienta más poderosa para limpiar el historial.',
  'git rebase -i [commit-base]',
  [{flag:'pick',description:'Mantiene el commit como está'},{flag:'reword',description:'Permite editar el mensaje del commit'},{flag:'edit',description:'Permite modificar el contenido del commit'},{flag:'squash',description:'Combina con el commit anterior y fusiona mensajes'},{flag:'fixup',description:'Combina con el commit anterior descartando este mensaje'},{flag:'drop',description:'Elimina el commit'}],
  [{desc:'Rebase interactivo de los últimos 5 commits',cmd:'git rebase -i HEAD~5'},{desc:'Rebase desde un commit específico',cmd:'git rebase -i abc1234'},{desc:'Rebase interactivo sobre main',cmd:'git rebase -i main'}],
  [{desc:'Squash dos commits en uno',cmd:'git rebase -i HEAD~2  # marca segundo commit como squash'},{desc:'Reordenar commits',cmd:'git rebase -i HEAD~4  # cambia el orden de pick'},{desc:'Continuar después de resolver conflictos',cmd:'git rebase --continue'}],
  [{error:'CONFLICT',solution:'Resuelve los conflictos, git add . y luego git rebase --continue.'},{error:'error: Nothing to do',solution:'No hay commits para rebase sobre esa base.'}],
  ['NUNCA hagas rebase interactivo de commits que ya fueron push','Squash commits de trabajo en progreso antes de merge','edit permite dividir un commit en dos'],
  ['git-rebase','git-reset','git-log'],
  [{q:'¿Cuándo usar rebase interactivo?',a:'Antes de merge para limpiar commits: squash, reword, reordenar. Ideal para preparar una feature para revisión.'},{q:'¿Squash o fixup?',a:'squash fusiona los mensajes de ambos commits. fixup descarta el mensaje del commit actual.'}]);

// ==========================================
// 29. git bisect
// ==========================================
add('git-bisect','git bisect','Busca el commit que introdujo un bug.',
  'El comando <code>git bisect</code> usa búsqueda binaria sobre el historial de commits para encontrar el commit exacto que introdujo un bug o cambio no deseado.',
  'git bisect [subcomando]',
  [{flag:'start',description:'Inicia la sesión de bisect'},{flag:'good COMMIT',description:'Marca un commit como correcto (sin bug)'},{flag:'bad COMMIT',description:'Marca un commit con el bug'},{flag:'reset',description:'Termina la sesión y vuelve a HEAD'},{flag:'skip',description:'Omite un commit que no se puede probar'}],
  [{desc:'Iniciar bisect',cmd:'git bisect start'},{desc:'Marcar commit actual como malo',cmd:'git bisect bad'},{desc:'Marcar un commit conocido como bueno',cmd:'git bisect good abc1234'},{desc:'Terminar bisect',cmd:'git bisect reset'}],
  [{desc:'Bisect automático con script',cmd:'git bisect start HEAD abc1234 && git bisect run ./test.sh'},{desc:'Bisect con good y bad iniciales',cmd:'git bisect start HEAD v1.0.0 && git bisect bad && git bisect good v0.9.0'}],
  [{error:'fatal: Bad rev input',solution:'El hash del commit no es válido. Verifica con git log.'}],
  ['Bisect es extremadamente útil para encontrar regresiones en repositorios grandes','git bisect run automatiza la búsqueda con un script de prueba','Siempre termina con git reset para volver al estado original'],
  ['git-log','git-show','git-reflog'],
  [{q:'¿Cómo funciona bisect?',a:'Git checkouta un commit del medio. Tú dices si es bueno o malo. Git busca recursivamente hasta encontrar el commit problemático.'},{q:'¿Qué hace bisect run?',a:'Ejecuta un script automáticamente en cada commit. Si el script retorna 0 es good, cualquier otro es bad.'}]);

// ==========================================
// 30. git worktree
// ==========================================
add('git-worktree','git worktree','Gestiona múltiples working directories.',
  'El comando <code>git worktree</code> permite tener múltiples directorios de trabajo asociados al mismo repositorio. Ideal para trabajar en una feature mientras haces fix en otra rama sin cambiar de contexto.',
  'git worktree [subcomando]',
  [{flag:'add PATH RAMA',description:'Crea un nuevo worktree para una rama existente'},{flag:'add -b RAMA PATH',description:'Crea worktree con rama nueva'},{flag:'list',description:'Lista todos los worktrees'},{flag:'remove PATH',description:'Elimina un worktree'},{flag:'prune',description:'Limpia worktrees obsoletos'}],
  [{desc:'Crear worktree para rama existente',cmd:'git worktree add ../hotfix-rama hotfix/login'},{desc:'Crear worktree con rama nueva',cmd:'git worktree add -b feature/api ../api-branch'},{desc:'Listar worktrees',cmd:'git worktree list'},{desc:'Eliminar worktree',cmd:'git worktree remove ../hotfix-rama'}],
  [{desc:'Trabajar en dos ramas simultáneamente',cmd:'git worktree add ../rama-feature feature/payment && cd ../rama-feature'},{desc:'Limpiar worktrees obsoletos',cmd:'git worktree prune'}],
  [{error:'fatal: \'path\' is not a working tree',solution:'La ruta no es un worktree válido. Verifica con git worktree list.'},{error:'fatal: a]worktree already exists',solution:'Ya hay un worktree en esa ruta. Usa otra ruta.'}],
  ['Worktrees son ideales para review de PRs sin cambiar tu trabajo actual','Cada worktree tiene su propio directorio pero comparte el mismo .git','Usa git worktree prune después de eliminar worktrees manualmente'],
  ['git-branch','git-checkout','git-stash'],
  [{q:'¿worktree o stash + checkout?',a:'worktree permite trabajar en dos ramas simultáneamente sin stash ni checkout. Más eficiente para context switching.'},{q:'¿Cuándo usar worktrees?',a:'Cuando necesitas compilar o probar otra rama mientras trabajas en la actual, o para hacer code review sin interrumpir tu flujo.'}]);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/git.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Git cheatsheet entries');
