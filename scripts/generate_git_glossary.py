#!/usr/bin/env python3
import json
import os

path = r"C:\Users\Admon\Desktop\technology_stack\data\glossary\git.json"
terms = []


def add(
    title,
    slug,
    subcategory,
    level,
    shortDescription,
    description,
    importance,
    howItWorks,
    example,
    advantages,
    disadvantages,
    bestPractices,
    commonMistakes,
    relatedTools=None,
    relatedTutorials=None,
    relatedCheatSheets=None,
    relatedComparisons=None,
    faq=None,
    tags=None,
):
    terms.append(
        {
            "id": len(terms) + 1,
            "title": title,
            "slug": slug,
            "category": "Git",
            "subcategory": subcategory,
            "level": level,
            "shortDescription": shortDescription,
            "description": description,
            "importance": importance,
            "howItWorks": howItWorks,
            "example": example,
            "advantages": advantages,
            "disadvantages": disadvantages,
            "bestPractices": bestPractices,
            "commonMistakes": commonMistakes,
            "relatedTools": relatedTools or [],
            "relatedTutorials": relatedTutorials or [],
            "relatedCheatSheets": relatedCheatSheets or [],
            "relatedComparisons": relatedComparisons or [],
            "faq": faq or [],
            "tags": tags or [],
        }
    )


# ============================================================
# SUBCATEGORIA 1: COMANDOS BASICOS (15)
# ============================================================

add(
    "Inicializar Repositorio",
    "git-init",
    "Comandos Basicos",
    "Basico",
    "Crea un nuevo repositorio Git vacio o inicializa un directorio existente.",
    "El comando git init crea un nuevo subdirectorio .git en el directorio de trabajo actual. Este subdirectorio contiene todos los archivos necesarios para el repositorio, incluyendo objetos, referencias y plantillas de hooks. Se puede utilizar tanto para crear un repositorio nuevo como para convertir un directorio existente en un repositorio Git.",
    "Es el primer paso para empezar a utilizar Git en cualquier proyecto. Sin inicializar un repositorio, no es posible realizar commits ni crear ramas.",
    "Git crea el directorio .git con la estructura interna de archivos y directorios que almacenan los metadatos del repositorio.",
    "git init",
    "Permite comenzar a controlar versiones de un proyecto desde cero. Funciona en cualquier directorio.",
    "El directorio .git ocupa espacio en disco. Si se ejecuta en un directorio inapropiado puede causar confusion.",
    [
        "Ejecutar git init en el directorio raiz del proyecto",
        "Usar git init --bare para repositorios centrales en servidores",
        "Inicializar el repositorio antes de crear el primer commit",
    ],
    [
        "Ejecutar git init en un directorio que ya tiene un .git corrupto",
        "Inicializar un repositorio dentro de otro repositorio",
        "No crear un README o archivo inicial antes del primer commit",
    ],
    ["GitHub Desktop", "GitKraken", "SourceTree"],
    [],
    [],
    [],
    [
        "Que hace git init exactamente",
        "Que es un repositorio bare",
        "Puedo inicializar un repositorio dentro de otro",
    ],
    ["git", "init", "repository", "inicio"],
)

add(
    "Agregar Archivos al Staging",
    "git-add",
    "Comandos Basicos",
    "Basico",
    "Anade archivos al area de preparacion para el siguiente commit.",
    "El comando git add actualiza el indice usando el contenido actual del archivo de trabajo para preparar el contenido que se incluira en el siguiente commit. Permite agregar archivos individuales, multiples archivos o incluso todo el directorio. El staging area es un espacio intermedio entre el directorio de trabajo y el historial de commits.",
    "Es fundamental para controlar que cambios se incluyen en cada commit. Permite crear commits atomicos y organizados.",
    "Git toma una instantanea del archivo actual y la almacena en el indice. Cuando se ejecuta git commit, se crea un commit con el contenido del indice.",
    "git add archivo.txt\n git add src/\n git add .",
    "Permite crear commits parciales y organizados. Facilita la revision paso a paso de los cambios antes de confirmarlos.",
    "Puede generar commits confusos si se agregan demasiados archivos sin organizacion.",
    [
        "Agregar solo los archivos relacionados con la tarea actual",
        "Usar git add -p para agregar parches especificos de un archivo",
        "Revisar con git status antes de hacer commit",
    ],
    [
        "Agregar todos los archivos indiscriminadamente con git add .",
        "Olvidar agregar archivos nuevos antes del commit",
        "No usar git status para verificar que esta staged",
    ],
    ["Git GUI clients", "GitKraken"],
    [],
    [],
    [],
    [
        "Que es el staging area",
        "Cual es la diferencia entre git add y git commit",
        "Puedo deshacer un git add",
    ],
    ["git", "add", "staging", "index", "preparacion"],
)

add(
    "Confirmar Cambios",
    "git-commit",
    "Comandos Basicos",
    "Basico",
    "Registra los cambios del area de preparacion en el historial del repositorio.",
    "El comando git commit toma el contenido del indice y crea un nuevo objeto commit que representa el estado actual del repositorio. Cada commit tiene un identificador unico (hash SHA-1), un autor, una fecha y un mensaje descriptivo. Los commits forman un grafo aciclico dirigido que representa la historia del proyecto.",
    "Los commits son la base del control de versiones. Permiten guardar el estado del proyecto en un momento dado y compartir el trabajo con otros.",
    "Git toma el contenido del indice, le asigna un hash unico, un autor y un timestamp, y lo almacena como un objeto commit. El commit apunta al commit anterior.",
    'git commit -m "Mensaje descriptivo del cambio"\n git commit -am "Agregar y confirmar en un solo paso"',
    "Crea un punto de restauracion en el historial. Permite llevar un registro detallado de los cambios.",
    "Commits excesivos crean ruido en el historial. Commits demasiado grandes son dificiles de revertir.",
    [
        "Escribir mensajes de commit claros y concisos",
        "Crear commits atomicos que representen un cambio logico",
        "Usar el formato convencional de commits cuando se trabaja en equipo",
    ],
    [
        "Hacer commits con mensajes como fix o update",
        "Incluir cambios no relacionados en el mismo commit",
        "Hacer commits con codigo que no compila",
    ],
    ["Conventional Commits", "commitlint"],
    [],
    [],
    [],
    [
        "Como escribir buenos mensajes de commit",
        "Puedo modificar el ultimo commit",
        "Que es un commit ammend",
    ],
    ["git", "commit", "historial", "confirmar"],
)

add(
    "Ver Estado del Repositorio",
    "git-status",
    "Comandos Basicos",
    "Basico",
    "Muestra el estado del directorio de trabajo y del area de preparacion.",
    "El comando git status muestra el estado del arbol de trabajo y del area de preparacion. Indica que cambios estan staged, que cambios no estan staged y que archivos no estan siendo rastreados. Es una de las primeras herramientas que se utilizan despues de hacer modificaciones.",
    "Es la herramienta principal para entender el estado actual del repositorio. Sin ella seria facil cometer errores como olvidar archivos.",
    "Git compara el directorio de trabajo con el indice y el indice con el HEAD, generando reportes de diferencias en cada nivel.",
    "git status\n git status -s",
    "Proporciona informacion clara sobre el estado de los archivos. Es esencial para trabajar de forma organizada.",
    "En repositorios muy grandes puede ser lento. El formato por defecto puede ser verboso.",
    [
        "Ejecutar git status regularmente como parte del flujo de trabajo",
        "Usar git status -s para un formato abreviado",
        "Combinar con git diff para ver detalles de los cambios",
    ],
    [
        "No revisar el estado antes de hacer commit",
        "Ignorar archivos no rastreados importantes",
        "No usar el formato corto cuando se necesita rapidez",
    ],
    ["GitLens", "Git GUI clients"],
    [],
    [],
    [],
    [
        "Que significan las letras en git status -s",
        "Por que git status es lento",
        "Como configurar git status para que muestre colores",
    ],
    ["git", "status", "estado", "staging"],
)

add(
    "Ver Historial de Commits",
    "git-log",
    "Comandos Basicos",
    "Intermedio",
    "Muestra el historial de commits del repositorio con diferentes formatos.",
    "El comando git log muestra los commits del historial en orden cronologico inverso. Es altamente configurable con opciones de formato, filtrado y presentacion. Permite ver el hash, autor, fecha y mensaje de cada commit.",
    "Es la herramienta principal para navegar y entender la historia del proyecto. Permite auditar cambios y encontrar commits especificos.",
    "Git recorre la cadena de commits desde HEAD hacia atras, aplicando los filtros y formato especificados.",
    'git log\n git log --oneline\n git log --since="2 weeks ago"\n git log --author="Juan" --graph',
    "Ofrece gran flexibilidad para explorar la historia del proyecto. Permite buscar commits de diversas maneras.",
    "La salida por defecto puede ser abrumadora en repositorios grandes.",
    [
        "Usar git log --oneline para una vista resumida",
        "Filtrar por autor o fecha para encontrar commits especificos",
        "Usar --graph para visualizar la estructura de ramas",
    ],
    [
        "No usar filtros en repositorios con miles de commits",
        "Solo revisar el ultimo commit sin ver la historia completa",
        "No usar el formato grafico para entender la estructura",
    ],
    ["GitLens", "tig", "Git GUI clients"],
    [],
    [],
    [],
    [
        "Como buscar un commit por mensaje",
        "Como ver el historial de un archivo especifico",
        "Como ver el historial con diferencias",
    ],
    ["git", "log", "historial", "commits"],
)

add(
    "Ver Diferencias entre Versiones",
    "git-diff",
    "Comandos Basicos",
    "Basico",
    "Muestra las diferencias entre archivos, commits o areas de preparacion.",
    "El comando git diff muestra las diferencias entre varios estados del repositorio: entre el directorio de trabajo y el indice, entre el indice y el ultimo commit, o entre dos commits. Muestra las lineas agregadas, eliminadas y modificadas.",
    "Permite revisar los cambios con precision antes de confirmarlos. Es esencial para la revision de codigo y la depuracion de conflictos.",
    "Git compara los archivos utilizando el algoritmo de diferencias Myers, mostrando las lineas que cambiaron con indicadores de + para agregadas y - para eliminadas.",
    "git diff\n git diff --staged\n git diff HEAD\n git diff rama1..rama2",
    "Proporciona una vista detallada de los cambios a nivel de linea. Es compatible con diferentes comparaciones.",
    "Puede producir salidas muy extensas en cambios grandes.",
    [
        "Revisar las diferencias antes de cada commit",
        "Usar git diff --staged para ver lo que esta preparado para commit",
        "Configurar un difusor externo para mejor visualizacion",
    ],
    [
        "No revisar diferencias antes de hacer commit",
        "Ignorar las diferencias en archivos de configuracion",
        "No usar --stat para ver un resumen de los cambios",
    ],
    ["VS Code diff viewer", "Meld", "Beyond Compare", "IntelliJ IDEA"],
    [],
    [],
    [],
    [
        "Como ver diferencias entre dos commits",
        "Como configurar un difusor externo",
        "Que significan los simbolos + y - en el diff",
    ],
    ["git", "diff", "diferencias", "comparacion"],
)

add(
    "Ver Detalles de un Commit",
    "git-show",
    "Comandos Basicos",
    "Intermedio",
    "Muestra los detalles y diferencias de un commit especifico.",
    "El comando git show muestra informacion detallada sobre un commit especifico, incluyendo el hash, autor, fecha, mensaje y las diferencias introducidas. Tambien puede mostrar el contenido de archivos en una revision especifica y la informacion de un tag.",
    "Permite inspeccionar un commit en detalle, entender que cambios se introdujeron y en que contexto.",
    "Git busca el objeto commit en la base de datos, extrae su informacion y contenido, y muestra un formato con metadatos y diferencias.",
    "git show abc1234\n git show HEAD\n git show v1.0.0\n git show stash@{0}",
    "Proporciona informacion completa sobre un commit o referencia especifica.",
    "No muestra la historia completa del archivo, solo el commit especificado.",
    [
        "Usar con el hash completo o abreviado de un commit",
        "Combinar con git log para encontrar commits y luego inspeccionarlos",
        "Usar git show --stat para ver solo los archivos modificados",
    ],
    [
        "Usar git show sin especificar un commit valido",
        "No aprovechar --stat para resumenes rapidos",
        "Olvidar que git show tambien funciona con tags y stashes",
    ],
    ["tig", "GitLens"],
    [],
    [],
    [],
    [
        "Como ver el contenido de un archivo en un commit antiguo",
        "git show funciona con tags",
        "Como ver solo los archivos modificados",
    ],
    ["git", "show", "commit", "detalles"],
)

add(
    "Eliminar Archivos del Repositorio",
    "git-rm",
    "Comandos Basicos",
    "Basico",
    "Elimina archivos del directorio de trabajo y del area de preparacion.",
    "El comando git rm elimina archivos tanto del directorio de trabajo como del area de preparacion. Es la forma correcta de eliminar archivos de un repositorio Git. Si un archivo tiene cambios sin confirmar, Git se niega a eliminarlo a menos que se use --force.",
    "Es la forma correcta y segura de eliminar archivos de un repositorio Git.",
    "Git elimina el archivo del indice y del directorio de trabajo. La eliminacion queda registrada y se incluira en el proximo commit.",
    "git rm archivo.txt\n git rm -r directorio/\n git rm --cached archivo.txt",
    "Garantiza la sincronizacion entre el sistema de archivos y el repositorio. El flag --cached permite dejar el archivo en disco pero dejar de rastrearlo.",
    "La eliminacion es irreversible sin usar git restore. Puede causar perdida de trabajo no confirmado.",
    [
        "Usar git rm para archivos que deben eliminarse completamente",
        "Usar git rm --cached para dejar de rastrear sin eliminar del disco",
        "Verificar el estado con git status antes de eliminar",
    ],
    [
        "Usar rm del sistema operativo en lugar de git rm",
        "Eliminar archivos sin hacer commit de la eliminacion",
        "Usar --force sin verificar que no hay cambios importantes",
    ],
    [],
    [],
    [],
    [],
    [
        "Que diferencia hay entre git rm y git rm --cached",
        "Como recuperar un archivo eliminado con git rm",
        "Git rm elimina el archivo del disco",
    ],
    ["git", "rm", "eliminar", "archivos"],
)

add(
    "Renombrar o Mover Archivos",
    "git-mv",
    "Comandos Basicos",
    "Basico",
    "Renombra o mueve archivos manteniendo el seguimiento en el repositorio.",
    "El comando git mv mueve o renombra un archivo, directorio o enlace simbolico. Internamente ejecuta mv del sistema operativo y luego git add con el archivo nuevo y git rm con el antiguo.",
    "Mantener el historial de archivos renombrados es importante para entender la evolucion del proyecto.",
    "Git ejecuta la operacion de renombrado en el sistema de archivos y actualiza el indice para reflejar el cambio.",
    "git mv archivo_antiguo.txt archivo_nuevo.txt\n git mv directorio_viejo/ directorio_nuevo/",
    "Registra claramente las operaciones de renombrado. Git puede detectar renombrados incluso sin usar git mv.",
    "No aporta funcionalidad que Git no pueda inferir por si mismo en muchos casos.",
    [
        "Usar git mv para renombrar archivos de forma explicita",
        "Hacer commit del renombrado de forma separada para claridad",
        "Verificar con git status que el renombrado se registro correctamente",
    ],
    [
        "Renombrar archivos con mv del sistema sin usar git mv",
        "Renombrar multiples archivos en un solo commit sin razon clara",
        "No hacer commit del renombrado y dejar el repositorio inconsistente",
    ],
    [],
    [],
    [],
    [],
    [
        "Git detecta renombrados sin usar git mv",
        "Puedo mover archivos entre directorios",
        "Que pasa si uso mv del sistema en vez de git mv",
    ],
    ["git", "mv", "renombrar", "mover"],
)

add(
    "Desactivar Temporalmente un Archivo",
    "git-checkout",
    "Comandos Basicos",
    "Intermedio",
    "Restaura archivos del area de preparacion o cambia de rama.",
    "El comando git checkout tiene multiples funciones: restaurar archivos del area de preparacion, cambiar entre ramas o crear ramas nuevas. Aunque git restore y git switch fueron introducidos para las dos primeras funciones, checkout sigue siendo ampliamente utilizado.",
    "Es una herramienta versatile que permite navegar entre diferentes estados del repositorio.",
    "Git actualiza los archivos del directorio de trabajo para que coincidan con la version del commit o rama especificada.",
    "git checkout archivo.txt\n git checkout HEAD -- archivo.txt\n git checkout -b nueva-rama\n git checkout rama-existente",
    "Permite restaurar archivos individuales o navegar entre ramas de forma rapida.",
    "La sobrecarga de funciones puede causar confusion. Las nuevas alternativas son mas intuitivas.",
    [
        "Usar git restore para restaurar archivos individuales",
        "Usar git switch para cambiar de rama",
        "Entender las diferencias entre las diversas funciones de checkout",
    ],
    [
        "Usar checkout sin entender si se cambia de rama o se restaura un archivo",
        "Restaurar archivos sin verificar que no hay cambios importantes",
        "Crear ramas nuevas con checkout sin darse cuenta",
    ],
    ["VS Code", "GitKraken", "IntelliJ IDEA"],
    [],
    [],
    [],
    [
        "Cual es la diferencia entre git checkout y git restore",
        "Como restaurar un archivo a una version especifica",
        "Por que existen git restore y git switch si ya hay git checkout",
    ],
    ["git", "checkout", "restore", "rama", "cambiar"],
)

add(
    "Restaurar Archivos del Repositorio",
    "git-restore",
    "Comandos Basicos",
    "Basico",
    "Restaura archivos del directorio de trabajo a una version especifica.",
    "El comando git restore es la forma moderna y recomendada de restaurar archivos en el directorio de trabajo o en el area de preparacion. Fue introducido en Git 2.23 como alternativa mas clara a git checkout.",
    "Proporciona una forma clara y segura de deshacer cambios. Su introduccion resolvio la ambiguedad del comando git checkout.",
    "Git reemplaza el contenido del archivo especificado con la version almacenada en el commit indicado.",
    "git restore archivo.txt\n git restore --staged archivo.txt\n git restore --source=HEAD~1 archivo.txt",
    "Es mas intuitivo que git checkout para restaurar archivos. Separa claramente las funciones de restauracion.",
    "Solo funciona con archivos individuales o directorios, no con el estado completo.",
    [
        "Usar git restore --staged para deshacer git add",
        "Usar --source para restaurar a una version especifica",
        "Combinar con git status para identificar los archivos a restaurar",
    ],
    [
        "Restaurar archivos sin verificar que cambios se perderan",
        "No entender la diferencia entre --staged y sin --staged",
        "Usar --working-tree sin --staged cuando se necesita deshacer el staging",
    ],
    [],
    [],
    [],
    [],
    [
        "git restore deshace cambios permanentemente",
        "Puedo restaurar un archivo de hace 5 commits",
        "Que diferencia tiene con git checkout",
    ],
    ["git", "restore", "restaurar", "deshacer"],
)

add(
    "Guardar Cambios Temporalmente",
    "git-stash",
    "Comandos Basicos",
    "Intermedio",
    "Almacena los cambios del directorio de trabajo temporalmente para volver a ellos despues.",
    "El comando git stash guarda los cambios del directorio de trabajo y del area de preparacion en una pila de cambios temporales. Permite limpiar el directorio de trabajo para trabajar en otra tarea y luego restaurar los cambios almacenados.",
    "Es la herramienta ideal para gestionar interrupciones y cambios de contexto.",
    "Git crea un objeto commit especial que almacena los cambios y luego limpia el directorio de trabajo. Los stash se organizan en una pila.",
    'git stash\n git stash push -m "Descripcion"\n git stash list\n git stash pop\n git stash apply',
    "Permite cambiar de contexto rapidamente sin perder trabajo. Es simple de usar.",
    "Los stash pueden acumularse y causar confusion si no se gestionan bien. No incluye archivos no rastreados por defecto.",
    [
        "Dar descripciones claras con -m al hacer stash",
        "Usar git stash pop para aplicar y eliminar",
        "Limpiar stash antiguos regularmente",
    ],
    [
        "No usar descripciones y tener una pila de stash confusa",
        "Olvidar que los archivos nuevos no rastreados no se incluyen por defecto",
        "Hacer stash de cambios grandes y no volver a ellos",
    ],
    ["git-stash.sh", "GitGUI clients"],
    [],
    [],
    [],
    [
        "Que pasa con los archivos nuevos al hacer stash",
        "Como recuperar un stash eliminado",
        "git stash vs git stash -u",
    ],
    ["git", "stash", "temporal", "contexto", "pausar"],
)

add(
    "Etiquetar Commits",
    "git-tag",
    "Comandos Basicos",
    "Intermedio",
    "Crea, lista y administra etiquetas (tags) en commits especificos.",
    "El comando git tag permite crear, listar y gestionar etiquetas que marcan commits especificos, tipicamente para versiones de software. Los tags son referencias inmutables que apuntan a un commit concreto.",
    "Los tags son esenciales para marcar puntos importantes en la historia del proyecto como versiones de software.",
    "Git crea un objeto tag que apunta a un commit especifico. Los tags anotados crean un objeto tag completo, mientras que los ligeros solo crean una referencia directa.",
    'git tag v1.0.0\n git tag -a v1.0.0 -m "Version 1.0.0"\n git tag -l\n git tag -d v1.0.0\n git push origin v1.0.0',
    "Permite marcar versiones importantes de forma permanente. Los tags anotados proporcionan metadata adicional.",
    "Los tags ligeros no tienen metadata adicional. Los tags no se sincronizan con push por defecto.",
    [
        "Crear tags anotados en lugar de ligeros para releases",
        "Usar una convencion de nombrado consistente",
        "Hacer push de los tags al repositorio remoto despues de crearlos",
    ],
    [
        "Crear tags sin descripcion para releases importantes",
        "Olvidar hacer push de los tags al remoto",
        "Usar tags para marcar commits que no son versiones",
    ],
    ["GitHub Releases", "GitLab Releases", "semantic-release"],
    [],
    [],
    [],
    [
        "Cual es la diferencia entre tag ligero y anotado",
        "Como eliminar un tag del repositorio remoto",
        "Los tags se copian al hacer clone",
    ],
    ["git", "tag", "etiqueta", "versiones", "releases"],
)

add(
    "Resumen Corto del Historial",
    "git-shortlog",
    "Comandos Basicos",
    "Intermedio",
    "Muestra un resumen del historial de commits agrupado por autor.",
    "El comando git shortlog resume la salida de git log, agrupando los commits por autor y mostrando el numero de commits de cada uno. Es util para obtener una vista general de las contribuciones de cada miembro del equipo.",
    "Es una herramienta valiosa para gestores de proyecto que necesitan entender las contribuciones de cada miembro.",
    "Git toma la salida de git log, agrupa los commits por autor, cuenta la cantidad y muestra el resultado ordenado.",
    "git shortlog\n git shortlog -sn\n git shortlog -sn --all",
    "Proporciona estadisticas rapidas de contribucion por autor.",
    "No distingue entre commits grandes y pequenos. No muestra la calidad de las contribuciones.",
    [
        "Usar -sn para ordenar por numero de commits",
        "Combinar con git log --author para filtrar por autor especifico",
        "Usar --all para incluir commits de todas las ramas",
    ],
    [
        "Confiar ciegamente en las metricas de cantidad de commits",
        "No usar filtros y obtener un resumen demasiado general",
        "Olvidar que shortlog puede combinarse con otros comandos",
    ],
    [],
    [],
    [],
    [],
    [
        "Como ver las contribuciones por archivo",
        "Puedo exportar las estadisticas de shortlog",
        "Como comparar contribuciones entre dos autores",
    ],
    ["git", "shortlog", "estadisticas", "autores", "contribuciones"],
)

add(
    "Analisis de Autor por Linea",
    "git-blame",
    "Comandos Basicos",
    "Intermedio",
    "Muestra quien modifico cada linea de un archivo y cuando.",
    "El comando git blame recorre un archivo linea por linea y muestra el ultimo commit que modifico cada linea, incluyendo el autor, la fecha y el hash del commit.",
    "Es esencial para el mantenimiento de codigo y la comprension del contexto de cambios especificos.",
    "Git recorre cada linea del archivo y busca en el historial el ultimo commit que la modifico.",
    "git blame archivo.txt\n git blame -L 10,20 archivo.txt\n git blame -w archivo.txt",
    "Proporciona informacion detallada por linea de codigo. Es muy util para debugging y mantenimiento.",
    "Puede ser enganoso si se ha hecho rebase o squash.",
    [
        "Usar git blame junto con git log para ver el contexto completo",
        "Usar -L para limitar el analisis a un rango de lineas",
        "Usar -w para ignorar cambios de espacios en blanco",
    ],
    [
        "Usar blame para culpar a desarrolladores en lugar de entender el codigo",
        "No considerar que rebase puede cambiar la informacion de blame",
        "Usar blame en archivos muy grandes sin filtrar",
    ],
    ["git-hyper-blame", "tig", "GitLens"],
    [],
    [],
    [],
    [
        "Como ver quien escribio una funcion especifica",
        "git blame despues de rebase muestra informacion correcta",
        "Como ignorar cambios de espacios en blame",
    ],
    ["git", "blame", "responsabilidad", "autor", "lineas"],
)

# ============================================================
# SUBCATEGORIA 2: BRANCHING (12)
# ============================================================

add(
    "Crear y Listar Ramas",
    "git-branch",
    "Branching",
    "Basico",
    "Crea, lista, renombra y elimina ramas en el repositorio.",
    "El comando git branch es la herramienta principal para gestionar ramas en Git. Las ramas son punteros ligeros que apuntan a commits especificos, lo que las hace extremadamente rapidas de crear y alternar. Cada rama representa una linea de desarrollo independiente.",
    "Las ramas son el corazon del modelo de trabajo de Git. Permiten desarrollar funcionalidades de forma aislada y gestionar multiples versiones del proyecto.",
    "Git crea un nuevo puntero que apunta al commit actual. No crea una copia del codigo, sino un apuntador que se mueve automaticamente.",
    "git branch\n git branch nueva-rama\n git branch -m nombre-viejo nombre-nuevo\n git branch -d rama-a-eliminar\n git branch -a",
    "Es ligero y rapido. Las ramas en Git son simplemente archivos de texto con un hash.",
    [
        "Mantener las ramas con nombres descriptivos y consistentes",
        "Eliminar ramas fusionadas para mantener el repositorio limpio",
        "Usar git branch -a para ver todas las ramas incluyendo las remotas",
    ],
    [
        "Crear demasiadas ramas sin estrategia clara",
        "No eliminar ramas fusionadas y acumular ramas obsoletas",
        "No distinguir entre ramas locales y remotas",
    ],
    ["GitFlow", "GitHub Flow", "GitLab Flow"],
    [],
    [],
    [],
    [
        "Cuantas ramas debo mantener activas",
        "Como sincronizar ramas eliminadas en el remoto",
        "Que significa rama detached HEAD",
    ],
    ["git", "branch", "ramas", "branching"],
)

add(
    "Cambiar de Rama",
    "git-checkout-branch",
    "Branching",
    "Basico",
    "Cambia a otra rama existente o crea una nueva con el flag -b.",
    "El comando git checkout para ramas es una de las operaciones mas frecuentes en Git. Al cambiar de rama, Git actualiza el HEAD, el area de preparacion y el directorio de trabajo para que coincidan con la version de la rama seleccionada.",
    "Permite alternar entre diferentes lineas de desarrollo de forma rapida y eficiente.",
    "Git actualiza el puntero HEAD para apuntar a la nueva rama, y luego actualiza los archivos del directorio de trabajo.",
    "git checkout nombre-rama\n git checkout -b nueva-rama\n git checkout -b nueva-rama rama-remota",
    "Es rapido porque Git solo necesita actualizar los archivos que cambiaron entre las ramas.",
    [
        "Usar git switch para cambiar de rama en lugar de checkout",
        "Crear ramas con un nombre descriptivo",
        "Hacer commit o stash de los cambios antes de cambiar de rama",
    ],
    [
        "Cambiar de rama con cambios sin confirmar",
        "Crear ramas sin un prefijo descriptivo",
        "Olvidar hacer push de las ramas nuevas al remoto",
    ],
    ["git switch", "GitKraken", "VS Code branch selector"],
    [],
    [],
    [],
    [
        "Que pasa con los cambios sin confirmar al cambiar de rama",
        "Como crear una rama desde un commit especifico",
        "Cual es la diferencia entre checkout y switch",
    ],
    ["git", "checkout", "branch", "cambiar", "rama"],
)

add(
    "Cambiar de Rama con Switch",
    "git-switch",
    "Branching",
    "Basico",
    "Cambia de rama de forma clara y segura, separado de la restauracion de archivos.",
    "El comando git switch fue introducido en Git 2.23 como una alternativa mas clara a git checkout para la funcion de cambio de rama. Solo se enfoca en cambiar entre ramas y crear ramas nuevas.",
    "Resuelve la confusion causada por la sobrecarga de funciones de git checkout. Es la forma recomendada en versiones modernas.",
    "Git actualiza el HEAD para apuntar a la rama especificada y actualiza el directorio de trabajo.",
    "git switch nombre-rama\n git switch -c nueva-rama\n git switch -c nueva-rama rama-origen",
    "Es mas intuitivo que checkout porque solo maneja una funcion.",
    [
        "Usar git switch como reemplazo de checkout para cambio de rama",
        "Usar git restore para restaurar archivos en lugar de checkout",
        "Crear ramas con -c directamente desde switch",
    ],
    [
        "Usar checkout para cambiar de rama cuando switch esta disponible",
        "No actualizar Git a una version que soporte switch",
        "Usar switch sin conocer que es el reemplazo moderno",
    ],
    [],
    [],
    [],
    [],
    [
        "Git switch reemplaza completamente a checkout",
        "Puedo crear una rama desde un tag con switch",
        "Cuando debo usar checkout vs switch",
    ],
    ["git", "switch", "branch", "cambiar", "rama"],
)

add(
    "Fusionar Ramas",
    "git-merge",
    "Branching",
    "Intermedio",
    "Integra los cambios de una rama en la rama actual.",
    "El comando git merge integra los cambios de una o mas ramas en la rama actual. Git analiza las historias de ambas ramas y determina la mejor estrategia de fusion: fast-forward, merge commit o squash.",
    "Es la forma principal de integrar trabajo de ramas diferentes. Permite combinar funcionalidades desarrolladas en paralelo.",
    "Git encuentra el punto de divergencia entre las ramas, compara los cambios realizados en cada rama y los combina.",
    "git merge rama-destino\n git merge --no-ff rama-destino\n git merge --squash rama-destino",
    "Es rapido y eficiente. Git maneja automaticamente la mayoria de las fusiones.",
    [
        "Hacer merge frecuente de la rama principal para evitar divergencias",
        "Usar --no-ff para crear un commit de fusion explicito",
        "Revisar las diferencias antes de hacer merge",
    ],
    [
        "Hacer merge de ramas muy divergentes sin rebase previo",
        "No resolver conflictos correctamente",
        "Hacer merge de codigo que no pasa los tests",
    ],
    ["GitHub", "GitLab", "Bitbucket", "IntelliJ IDEA merge tool"],
    [],
    [],
    [],
    [
        "Cuando usar merge vs rebase",
        "Como resolver conflictos de merge",
        "Que es --no-ff y cuando usarlo",
    ],
    ["git", "merge", "fusionar", "integrar"],
)

add(
    "Rebase de Ramas",
    "git-rebase",
    "Branching",
    "Avanzado",
    "Reaplica los commits de una rama sobre otra base, creando un historial lineal.",
    "El comando git rebase toma los commits de la rama actual y los reaplica sobre la rama objetivo, creando una historia lineal. A diferencia de merge, rebase reescribe el historial moviendo los commits a una nueva base.",
    "Permite mantener un historial lineal y limpio, lo que facilita la lectura y el debugging.",
    "Git identifica los commits unicos de la rama actual, los guarda temporalmente, actualiza la rama a la version mas reciente de la base, y reaplica cada commit uno por uno.",
    "git rebase rama-base\n git rebase --onto nueva-base rama-antigua rama-actual\n git rebase -i HEAD~5",
    "Crea un historial lineal y limpio. Elimina los commits de fusion innecesarios.",
    [
        "Solo hacer rebase en ramas locales no compartidas",
        "Usar rebase interactivo para limpiar commits antes de merge",
        "Hacer rebase frecuente de la rama principal para minimizar conflictos",
    ],
    [
        "Hacer rebase en ramas compartidas o publicas",
        "No resolver conflictos correctamente durante rebase",
        "Usar rebase sin entender que reescribe el historial",
    ],
    ["git-rebase", "GitKraken rebase tool", "IntelliJ IDEA"],
    [],
    [],
    [],
    [
        "Cuando usar rebase vs merge",
        "Es seguro hacer rebase en ramas publicas",
        "Como abortar un rebase con conflictos",
    ],
    ["git", "rebase", "reaplicar", "historial", "lineal"],
)

add(
    "Seleccionar Commits Especificos",
    "git-cherry-pick",
    "Branching",
    "Avanzado",
    "Aplica los cambios de un commit especifico a la rama actual.",
    "El comando git cherry-pick toma los cambios introducidos por un commit especifico y los aplica como un nuevo commit en la rama actual. Es util para aplicar correcciones de una rama a otra sin fusionar toda la rama.",
    "Permite aplicar cambios especificos entre ramas sin necesidad de fusionar toda la rama.",
    "Git extrae las diferencias del commit especificado, las aplica al commit actual de HEAD y crea un nuevo commit.",
    "git cherry-pick abc1234\n git cherry-pick abc1234..def5678\n git cherry-pick --no-commit abc1234",
    "Permite una integracion selectiva y precisa de cambios. Es rapido y no afecta el resto del historial.",
    [
        "Usar cherry-pick para backports y correcciones de seguridad",
        "Verificar con git log que el commit seleccionado es el correcto",
        "Resolver conflictos cuidadosamente y testear despues del cherry-pick",
    ],
    [
        "Cherry-pick commits que ya estan en la rama destino",
        "No verificar si el commit es el correcto antes de cherry-pick",
        "Cherry-pick multiples commits sin una estrategia clara",
    ],
    [],
    [],
    [],
    [],
    [
        "Cuando usar cherry-pick vs merge",
        "Como cherry-pick multiples commits",
        "Que pasa con los archivos modificados por el commit",
    ],
    ["git", "cherry-pick", "seleccionar", "aplicar", "commit"],
)

add(
    "Eliminar Ramas",
    "git-branch-delete",
    "Branching",
    "Basico",
    "Elimina ramas locales o remotas que ya no se necesitan.",
    "El comando git branch -d elimina ramas locales que ya han sido fusionadas. La version -D elimina sin verificar fusion. La limpieza regular de ramas obsoletas es esencial para mantener un repositorio organizado.",
    "Mantiene el repositorio limpio y organizado. Las ramas acumuladas dificultan la navegacion.",
    "Git verifica si la rama ha sido fusionada (con -d) y elimina el puntero. Con -D, elimina sin verificar.",
    "git branch -d rama-a-eliminar\n git branch -D rama-no-fusionada\n git push origin --delete rama-remota",
    "Ayuda a mantener el repositorio limpio. -d es seguro porque verifica la fusion.",
    [
        "Eliminar ramas regularmente despues de fusionarlas",
        "Usar -d para verificar que la rama fue fusionada",
        "Eliminar tambien las ramas en el remoto despues de las locales",
    ],
    [
        "Eliminar ramas con trabajo no fusionado usando -D",
        "No eliminar ramas obsoletas y acumular decenas de ramas",
        "Olvidar eliminar las ramas en el remoto despues de las locales",
    ],
    ["git branch -a", "GitHub branch management"],
    [],
    [],
    [],
    [
        "Como recuperar una rama eliminada",
        "Como eliminar multiples ramas a la vez",
        "Que pasa si elimino una rama que no fue fusionada",
    ],
    ["git", "branch", "delete", "eliminar", "limpiar"],
)

add(
    "Fusion Fast-Forward",
    "fast-forward-merge",
    "Branching",
    "Intermedio",
    "Tipo de merge que mueve el puntero sin crear un commit de fusion.",
    "Un fast-forward merge ocurre cuando la rama destino no tiene commits nuevos desde que se creo la rama fuente. Git simplemente mueve el puntero hacia adelante. No crea un nuevo commit de fusion.",
    "Es el merge mas simple y limpio. Produce un historial lineal sin commits de fusion innecesarios.",
    "Git verifica que no existan commits en la rama destino que no esten en la rama fuente, y actualiza el puntero.",
    "git merge rama-feature\n git merge --no-ff rama-feature",
    "Es extremadamente rapido porque solo actualiza un puntero.",
    [
        "Usar fast-forward cuando se quiere un historial lineal",
        "Usar --no-ff cuando se quiere registrar explicitamente la integracion",
        "Hacer merge frecuente para que fast-forward sea posible",
    ],
    [
        "Esperar un merge commit cuando fast-forward es el resultado",
        "No entender por que no se crea un commit de fusion",
        "No usar --no-ff cuando se necesita un registro explicito",
    ],
    [],
    [],
    [],
    [],
    [
        "Cuando Git hace fast-forward vs merge commit",
        "Como forzar un merge commit incluso cuando fast-forward es posible",
        "Es mejor historial lineal o con merge commits",
    ],
    ["git", "merge", "fast-forward", "lineal"],
)

add(
    "Commit de Fusion",
    "merge-commit",
    "Branching",
    "Intermedio",
    "Commit especial que tiene dos o mas padres, resultante de un merge.",
    "Un merge commit es un commit especial que tiene dos o mas commits padres, representando la integracion de dos ramas diferentes. Se crea cuando un merge no puede ser fast-forward.",
    "Los merge commits son importantes porque documentan explicitamente cuando y como se integraron diferentes lineas de desarrollo.",
    "Git crea un nuevo objeto commit con dos padres: el ultimo commit de la rama destino y el ultimo de la rama fuente.",
    "git merge --no-ff rama-feature",
    "Documenta la integracion de ramas. Permite rastrear el origen de los cambios de cada rama.",
    [
        "Usar merge commits para ramas de larga duracion",
        "Escribir mensajes de merge commit descriptivos",
        "Usar --no-ff para forzar merge commits en ramas importantes",
    ],
    [
        "Mezclar merge commits con fast-forward inconsistentemente",
        "No escribir mensajes de merge commit utiles",
        "Crear demasiados merge commits innecesarios",
    ],
    [],
    [],
    [],
    [],
    [
        "Como distinguir un merge commit de un commit normal",
        "Cuando usar merge commit vs fast-forward",
        "Como ver los padres de un merge commit",
    ],
    ["git", "merge", "commit", "fusion"],
)

add(
    "Fusion Squash",
    "squash-merge",
    "Branching",
    "Intermedio",
    "Combina todos los commits de una rama en un solo commit antes de fusionar.",
    "Un squash merge toma todos los commits de la rama fuente y los combina en un unico commit antes de fusionarlos en la rama destino. Esto produce un historial limpio con un solo commit.",
    "Produce el historial mas limpio posible al consolidar todo el trabajo de una feature en un commit.",
    "Git toma todos los commits unicos de la rama fuente, los comprime en un solo conjunto de cambios y los aplica como un unico commit.",
    'git merge --squash rama-feature\n git commit -m "Implementar funcionalidad X"',
    "Historial extremadamente limpio. Un commit por feature facilita la revision y el revert.",
    [
        "Usar squash merge para ramas de feature con muchos commits pequenos",
        "Escribir un mensaje de commit claro que resuma todo el trabajo",
        "Asegurar que los tests pasan antes del squash merge",
    ],
    [
        "Usar squash merge en ramas compartidas",
        "No escribir un mensaje descriptivo al consolidar muchos commits",
        "Squash commits que ya fueron revisados individualmente",
    ],
    ["GitHub squash merge", "GitLab merge commit squash"],
    [],
    [],
    [],
    [
        "Cuando usar squash merge vs merge normal",
        "Se pueden recuperar los commits originales despues de squash",
        "Como funciona squash merge en GitHub",
    ],
    ["git", "squash", "merge", "consolidar", "limpiar"],
)

add(
    "Abortar una Fusion en Progreso",
    "git-merge-abort",
    "Branching",
    "Basico",
    "Cancela una operacion de merge en curso y restaura el estado anterior.",
    "El comando git merge --abort cancela una operacion de merge que esta en progreso, tipicamente cuando se encuentran conflictos. Restaura el repositorio al estado exacto anterior al merge.",
    "Proporciona una salida segura cuando un merge presenta conflictos irresolubles.",
    "Git restaura el HEAD, el indice y el directorio de trabajo al estado que tenian antes del merge.",
    "git merge --abort",
    "Permite deshacer un merge sin riesgo. El repositorio vuelve exactamente al estado anterior.",
    [
        "Usar merge --abort cuando los conflictos son demasiado complejos",
        "Verificar con git status que el repositorio se restauro correctamente",
        "Considerar rebase --abort si el problema es durante un rebase",
    ],
    [
        "No saber que merge --abort existe cuando se necesita",
        "Resolver conflictos incorrectamente en lugar de abortar",
        "No verificar el estado del repositorio despues de abortar",
    ],
    [],
    [],
    [],
    [],
    [
        "Merge --abort funciona despues de resolver conflictos",
        "Que pasa con los archivos resueltos al abortar",
        "Hay equivalente para rebase",
    ],
    ["git", "merge", "abort", "cancelar", "deshacer"],
)

add(
    "Resolucion de Conflictos",
    "conflict-resolution",
    "Branching",
    "Avanzado",
    "Proceso para resolver manualmente las incompatibilidades entre ramas.",
    "La resolucion de conflictos ocurre cuando Git no puede fusionar automaticamente cambios de dos ramas porque ambas modificaron las mismas lineas. Git marca los conflictos con marcadores especiales y espera que el desarrollador resuelva manualmente.",
    "Los conflictos son inevitables en el desarrollo colaborativo. Saber resolverlos correctamente es fundamental.",
    "Git detecta que dos ramas modificaron las mismas lineas, marca el conflicto con marcadores especiales y pone el archivo en estado unmerged.",
    "# Durante un merge:\n # Editar el archivo eliminando los marcadores de conflicto\n # Seleccionar la version correcta\n # git add archivo.txt\n # git commit",
    "Es una habilidad fundamental. La resolucion correcta garantiza la integridad del codigo.",
    [
        "Resolver conflictos lo antes posible despues de que aparezcan",
        "Usar herramientas de resolucion visual como VS Code o IntelliJ",
        "Verificar que el codigo funciona correctamente despues de resolver",
    ],
    [
        "Resolver conflictos sin entender el contexto de ambos lados",
        "No testear despues de resolver conflictos",
        "Ignorar marcadores de conflicto en el codigo final",
    ],
    ["VS Code merge editor", "IntelliJ merge tool", "Beyond Compare", "Meld", "KDiff3"],
    [],
    [],
    [],
    [
        "Como configurar un merge tool visual",
        "Que son los marcadores de conflicto",
        "Como evitar conflictos frecuentes",
    ],
    ["git", "merge", "conflictos", "resolucion", "merge"],
)

# ============================================================
# SUBCATEGORIA 3: REMOTOS (12)
# ============================================================

add(
    "Gestionar Repositorios Remotos",
    "git-remote",
    "Remotos",
    "Basico",
    "Administra las conexiones con repositorios remotos.",
    "El comando git remote permite gestionar las conexiones con repositorios remotos. Muestra, agrega, renombra y elimina referencias a repositorios remotos. Son esenciales para la colaboracion y el backup.",
    "Es la herramienta fundamental para gestionar las conexiones con servidores remotos.",
    "Git almacena las URLs y configuraciones de los repositorios remotos en el archivo .git/config.",
    "git remote -v\n git remote add origin https://github.com/usuario/repo.git\n git remote rename origin upstream\n git remote remove origin",
    "Permite gestionar multiples repositorios remotos de forma simple.",
    [
        "Configurar al menos un remoto (origin) despues de git init",
        "Usar nombres descriptivos para los remotos",
        "Verificar la configuracion con git remote -v",
    ],
    [
        "No configurar el remoto despues de git init",
        "Usar URLs incorrectas o desactualizadas",
        "Agregar multiples remotos sin entender su proposito",
    ],
    ["GitHub", "GitLab", "Bitbucket"],
    [],
    [],
    [],
    [
        "Que es origin en Git",
        "Como agregar un segundo remoto",
        "Como cambiar la URL de un remoto",
    ],
    ["git", "remote", "remoto", "servidor", "colaboracion"],
)

add(
    "Enviar Cambios al Remoto",
    "git-push",
    "Remotos",
    "Intermedio",
    "Envia commits locales al repositorio remoto.",
    "El comando git push envia commits locales a un repositorio remoto, actualizando las ramas y tags del servidor. Es la forma principal de compartir trabajo con el equipo.",
    "Es la operacion esencial para compartir trabajo y colaborar. Sin push, el trabajo solo existiria localmente.",
    "Git comprime los objetos que no existen en el remoto, los envia al servidor y actualiza las referencias de las ramas.",
    "git push\n git push origin rama-local\n git push --all origin\n git push --tags origin",
    "Permite compartir trabajo de forma rapida y segura. Es selectivo.",
    [
        "Hacer pull antes de push para evitar conflictos",
        "Usar git push -u para establecer ramas de seguimiento",
        "Verificar que los tests pasan antes de push",
    ],
    [
        "Usar --force sin verificar las consecuencias",
        "Hacer push de ramas personales a la rama principal",
        "No hacer pull antes de push y recibir rechazos",
    ],
    ["GitHub", "GitLab", "Bitbucket", "CI/CD pipelines"],
    [],
    [],
    [],
    [
        "Por que mi push fue rechazado",
        "Como enviar una nueva rama al remoto",
        "Cuando usar --force vs --force-with-lease",
    ],
    ["git", "push", "enviar", "remoto", "subir"],
)

add(
    "Obtener y Fusionar Cambios Remotos",
    "git-pull",
    "Remotos",
    "Intermedio",
    "Descarga e integra los cambios del repositorio remoto a la rama local.",
    "El comando git pull es una combinacion de git fetch y git merge. Descarga los cambios del repositorio remoto y los integra automaticamente en la rama actual.",
    "Es la operacion mas frecuente para mantener el trabajo local actualizado con el remoto.",
    "Git ejecuta internamente un git fetch para descargar cambios y luego un git merge para integrarlos.",
    "git pull\n git pull origin main\n git pull --rebase origin main",
    "Mantiene el trabajo local sincronizado con el remoto de forma simple.",
    [
        "Hacer pull frecuentemente para minimizar divergencias",
        "Usar git pull --rebase para un historial lineal",
        "Hacer stash o commit de los cambios locales antes de pull",
    ],
    [
        "Hacer pull con cambios sin confirmar",
        "No hacer pull frecuentemente y acumular divergencias",
        "No entender la diferencia entre pull y pull --rebase",
    ],
    ["GitHub Desktop", "GitKraken", "VS Code"],
    [],
    [],
    [],
    [
        "Cuando usar pull vs pull --rebase",
        "Que pasa si hay conflictos al hacer pull",
        "Puedo hacer pull de una rama especifica",
    ],
    ["git", "pull", "obtener", "sincronizar", "descargar"],
)

add(
    "Descargar Cambios del Remoto",
    "git-fetch",
    "Remotos",
    "Intermedio",
    "Descarga los cambios del repositorio remoto sin integrarlos automaticamente.",
    "El comando git fetch descarga todos los cambios del repositorio remoto a la base de datos local sin integrarlos en el directorio de trabajo. Es la forma segura de obtener cambios para inspeccionarlos antes de integrarlos.",
    "Es mas seguro que git pull porque no modifica el trabajo local. Permite revisar los cambios antes de integrarlos.",
    "Git se conecta al repositorio remoto, descarga objetos nuevos y actualiza las referencias de las ramas de seguimiento.",
    "git fetch origin\n git fetch --all\n git fetch origin rama-especifica",
    "Es seguro porque no modifica el trabajo local. Permite inspeccionar antes de integrar.",
    [
        "Usar fetch para revisar cambios antes de integrarlos",
        "Combinar con git log origin/main para ver cambios remotos",
        "Usar fetch --all para sincronizar todos los remotos",
    ],
    [
        "Usar fetch cuando se necesita integrar cambios rapidamente",
        "No revisar los cambios despues de fetch",
        "Olvidar que fetch solo actualiza referencias, no el directorio de trabajo",
    ],
    [],
    [],
    [],
    [],
    [
        "Cual es la diferencia entre fetch y pull",
        "Como ver los cambios de fetch antes de merge",
        "fetch descarga todo el historial",
    ],
    ["git", "fetch", "descargar", "remoto", "inspeccionar"],
)

add(
    "Clonar un Repositorio",
    "git-clone",
    "Remotos",
    "Basico",
    "Crea una copia local completa de un repositorio remoto.",
    "El comando git clone crea una copia local completa de un repositorio remoto, incluyendo todo el historial de commits, ramas y tags. Configura automaticamente el remoto origin y crea una rama principal.",
    "Es el punto de entrada para trabajar con repositorios existentes.",
    "Git crea un directorio nuevo, ejecuta git init, agrega el remoto como origin, descarga todos los objetos y checkouta la rama principal.",
    "git clone https://github.com/usuario/repo.git\n git clone --depth 1 URL\n git clone -b rama-especifica URL",
    "Crea una copia completa con todo el historial. Configura el remoto automaticamente.",
    [
        "Clonar con HTTPS para autenticacion simple, SSH para frecuente",
        "Usar --depth 1 para clones superficiales",
        "Clonar directamente desde la rama que se necesita con -b",
    ],
    [
        "Clonar repositorios grandes sin --depth",
        "No verificar la URL antes de clonar",
        "Clonar en un directorio que ya tiene contenido",
    ],
    ["GitHub CLI", "GitLab CLI", "GitHub Desktop"],
    [],
    [],
    [],
    [
        "Como clonar solo una rama especifica",
        "Que es un clone superficial --depth",
        "Cuanto espacio ocupa un clone completo",
    ],
    ["git", "clone", "clonar", "copiar", "descargar"],
)

add(
    "Configurar el Origen",
    "git-origin",
    "Remotos",
    "Basico",
    "El remoto predeterminado que apunta al repositorio del que se clono.",
    "El nombre origin es la convencion para el remoto principal. Se configura automaticamente al clonar un repositorio. Representa la fuente principal del codigo.",
    "Es el punto de referencia principal para trabajar con el repositorio remoto.",
    'Git almacena la URL del origin en .git/config bajo la seccion [remote "origin"].',
    "git remote -v\n git push origin main\n git pull origin main",
    "Es el remoto estandar. Esta preconfigurado tras git clone.",
    [
        "Mantener la URL de origin actualizada",
        "Usar origin para el repositorio principal del proyecto",
        "Verificar la configuracion con git remote -v",
    ],
    [
        "Cambiar origin sin querer y perder la conexion al remoto",
        "Usar origin para referenciar un repositorio que no es el principal",
        "No verificar que apunta al repositorio correcto",
    ],
    [],
    [],
    [],
    [],
    [
        "Puedo cambiar el nombre de origin",
        "Que pasa si configuro origin con una URL incorrecta",
        "Como funciona origin con forks",
    ],
    ["git", "origin", "remoto", "configuracion"],
)

add(
    "Configurar el Upstream",
    "git-upstream",
    "Remotos",
    "Intermedio",
    "El remoto que apunta al repositorio original en un flujo de trabajo con forks.",
    "El upstream es el remoto que apunta al repositorio original del que se hizo un fork. Es esencial en el flujo de trabajo de fork para mantenerse sincronizado con el proyecto original.",
    "Es fundamental para mantener un fork actualizado con los cambios del repositorio original.",
    "Git almacena la URL del upstream como un remoto adicional que permite fetch y pull del repositorio original.",
    "git remote add upstream https://github.com/original/repo.git\n git fetch upstream\n git merge upstream/main",
    "Permite mantener sincronizado un fork con el repositorio original. Es esencial para contribuciones open source.",
    [
        "Configurar upstream despues de crear un fork",
        "Hacer fetch y merge de upstream regularmente",
        "Nunca hacer push directamente al upstream",
    ],
    [
        "Olvidar configurar upstream despues de fork",
        "Hacer push al upstream en lugar de al propio fork",
        "No sincronizar regularmente con upstream",
    ],
    ["GitHub fork", "GitLab fork"],
    [],
    [],
    [],
    [
        "Como sincronizar un fork con upstream",
        "Puedo hacer push al upstream de un fork",
        "Como configurar upstream para multiples ramas",
    ],
    ["git", "upstream", "fork", "sincronizar", "contribuir"],
)

add(
    "Ramas de Seguimiento Remoto",
    "remote-tracking-branches",
    "Remotos",
    "Intermedio",
    "Referencias locales que reflejan el estado de las ramas en el repositorio remoto.",
    "Las ramas de seguimiento remoto son referencias locales que representan el estado de las ramas en el repositorio remoto. Se crean automaticamente al hacer fetch o clone. Tienen el formato nombre-remoto/rama.",
    "Permiten conocer el estado del repositorio remoto sin conexion. Son la base para push, pull y merge con el remoto.",
    "Git crea archivos de referencia en .git/refs/remotes/ que almacenan los hashes de los commits de las ramas remotas.",
    "git branch -a\n git log origin/main",
    "Proporcionan visibilidad del estado remoto sin conexion. Se actualizan automaticamente.",
    [
        "Hacer fetch regularmente para mantener las referencias actualizadas",
        "Usar git branch -a para ver tanto locales como remotas",
        "Entender que las ramas remotas son solo referencias",
    ],
    [
        "Intentar hacer checkout directamente a una rama remota sin crear local",
        "No hacer fetch y tener referencias desactualizadas",
        "Confundir ramas de seguimiento remoto con ramas locales",
    ],
    [],
    [],
    [],
    [],
    [
        "Como crear una rama local que siga a una remota",
        "Que pasa con las ramas remotas que ya no existen",
        "Como ver las ramas de seguimiento de una rama local",
    ],
    ["git", "remote", "tracking", "seguimiento", "ramas"],
)

add(
    "Forzar el Envio de Cambios",
    "git-push-force",
    "Remotos",
    "Avanzado",
    "Sobrescribe el historial remoto con los cambios locales.",
    "El comando git push --force sobrescribe la rama remoto con la version local, descartando cualquier commit que exista en el remoto pero no en la local. Es extremadamente peligroso. La version segura es --force-with-lease.",
    "Es una herramienta de ultimo recurso que debe usarse con extrema precaucion.",
    "Git ignora la verificacion de que el remoto tiene commits nuevos y fuerza la actualizacion de la rama remota.",
    "git push --force origin main\n git push --force-with-lease origin main",
    "Permite corregir historial reescrito. Es necesario despues de rebase en ramas compartidas.",
    [
        "Usar --force-with-lease en lugar de --force cuando sea posible",
        "Nunca hacer --force en ramas compartidas sin coordinar con el equipo",
        "Verificar con git log que el remoto no tiene commits nuevos",
    ],
    [
        "Hacer --force en la rama principal",
        "Usar --force sin entender que sobrescribe trabajo remoto",
        "No usar --force-with-lease como alternativa segura",
    ],
    ["Git hooks", "Branch protection rules"],
    [],
    [],
    [],
    [
        "Cuando se justifica usar push --force",
        "Que es --force-with-lease y como funciona",
        "Como recuperar trabajo perdido por un force push",
    ],
    ["git", "push", "force", "sobrescribir", "peligroso"],
)

add(
    "Establecer Rama de Seguimiento",
    "git-push-set-upstream",
    "Remotos",
    "Basico",
    "Crea una rama en el remoto y la configura como rama de seguimiento.",
    "El comando git push -u envia la rama local al remoto y la configura como rama de seguimiento. Despues de esto, git push y pull sin argumentos funcionaran automaticamente con esa rama.",
    "Establece la conexion entre ramas locales y remotas de forma permanente.",
    "Git envia la rama al remoto y configura en .git/config que la rama local sigue a la rama remota.",
    "git push -u origin rama-nueva\n git push\n git pull",
    "Simplifica las operaciones futuras de push y pull.",
    [
        "Usar -u despues de crear una rama nueva",
        "Verificar la configuracion con git remote -v",
        "Mantener la configuracion actualizada si cambia la rama remota",
    ],
    [
        "Olvidar usar -u y tener que especificar rama y remoto cada vez",
        "Configurar upstream hacia el remoto incorrecto",
        "No verificar que la configuracion se establecio correctamente",
    ],
    [],
    [],
    [],
    [],
    [
        "Como quitar el seguimiento de una rama",
        "Puedo cambiar el upstream de una rama existente",
        "Que pasa si la rama remota ya existe",
    ],
    ["git", "push", "set-upstream", "upstream", "seguimiento"],
)

add(
    "Flujo de Trabajo con Fork",
    "fork-workflow",
    "Remotos",
    "Intermedio",
    "Modelo de colaboracion donde cada desarrollador tiene una copia personal del repositorio.",
    "El flujo de trabajo con fork es un modelo donde cada desarrollador crea una copia del repositorio principal en la plataforma de codigo. Los desarrolladores trabajan en sus forks y envian Pull Requests para integrar cambios.",
    "Permite que cualquiera contribuya a un proyecto sin necesidad de permisos de escritura en el repositorio principal.",
    "El desarrollador hace fork, clona su fork, configura upstream, crea ramas de feature, hace push a su fork y crea un Pull Request.",
    "# Flujo tipico:\n # 1. Fork en GitHub/GitLab\n # 2. git clone URL-de-mi-fork\n # 3. git remote add upstream URL-del-original\n # 4. git checkout -b feature/nueva-funcionalidad\n # 5. git push origin feature/nueva-funcionalidad\n # 6. Crear Pull Request",
    "Es el estandar para open source. Permite contribuciones sin permisos especiales.",
    [
        "Mantener el fork sincronizado con upstream regularmente",
        "Crear ramas de feature nuevas para cada contribucion",
        "Usar Pull Requests en lugar de push directo",
    ],
    [
        "No sincronizar fork con upstream regularmente",
        "Hacer commits en la rama main del fork",
        "No crear ramas nuevas para diferentes features",
    ],
    ["GitHub", "GitLab", "Bitbucket"],
    ["Fork workflow vs branch workflow"],
    [],
    [
        "Como sincronizar mi fork con el upstream",
        "Cuando usar fork vs branch en el mismo repositorio",
        "Como contribuir a un proyecto open source",
    ],
    ["git", "fork", "colaboracion", "open-source", "pull-request"],
)

add(
    "Flujo de Trabajo con Pull Request",
    "pull-request-workflow",
    "Remotos",
    "Intermedio",
    "Mecanismo para proponer, revisar y discutir cambios antes de integrarlos.",
    "Un Pull Request es una solicitud formal para integrar cambios de una rama en otra. Es el punto central del flujo de trabajo colaborativo moderno. Permite al autor proponer cambios, recibir feedback y ejecutar checks automatizados.",
    "Es el mecanismo estandar para la revision de codigo y la integracion de cambios en equipo.",
    "El autor crea un PR desde su rama hacia la rama destino. Los revisores examinan los cambios, comentan y los checks de CI/CD se ejecutan.",
    "git checkout -b feature/nueva-funcionalidad\n git push origin feature/nueva-funcionalidad\n # Crear PR en la interfaz web\n # Esperar reviews y approvals\n # Merge despues de la aprobacion",
    "Proporciona un proceso estructurado de revision. Permite discusion y feedback.",
    [
        "Escribir descripciones claras en los Pull Requests",
        "Mantener los PRs enfocados y de tamano manejable",
        "Revisar PRs de otros regularmente",
    ],
    [
        "Crear PRs gigantes con muchos cambios no relacionados",
        "No escribir descripcion o contexto en el PR",
        "Ignorar el feedback de los revisores",
    ],
    ["GitHub PR", "GitLab MR", "Bitbucket PR", "Code review tools"],
    [],
    [],
    [],
    [
        "Como escribir un buen Pull Request",
        "Cuanto tiempo debe durar una revision de PR",
        "Como manejar PRs que necesitan muchos cambios",
    ],
    ["git", "pull-request", "merge-request", "review", "codigo"],
)

# ============================================================
# SUBCATEGORIA 4: HISTORIAL Y DIFERENCIAS (10)
# ============================================================

add(
    "Historial Compacto de Commits",
    "git-log-oneline",
    "Historial y Diferencias",
    "Basico",
    "Muestra cada commit en una sola linea con su hash y mensaje.",
    "El formato --oneline de git log comprime la salida mostrando un commit por linea, con el hash abreviado y el mensaje. Es la forma mas rapida de obtener una vision general del historial.",
    "Proporciona una vista resumida del historial que es facil de escanear visualmente.",
    "Git toma la informacion de cada commit (hash abreviado + primera linea del mensaje) y la muestra en una sola linea.",
    "git log --oneline\n git log --oneline -20\n git log --oneline --graph",
    "Extremadamente rapido y facil de leer.",
    [
        "Usar --oneline como formato predeterminado para revisar historial",
        "Combinar con --graph para ver la estructura de ramas",
        "Usar -n para limitar el numero de commits",
    ],
    [
        "No usar --oneline y tener una salida demasiado extensa",
        "No combinar con --graph cuando se necesita ver la estructura",
        "Usar solo --oneline sin conocer opciones avanzadas",
    ],
    ["tig", "GitLens", "git log --pretty=format"],
    [],
    [],
    [],
    [
        "Como buscar un commit por su mensaje en --oneline",
        "Puedo personalizar el formato de --oneline",
        "Que significan los colores en la salida",
    ],
    ["git", "log", "oneline", "resumen", "compacto"],
)

add(
    "Historial Grafico de Commits",
    "git-log-graph",
    "Historial y Diferencias",
    "Intermedio",
    "Visualiza la estructura de ramas y fusiones del historial de forma grafica.",
    "El formato --graph de git log muestra una representacion grafica del historial, incluyendo la estructura de ramas, merges y la relacion entre commits usando caracteres ASCII.",
    "Proporciona una comprension visual de la estructura del historial.",
    "Git recorre la cadena de commits y genera una representacion grafica usando caracteres de dibujo.",
    "git log --graph\n git log --graph --oneline\n git log --graph --oneline --all",
    "Visualiza la estructura completa del historial.",
    [
        "Combinar con --oneline para un grafo compacto",
        "Usar --all para ver todas las ramas",
        "Usar juntos --graph y --oneline para la mejor visualizacion",
    ],
    [
        "No usar --graph cuando se necesita entender la estructura de ramas",
        "No combinar con --oneline y tener un grafo con mucha informacion",
        "Usar --graph sin --all",
    ],
    ["tig", "GitKraken visual graph", "gitk"],
    [],
    [],
    [],
    [
        "Como ver el grafo de una sola rama",
        "Puedo exportar el grafo como imagen",
        "Como simplificar el grafo de historiales complejos",
    ],
    ["git", "log", "graph", "visualizacion", "ramas"],
)

add(
    "Diferencias en el Area de Preparacion",
    "git-diff-staged",
    "Historial y Diferencias",
    "Basico",
    "Muestra los cambios que estan preparados para el siguiente commit.",
    "El comando git diff --staged muestra las diferencias entre el area de preparacion y el ultimo commit. Muestra exactamente lo que se incluira en el proximo commit.",
    "Permite una revision precisa de lo que se va a commitar.",
    "Git compara el contenido del indice con el objeto commit HEAD.",
    "git diff --staged\n git diff --staged archivo.txt\n git diff --cached --stat",
    "Muestra exactamente lo que se incluira en el proximo commit.",
    [
        "Siempre revisar --staged antes de hacer commit",
        "Combinar con git status para entender el estado completo",
        "Usar --stat para un resumen rapido",
    ],
    [
        "No revisar los cambios staged antes de commitar",
        "Confundir git diff con git diff --staged",
        "Olvidar hacer git add y revisar un diff vacio",
    ],
    [],
    [],
    [],
    [],
    [
        "Cual es la diferencia entre git diff y git diff --staged",
        "git diff --cached es lo mismo que --staged",
        "Como ver solo ciertos archivos staged",
    ],
    ["git", "diff", "staged", "cached", "preparacion"],
)

add(
    "Registro de Referencias",
    "git-reflog",
    "Historial y Diferencias",
    "Avanzado",
    "Muestra el historial de movimientos del HEAD y las referencias locales.",
    "El comando git reflog muestra un registro de todos los cambios en las referencias locales, incluyendo movimientos del HEAD causados por commits, checkout, merge, reset y rebase. Es la herramienta de recuperacion mas poderosa de Git.",
    "Es la herramienta de rescate definitiva de Git. Permite recuperar trabajo que parecia perdido.",
    "Git almacena en .git/logs/ un registro de cada actualizacion de referencia.",
    "git reflog\n git reflog show HEAD\n git reflog show nombre-rama",
    "Permite recuperar casi cualquier estado del repositorio.",
    [
        "Conocer reflog como herramienta de recuperacion de emergencia",
        "Usar reflog para encontrar commits perdidos despues de reset o rebase",
        "Usar git reflog para recuperar ramas eliminadas",
    ],
    [
        "No conocer la existencia de reflog cuando se necesita recuperar trabajo",
        "Confiar en reflog como respaldo permanente (se limpia despues de 90 dias)",
        "No saber que reflog es local y no se sincroniza",
    ],
    ["tig", "Git reflog tools"],
    [],
    [],
    [],
    [
        "Como recuperar un commit perdido con reflog",
        "reflog funciona despues de un push --force",
        "Cuanto tiempo conserva Git las entradas de reflog",
    ],
    ["git", "reflog", "recuperacion", "historial", "referencias"],
)

add(
    "Busqueda Binaria de Errores",
    "git-bisect",
    "Historial y Diferencias",
    "Avanzado",
    "Encuentra el commit que introdujo un error mediante busqueda binaria.",
    "El comando git bisect utiliza un algoritmo de busqueda binaria para encontrar el commit que introdujo un bug especifico. Es extremadamente eficiente en historiales largos.",
    "Reduce drasticamente el tiempo para encontrar commits problematicos. Funciona en O(log n) pasos.",
    "Git checkouta el commit intermedio entre bueno y malo, el desarrollador prueba y marca. Repite hasta encontrar el commit exacto.",
    "git bisect start\n git bisect bad\n git bisect good v1.0.0\n git bisect good  # o git bisect bad\n git bisect reset",
    "Es extremadamente eficiente para encontrar bugs en historiales largos.",
    [
        "Automatizar bisect con un script de test",
        "Usar bisect run para ejecucion completamente automatica",
        "Asegurar que el commit bueno realmente funciona",
    ],
    [
        "Marcar un commit como bueno/malo sin verificar realmente",
        "No usar bisect run para automatizar cuando es posible",
        "No resetear bisect despues de encontrar el resultado",
    ],
    ["git bisect", "CI/CD integration"],
    [],
    [],
    [],
    [
        "Como automatizar git bisect",
        "Que pasa si un commit intermedio no compila",
        "Bisect funciona con merges",
    ],
    ["git", "bisect", "debugging", "busqueda", "bug"],
)

add(
    "Analisis de Autoria por Commit",
    "git-blame-analisis",
    "Historial y Diferencias",
    "Intermedio",
    "Analisis detallado de la autoria de lineas para entender la evolucion del codigo.",
    "El analisis de autoria con git blame permite entender quien escribio cada parte del codigo, cuando fue escrita y en que contexto. Mas alla de la funcion basica, blame puede usarse con opciones avanzadas.",
    "Permite entender la evolucion del codigo a nivel granular.",
    "Git recorre cada linea del archivo, busca en el historial el ultimo commit que la modifico y muestra informacion detallada.",
    "git blame archivo.txt\n git blame -L 10,30 archivo.txt\n git blame -w archivo.txt\n git blame -M archivo.txt",
    "Proporciona informacion detallada por linea.",
    [
        "Usar -L para limitar el analisis a secciones especificas",
        "Usar -w para ignorar cambios de espacios en blanco",
        "Combinar con git log para ver el contexto completo",
    ],
    [
        "No considerar que blame puede ser enganoso despues de rebase",
        "Usar blame para culpar en lugar de entender el codigo",
        "No usar las opciones avanzadas como -L o -M",
    ],
    ["git-hyper-blame", "tig", "GitLens"],
    [],
    [],
    [],
    [
        "Como ver el autor original de una linea cambiada por rebase",
        "Como ignorar cambios de formato en blame",
        "Como rastrear movimiento de codigo entre archivos",
    ],
    ["git", "blame", "analisis", "autoria", "evolucion"],
)

add(
    "Estadisticas de Contribucion",
    "git-shortlog-estadisticas",
    "Historial y Diferencias",
    "Intermedio",
    "Genera estadisticas detalladas de contribucion por autor y periodo.",
    "El comando git shortlog combinado con opciones avanzadas genera estadisticas de contribucion por autor, incluyendo numero de commits, archivos modificados y lineas agregadas/eliminadas.",
    "Proporciona metricas cuantitativas del trabajo del equipo.",
    "Git procesa la informacion de los commits y genera estadisticas agrupadas segun los filtros.",
    "git shortlog -sn --all\n git shortlog -sn --all --no-merges",
    "Genera metricas rapidas de contribucion.",
    [
        "Usar --no-merges para excluir commits de fusion",
        "Filtrar por periodo para informes especificos",
        "Combinar con git log para ver detalles",
    ],
    [
        "Confiar solo en metricas de cantidad de commits",
        "No filtrar commits de fusion y obtener estadisticas infladas",
        "Usar estadisticas para comparar individuos",
    ],
    ["gitStats", "git-fame", "Gource"],
    [],
    [],
    [],
    [
        "Como ver lineas de codigo agregadas por autor",
        "Como generar estadisticas por periodo especifico",
        "Las estadisticas incluyen merges",
    ],
    ["git", "shortlog", "estadisticas", "contribucion", "metricas"],
)

add(
    "Resolucion de Referencias Git",
    "git-rev-parse",
    "Historial y Diferencias",
    "Avanzado",
    "Convierte referencias de Git en hashes SHA-1 y valida referencias.",
    "El comando git rev-parse es una herramienta de bajo nivel que convierte referencias de Git en hashes SHA-1 completos. Tambien valida si una referencia existe.",
    "Es fundamental para la automatizacion de scripts y para comprender como Git maneja las referencias.",
    "Git procesa la entrada, la resuelve a traves de las reglas de interpretacion y retorna el hash SHA-1.",
    "git rev-parse HEAD\n git rev-parse --short HEAD\n git rev-parse refs/heads/main\n git rev-parse --is-inside-work-tree",
    "Herramienta poderosa para scripts y automatizaciones.",
    [
        "Usar en scripts para obtener hashes de referencias",
        "Usar --is-inside-work-tree para verificar si se esta en un repositorio Git",
        "Combinar con otros comandos para flujos automatizados",
    ],
    [
        "Usar rev-parse para propositos que git show podria manejar mejor",
        "No entender las diferentes formas de referenciar objetos Git",
        "Olvidar que rev-parse resuelve referencias symbolic como HEAD",
    ],
    ["Git internals documentation", "libgit2"],
    [],
    [],
    [],
    [
        "Como obtener el hash completo de HEAD",
        "rev-parse funciona fuera de un repositorio",
        "Como verificar si una referencia existe",
    ],
    ["git", "rev-parse", "referencias", "hash", "internals"],
)

add(
    "Descripcion de la Version Actual",
    "git-describe",
    "Historial y Diferencias",
    "Intermedio",
    "Genera una descripcion legible de la version basada en tags y distancia.",
    "El comando git describe genera una cadena de texto que describe la version actual basada en los tags mas recientes. Produce una salida como v1.0.0-14-g2414721.",
    "Es la herramienta estandar para generar numeros de version automaticamente.",
    "Git busca el tag mas reciente alcanzable desde HEAD, cuenta los commits desde ese tag y genera la cadena descriptiva.",
    "git describe\n git describe --tags\n git describe --always\n git describe --abbrev=0",
    "Genera numeros de version legibles y consistentes.",
    [
        "Crear tags consistentes para releases antes de usar describe",
        "Usar --tags para incluir todos los tags",
        "Integrar con scripts de build para versionado automatico",
    ],
    [
        "Usar describe sin tener tags en el repositorio",
        "No crear tags antes de releases",
        "No entender el formato de la salida",
    ],
    ["semantic-release", "auto-versioning tools"],
    [],
    [],
    [],
    [
        "Como integrar git describe en un script de build",
        "Que pasa si no hay tags en el repositorio",
        "Como generar versiones semanticas con describe",
    ],
    ["git", "describe", "version", "tag", "release"],
)

add(
    "Historial con Estadisticas de Archivos",
    "git-log-stat",
    "Historial y Diferencias",
    "Intermedio",
    "Muestra el historial de commits con estadisticas de archivos modificados.",
    "El formato --stat de git log agrega a cada commit un resumen estadistico de los archivos modificados, incluyendo lineas agregadas, eliminadas y porcentaje de cambio.",
    "Proporciona un balance entre la informacion resumida y el detalle.",
    "Git procesa cada commit, calcula las estadisticas de diferencias para cada archivo y las muestra junto con el mensaje.",
    "git log --stat\n git log --stat -5\n git log --stat --oneline",
    "Ofrece un buen equilibrio entre resumen y detalle.",
    [
        "Usar --stat para revisiones rapidas del historial",
        "Combinar con --oneline para un resumen mas compacto",
        "Usar --stat para identificar commits que modificaron archivos especificos",
    ],
    [
        "No usar --stat y tener que revisar cada diff individualmente",
        "Confiar en las estadisticas sin revisar el contenido real",
        "Usar --stat sin un limite de commits",
    ],
    ["tig", "gitk", "GitLens"],
    [],
    [],
    [],
    [
        "Como ver solo estadisticas de un archivo especifico",
        "--stat es lo mismo que --shortstat",
        "Como ver estadisticas de un rango de commits",
    ],
    ["git", "log", "stat", "estadisticas", "archivos"],
)

# ============================================================
# SUBCATEGORIA 5: AVANZADO (11)
# ============================================================

add(
    "Revertir Cambios con Reset",
    "git-reset",
    "Avanzado",
    "Avanzado",
    "Revertir el HEAD y/o el staging area a un commit especifico con diferentes modos.",
    "El comando git reset mueve el HEAD y opcionalmente el area de preparacion y el directorio de trabajo a un commit especifico. Tiene tres modos: --soft, --mixed y --hard.",
    "Permite deshacer commits y revertir el estado del repositorio a un punto anterior.",
    "Git actualiza las referencias HEAD, el indice y/o el directorio de trabajo segun el modo especificado.",
    "git reset --soft HEAD~1\n git reset HEAD~1\n git reset --hard HEAD~1",
    "Es extremadamente versatil con tres modos para diferentes necesidades.",
    [
        "Usar --soft para reorganizar commits sin perder cambios",
        "Evitar --hard a menos que se este completamente seguro",
        "Usar git status despues de reset para verificar el estado",
    ],
    [
        "Usar --hard sin entender que elimina cambios permanentemente",
        "Hacer reset en ramas compartidas sin coordinar",
        "No usar reflog para recuperar trabajo despues de un reset",
    ],
    ["git revert", "git restore", "git reflog"],
    [],
    [],
    [],
    [
        "Cuando usar reset vs revert",
        "Como recuperar trabajo despues de un reset --hard",
        "Puedo deshacer un reset",
    ],
    ["git", "reset", "soft", "mixed", "hard", "deshacer"],
)

add(
    "Deshacer Commits con Revert",
    "git-revert",
    "Avanzado",
    "Intermedio",
    "Crea un nuevo commit que deshace los cambios de un commit especifico.",
    "El comando git revert crea un nuevo commit que invierte los cambios introducidos por un commit especifico. No reescribe el historial.",
    "Es la forma segura y recomendada de deshacer commits en ramas compartidas.",
    "Git analiza las diferencias del commit, crea un commit nuevo con la inversion y lo agrega a la rama.",
    "git revert abc1234\n git revert --no-commit abc1234\n git revert abc1234..def5678",
    "No reescribe el historial. Es seguro para ramas compartidas.",
    [
        "Usar revert para deshacer commits en ramas compartidas",
        "Escribir mensajes de revert claros",
        "Verificar con git log que el revert se creo correctamente",
    ],
    [
        "Usar revert cuando reset seria mas apropiado",
        "No resolver conflictos que surjan durante el revert",
        "Revertir commits sin entender que se esta deshaciendo",
    ],
    ["git reset", "git reflog"],
    [],
    [],
    [],
    [
        "Cuando usar revert vs reset",
        "Puedo revertir un revert",
        "Que pasa si el commit revertado tiene cambios dependientes",
    ],
    ["git", "revert", "deshacer", "seguro", "historial"],
)

add(
    "Rebase Interactivo",
    "git-rebase-interactive",
    "Avanzado",
    "Avanzado",
    "Reorganizar, editar, squash y limpiar commits de forma interactiva.",
    "El comando git rebase -i permite reorganizar, editar, combinar, renombrar y eliminar commits de forma manual. Es la herramienta mas poderosa para limpiar el historial.",
    "Es la herramienta definitiva para limpiar y organizar el historial de commits.",
    "Git presenta una lista de commits en un editor con acciones predefinidas (pick, reword, edit, squash, fixup, drop).",
    "git rebase -i HEAD~5\n # En el editor:\n # pick abc1234 Primer commit\n # squash def5678 Segundo commit\n # reword ghi9012 Tercer commit\n # drop jkl3456 Cuarto commit",
    "Permite un control total sobre el historial.",
    [
        "Usar solo en ramas locales no compartidas",
        "Limpiar commits antes de hacer merge o PR",
        "Usar squash para consolidar commits relacionados",
    ],
    [
        "Hacer rebase interactivo en ramas compartidas",
        "No guardar cambios antes de rebase",
        "No entender las diferencias entre squash, fixup y drop",
    ],
    ["git-rebase", "Interactive rebase tools"],
    [],
    [],
    [],
    [
        "Como combinar dos commits en uno con rebase interactivo",
        "Es seguro usar rebase interactivo en ramas publicas",
        "Como reordenar commits con rebase interactivo",
    ],
    ["git", "rebase", "interactivo", "squash", "limpiar", "historial"],
)

add(
    "Submodulos para Dependencias Externas",
    "git-submodule",
    "Avanzado",
    "Avanzado",
    "Gestiona repositorios Git anidados como dependencias dentro de otro repositorio.",
    "El comando git submodule permite incluir y gestionar repositorios Git externos dentro de otro repositorio. Cada submodulo es un repositorio independiente con su propio historial.",
    "Permite reutilizar codigo entre multiples repositorios sin duplicarlo.",
    "Git almacena la URL y el hash del commit del submodulo en el repositorio padre.",
    "git submodule add URL nombre-modulo\n git submodule update --init\n git submodule update --init --recursive",
    "Permite reutilizar codigo sin duplicarlo.",
    [
        "Usar --recursive al clonar repositorios con submodulos",
        "Actualizar submodulos regularmente",
        "Documentar claramente los submodulos en el README",
    ],
    [
        "Olvidar inicializar submodulos despues de clonar",
        "No hacer commit de cambios en el submodulo",
        "No usar --recursive y tener submodulos vacios",
    ],
    ["git subtree", "Google repo", "npm/yarn/pip"],
    [],
    [],
    [
        "Cuando usar submodules vs subtree",
        "Como clonar un repositorio con submodules",
        "Como actualizar todos los submodules",
    ],
    ["git", "submodule", "dependencias", "externo", "reutilizar"],
)

add(
    "Subarboles para Integracion de Codigo",
    "git-subtree",
    "Avanzado",
    "Avanzado",
    "Integra un repositorio externo como subdirectorio sin la complejidad de los submodulos.",
    "El comando git subtree permite integrar un repositorio externo como un subdirectorio. A diferencia de submodules, subtree incorpora el codigo directamente en el historial del repositorio padre.",
    "Es una alternativa mas simple a submodules para incluir codigo externo.",
    "Git incorpora el historial del repositorio externo como un prefijo de directorio.",
    "git subtree add --prefix=lib/ URL-repositorio main\n git subtree pull --prefix=lib/ URL-repositorio main",
    "Mas simple que submodules. El codigo forma parte del repositorio.",
    [
        "Usar --squash para no incluir el historial completo",
        "Mantener el historial del subarbol separado",
        "Documentar claramente la fuente del codigo integrado",
    ],
    [
        "No documentar la fuente del codigo integrado",
        "Hacer push de cambios no intencionados al repositorio externo",
        "Mezclar el historial del subarbol con el del repositorio principal",
    ],
    ["git subtree split", "git-filter-repo"],
    [],
    [],
    [
        "Cuando usar subtree vs submodule",
        "Como separar un subtree en un repositorio independiente",
        "Como actualizar un subtree",
    ],
    ["git", "subtree", "integrar", "subdirectorio", "codigo-externo"],
)

add(
    "Arboles de Trabajo Alternativos",
    "git-worktree",
    "Avanzado",
    "Intermedio",
    "Permite tener multiples directorios de trabajo para diferentes ramas simultaneamente.",
    "El comando git worktree permite crear multiples directorios de trabajo que comparten el mismo repositorio Git. Cada worktree puede estar en una rama diferente.",
    "Elimina la necesidad de stash o checkout para cambiar entre ramas.",
    "Git crea un nuevo directorio de trabajo asociado al mismo repositorio .git.",
    "git worktree add ../hotfix-rama hotfix/bug-fix\n git worktree list\n git worktree remove ../hotfix-rama",
    "Es mas rapido que stash/checkout.",
    [
        "Usar worktree para hotfixes que requieren cambio de contexto rapido",
        "Mantener worktrees con nombres descriptivos",
        "Eliminar worktrees cuando ya no se necesiten",
    ],
    [
        "Olvidar eliminar worktrees obsoletos",
        "No entender que worktrees comparten el mismo repositorio",
        "Usar worktrees para ramas que nunca se trabajan simultaneamente",
    ],
    ["tmux", "terminal multiplexers"],
    [],
    [],
    [
        "Cuando usar worktree vs branch switch",
        "Puedo tener worktrees en diferentes discos",
        "Como compartir un worktree con otro desarrollador",
    ],
    ["git", "worktree", "multitarea", "ramas", "eficiencia"],
)

add(
    "Configuracion de Git",
    "git-config",
    "Avanzado",
    "Basico",
    "Gestiona las opciones de configuracion de Git a nivel global, local o del sistema.",
    "El comando git config permite establecer y gestionar las opciones de configuracion. Se puede configurar a nivel global, local o del sistema.",
    "La configuracion correcta es esencial para un flujo de trabajo eficiente.",
    "Git almacena las configuraciones en archivos INI. git config modifica estos archivos.",
    'git config --global user.name "Mi Nombre"\n git config --global user.email "email@ejemplo.com"\n git config --global alias.st status\n git config --list',
    "Permite personalizar completamente el comportamiento de Git.",
    [
        "Establecer nombre y email despues de instalar Git",
        "Crear aliases para comandos frecuentes",
        "Configurar el merge tool y difusor preferidos",
    ],
    [
        "No configurar nombre y email despues de instalar Git",
        "Usar configuracion global para configuraciones especificas de repositorio",
        "No usar aliases para comandos repetitivos",
    ],
    ["GitHub CLI", "Git credential helpers"],
    [],
    [],
    [
        "Como configurar Git para usar SSH",
        "Como crear un alias en Git",
        "Cual es la diferencia entre --global y --local",
    ],
    ["git", "config", "configuracion", "aliases", "personalizacion"],
)

add(
    "Archivo de Exclusion",
    "gitignore",
    "Avanzado",
    "Basico",
    "Define patrones de archivos que Git debe ignorar y no rastrear.",
    "El archivo .gitignore contiene patrones que le indican a Git que archivos debe ignorar. Es esencial para excluir archivos compilados, dependencias y archivos sensibles.",
    "Evita que archivos innecesarios o sensibles se suban al repositorio.",
    "Git lee el archivo .gitignore y excluye los archivos que coincidan con los patrones.",
    "# .gitignore\n node_modules/\n *.pyc\n .env\n build/",
    "Mantiene el repositorio limpio. Previene la subida accidental de archivos sensibles.",
    [
        "Crear .gitignore al inicio del proyecto",
        "Usar plantillas de .gitignore para el stack tecnologico",
        "Nunca subir archivos .env o de credenciales",
    ],
    [
        "Olvidar crear .gitignore y subir archivos innecesarios",
        "No usar .gitignore para archivos sensibles",
        "Agregar archivos a .gitignore despues de haberlos commiteado",
    ],
    ["gitignore.io", "GitHub .gitignore templates"],
    [],
    [],
    [
        "Como dejar de rastrear un archivo que ya fue commiteado",
        "Donde puedo encontrar plantillas de .gitignore",
        "Como excluir todos menos un archivo de un directorio",
    ],
    ["git", "gitignore", "exclusion", "archivos", "limpieza"],
)

add(
    "Atributos de Archivos",
    "gitattributes",
    "Avanzado",
    "Avanzado",
    "Configura el comportamiento de Git para archivos especificos por nombre o patron.",
    "El archivo .gitattributes permite configurar comportamientos especificos de Git para archivos. Controla saltos de linea, archivos binarios, merge para archivos especificos y filtros clean/smudge.",
    "Es esencial para la consistencia en proyectos multiplataforma.",
    "Git lee .gitattributes y aplica las reglas especificadas a los archivos que coincidan.",
    "# .gitattributes\n *.txt text eol=lf\n *.bin binary\n *.sh text eol=lf",
    "Resuelve problemas de compatibilidad entre plataformas.",
    [
        "Configurar .gitignore y .gitattributes al inicio del proyecto",
        "Marcar archivos binarios correctamente",
        "Usar line ending normalization para proyectos multiplataforma",
    ],
    [
        "No configurar .gitattributes en proyectos multiplataforma",
        "Marcar archivos binarios como text",
        "No configurar line endings y tener problemas entre plataformas",
    ],
    [],
    [],
    [],
    [
        "Como configurar saltos de linea entre plataformas",
        "Como marcar un archivo como binario",
        "Que es clean/smudge filter",
    ],
    ["git", "gitattributes", "atributos", "binarios", "multiplataforma"],
)

add(
    "Ganchos de Automatizacion",
    "git-hooks",
    "Avanzado",
    "Avanzado",
    "Scripts que se ejecutan automaticamente en respuesta a eventos de Git.",
    "Los git hooks son scripts que Git ejecuta automaticamente antes o despues de ciertos eventos. Son la base de la automatizacion de calidad de codigo.",
    "Son la base de la automatizacion de calidad en Git.",
    "Git detecta scripts ejecutables en .git/hooks/ y los ejecuta en los momentos correspondientes.",
    '#!/bin/bash\n # .git/hooks/pre-commit\n if ! npm test; then\n   echo "Tests fallaron."\n   exit 1\n fi',
    "Automatiza la validacion de codigo. Previene codigo defectuoso.",
    [
        "Usar herramientas como husky o pre-commit para gestionar hooks",
        "Sincronizar hooks en el repositorio para todo el equipo",
        "Crear hooks que ejecuten tests y linting antes de commit",
    ],
    [
        "No usar hooks y depender de la disciplina manual",
        "Usar --no-verify para saltarse hooks importantes",
        "No sincronizar hooks y que cada developlos configure manualmente",
    ],
    ["Husky", "pre-commit", "lefthook", "overcommit"],
    [],
    [],
    [
        "Como compartir hooks con el equipo",
        "Como desactivar un hook temporalmente",
        "Que hooks estan disponibles en Git",
    ],
    ["git", "hooks", "automatizacion", "pre-commit", "calidad"],
)

add(
    "Reutilizacion de Resolucion de Conflictos",
    "git-rerere",
    "Avanzado",
    "Avanzado",
    "Reutiliza automaticamente resoluciones de conflictos previamente registradas.",
    "El comando git rerere (Reuse Recorded Resolution) permite a Git recordar como se resolvieron conflictos de fusion anteriores y reutilizar automaticamente esas resoluciones si el mismo conflicto aparece de nuevo.",
    "Ahorra tiempo significativo en flujos de trabajo con rebase frecuente o merge repetido.",
    "Git almacena las resoluciones de conflictos en el directorio .git/rr-cache y las reutiliza cuando detecta el mismo conflicto.",
    "git config --global rerere.enabled true\n git rerere\n git rerere status\n git rerere forget archivo.txt",
    "Ahorra tiempo en flujos de trabajo con conflictos recurrentes.",
    [
        "Habilitar rerere con git config --global rerere.enabled true",
        "Usar rerere en proyectos con rebase frecuente",
        "Revisar las resoluciones automaticas antes de confirmarlas",
    ],
    [
        "Confiar ciegamente en las resoluciones automaticas de rerere",
        "No verificar que la resolucion reutilizada es correcta",
        "No saber como deshabilitar o limpiar las resoluciones",
    ],
    [],
    [],
    [],
    [],
    [
        "Como habilitar git rerere",
        "Como funcionan las resoluciones almacenadas",
        "Git rerere es confiable para conflictos complejos",
    ],
    ["git", "rerere", "conflictos", "reutilizacion", "automatizacion"],
)

# ============================================================
# GENERAR JSON
# ============================================================

os.makedirs(os.path.dirname(path), exist_ok=True)

with open(path, "w", encoding="utf-8") as f:
    json.dump(terms, f, ensure_ascii=False, indent=2)

print(f"Total de terminos generados: {len(terms)}")
print()

subcategories = {}
for t in terms:
    sub = t["subcategory"]
    subcategories[sub] = subcategories.get(sub, 0) + 1

print("Desglose por subcategoria:")
for sub, count in subcategories.items():
    print(f"  {sub}: {count} terminos")
print()
print(f"Archivo generado en: {path}")
