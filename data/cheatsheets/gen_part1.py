#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os

p = os.path.join(os.path.dirname(__file__), "linux.json")
with open(p, "w", encoding="utf-8") as f:
    json.dump({}, f)


def add(entries):
    with open(p, "r", encoding="utf-8") as f:
        data = json.load(f)
    data.update(entries)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


SV = lambda s: s

add(
    {
        "linux-pwd": {
            "id": "linux-pwd",
            "title": "pwd",
            "description": "Imprime el directorio de trabajo actual",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
            "introduction": "El comando pwd (print working directory) muestra la ruta completa del directorio en el que te encuentras actualmente. Es fundamental para saber donde estas dentro del sistema de archivos antes de ejecutar otros comandos de navegacion o manipulacion de archivos.",
            "syntax": "pwd [opciones]",
            "options": [
                {
                    "flag": "-L",
                    "description": "Mostrar la ruta logica (incluyendo enlaces simbolicos)",
                },
                {
                    "flag": "-P",
                    "description": "Mostrar la ruta fisica (resolviendo enlaces simbolicos)",
                },
            ],
            "basicExamples": [
                {"desc": "Mostrar el directorio de trabajo actual", "cmd": "pwd"},
                {
                    "desc": "Mostrar la ruta fisica (sin enlaces simbolicos)",
                    "cmd": "pwd -P",
                },
                {
                    "desc": "Mostrar la ruta logica (con enlaces simbolicos)",
                    "cmd": "pwd -L",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Guardar la ruta actual en una variable",
                    "cmd": 'DIR=$(pwd) && echo "$DIR"',
                },
                {
                    "desc": "Cambiar al directorio padre y mostrar la nueva ruta",
                    "cmd": "cd .. && pwd",
                },
            ],
            "commonErrors": [
                {
                    "error": "pwd -P muestra una ruta diferente a la esperada",
                    "solution": "Esto ocurre cuando trabajas dentro de un enlace simbolico; usa pwd -L para ver la ruta logica",
                }
            ],
            "bestPractices": [
                "Usa pwd antes de ejecutar comandos de copia o movimiento para confirmar tu ubicacion",
                "Combina pwd con cd para navegar de forma mas segura entre directorios",
                "En scripts, usa pwd -P para obtener la ruta real sin enlaces simbolicos",
            ],
            "relatedCommands": ["linux-cd", "linux-ls", "linux-tree"],
            "resources": [
                {
                    "title": "Pagina man de pwd",
                    "href": "https://man7.org/linux/man-pages/man1/pwd.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Cual es la diferencia entre pwd -L y pwd -P?",
                    "a": "pwd -L muestra la ruta logica (incluyendo enlaces simbolicos), mientras que pwd -P muestra la ruta fisica resolviendo todos los enlaces.",
                },
                {
                    "q": "Que hace cd sin argumentos?",
                    "a": "cd sin argumentos te lleva al directorio home del usuario actual, equivalente a cd ~.",
                },
            ],
        },
        "linux-ls": {
            "id": "linux-ls",
            "title": "ls",
            "description": "Lista el contenido de un directorio",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
            "introduction": "El comando ls es uno de los mas utilizados en Linux. Lista los archivos y directorios de un directorio dado, proporcionando informacion como permisos, tamano, fecha de modificacion y propietario.",
            "syntax": "ls [opciones] [archivo...]",
            "options": [
                {"flag": "-l", "description": "Formato de lista largo con detalles"},
                {
                    "flag": "-a",
                    "description": "Mostrar archivos ocultos (que empiezan con .)",
                },
                {
                    "flag": "-h",
                    "description": "Mostrar tamanos en formato legible (KB, MB, GB)",
                },
                {"flag": "-R", "description": "Listar recursivamente subdirectorios"},
                {"flag": "-t", "description": "Ordenar por fecha de modificacion"},
                {"flag": "-S", "description": "Ordenar por tamano del archivo"},
                {"flag": "-1", "description": "Mostrar un archivo por linea"},
                {
                    "flag": "--color",
                    "description": "Colorear la salida segun el tipo de archivo",
                },
            ],
            "basicExamples": [
                {"desc": "Listar archivos del directorio actual", "cmd": "ls"},
                {
                    "desc": "Listar todos los archivos incluyendo ocultos con detalles",
                    "cmd": "ls -la",
                },
                {"desc": "Listar archivos con tamanos legibles", "cmd": "ls -lh"},
            ],
            "advancedExamples": [
                {
                    "desc": "Ordenar archivos por tamano de mayor a menor",
                    "cmd": "ls -lhS",
                },
                {"desc": "Listar recursivamente solo directorios", "cmd": "ls -ld */"},
            ],
            "commonErrors": [
                {
                    "error": "No se muestran archivos ocultos",
                    "solution": "Usa la opcion -a para incluir archivos que empiezan con punto",
                },
                {
                    "error": "La salida es demasiado larga y se pierde informacion",
                    "solution": "Combina con less (ls -la | less) o usa -1 para un archivo por linea",
                },
            ],
            "bestPractices": [
                "Usa ls -lh para obtener tamanos en formato legible en lugar de bytes",
                "Combina ls con alias para crear atajos: alias ll='ls -la'",
                "Usa ls -lt para ver los archivos modificados mas recientemente primero",
            ],
            "relatedCommands": ["linux-tree", "linux-find", "linux-stat"],
            "resources": [
                {
                    "title": "Pagina man de ls",
                    "href": "https://man7.org/linux/man-pages/man1/ls.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como puedo ver los permisos de los archivos?",
                    "a": "Usa ls -l para ver la lista detallada que incluye permisos, propietario, tamano y fecha de modificacion.",
                },
                {
                    "q": "Como listo archivos de un directorio diferente?",
                    "a": "Puedes pasar la ruta como argumento: ls /home/usuario/documentos",
                },
            ],
        },
        "linux-cd": {
            "id": "linux-cd",
            "title": "cd",
            "description": "Cambia el directorio de trabajo actual",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>',
            "introduction": "El comando cd (change directory) permite navegar entre directorios del sistema de archivos. Es un comando integrado del shell fundamental para la navegacion en la linea de comandos.",
            "syntax": "cd [directorio]",
            "options": [
                {"flag": "~", "description": "Ir al directorio home del usuario"},
                {"flag": "..", "description": "Ir al directorio padre"},
                {"flag": "-", "description": "Ir al directorio anterior"},
                {"flag": "/", "description": "Ir al directorio raiz"},
                {
                    "flag": "~usuario",
                    "description": "Ir al directorio home de otro usuario",
                },
            ],
            "basicExamples": [
                {"desc": "Ir al directorio home", "cmd": "cd ~"},
                {
                    "desc": "Ir al directorio de documentos",
                    "cmd": "cd /home/usuario/documentos",
                },
                {"desc": "Volver al directorio anterior", "cmd": "cd -"},
            ],
            "advancedExamples": [
                {
                    "desc": "Crear un directorio y entrar en el",
                    "cmd": "mkdir -p nuevo/profundo && cd $_",
                },
                {
                    "desc": "Ir al directorio home de otro usuario",
                    "cmd": "cd ~otro_usuario",
                },
            ],
            "commonErrors": [
                {
                    "error": "bash: cd: No such file or directory",
                    "solution": "Verifica que el directorio exista. Puedes usar ls para comprobar los directorios disponibles",
                },
                {
                    "error": "No se puede volver al directorio anterior",
                    "solution": "Asegurate de haber cambiado de directorio al menos una vez antes de usar cd -",
                },
            ],
            "bestPractices": [
                "Usa tabulador para autocompletar rutas y evitar errores de escritura",
                "Comprueba tu ubicacion despues de cambiar de directorio con pwd",
                "Usa cd - para alternar rapidamente entre dos directorios",
            ],
            "relatedCommands": ["linux-pwd", "linux-pushd", "linux-popd"],
            "resources": [
                {
                    "title": "Guia de navegacion de directorios",
                    "href": "https://www.gnu.org/software/bash/manual/html_node/Directory-Builtins.html",
                }
            ],
            "faq": [
                {
                    "q": "Que hace cd sin argumentos?",
                    "a": "cd sin argumentos te lleva al directorio home del usuario actual, equivalente a cd ~.",
                },
                {
                    "q": "Como alterno rapidamente entre dos directorios?",
                    "a": "Usa cd - que alterna entre el directorio actual y el anterior.",
                },
            ],
        },
        "linux-tree": {
            "id": "linux-tree",
            "title": "tree",
            "description": "Muestra una jerarquia de directorios en forma de arbol",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="5" y1="8" x2="19" y2="8"/><line x1="2" y1="14" x2="8" y2="14"/><line x1="16" y1="14" x2="22" y2="14"/><line x1="5" y1="20" x2="8" y2="20"/><line x1="16" y1="20" x2="19" y2="20"/></svg>',
            "introduction": "El comando tree muestra la estructura de directorios y archivos de una ruta de forma visual en forma de arbol. Es ideal para visualizar la organizacion de un proyecto o explorar la estructura del sistema de archivos.",
            "syntax": "tree [opciones] [directorio]",
            "options": [
                {"flag": "-a", "description": "Mostrar archivos ocultos"},
                {"flag": "-d", "description": "Mostrar solo directorios"},
                {"flag": "-L nivel", "description": "Limitar la profundidad del arbol"},
                {
                    "flag": "-f",
                    "description": "Mostrar la ruta completa de cada archivo",
                },
                {
                    "flag": "-i",
                    "description": "No mostrar las lineas de conexion del arbol",
                },
                {
                    "flag": "--dirsfirst",
                    "description": "Mostrar los directorios antes que los archivos",
                },
            ],
            "basicExamples": [
                {"desc": "Mostrar el arbol del directorio actual", "cmd": "tree"},
                {"desc": "Mostrar solo directorios", "cmd": "tree -d"},
                {"desc": "Limitar la profundidad a 2 niveles", "cmd": "tree -L 2"},
            ],
            "advancedExamples": [
                {
                    "desc": "Mostrar el arbol con archivos ocultos y rutas completas",
                    "cmd": "tree -af",
                },
                {
                    "desc": "Listar directorios primero y limitar a 3 niveles",
                    "cmd": "tree -d --dirsfirst -L 3",
                },
            ],
            "commonErrors": [
                {
                    "error": "bash: tree: command not found",
                    "solution": "Instala tree con: sudo apt install tree (Debian/Ubuntu) o sudo yum install tree (CentOS/RHEL)",
                },
                {
                    "error": "La salida es demasiado grande",
                    "solution": "Usa -L para limitar la profundidad o pipe con less: tree | less",
                },
            ],
            "bestPractices": [
                "Usa tree -d para ver solo la estructura de directorios sin archivos",
                "Combina con -L para limitar niveles en directorios muy profundos",
                "Usa --dirsfirst para tener los directorios agrupados al inicio",
            ],
            "relatedCommands": ["linux-ls", "linux-find", "linux-du"],
            "resources": [
                {
                    "title": "Pagina man de tree",
                    "href": "https://man7.org/linux/man-pages/man1/tree.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como instalo tree en mi sistema?",
                    "a": "En Debian/Ubuntu: sudo apt install tree. En CentOS/RHEL: sudo yum install tree. En macOS con Homebrew: brew install tree.",
                },
                {
                    "q": "Como guardo la salida de tree en un archivo?",
                    "a": "Usa redireccion: tree > estructura.txt o tree -d > directorios.txt para solo directorios.",
                },
            ],
        },
        "linux-mkdir": {
            "id": "linux-mkdir",
            "title": "mkdir",
            "description": "Crea directorios nuevos",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
            "introduction": "El comando mkdir (make directory) crea uno o mas directorios nuevos. Es una de las herramientas fundamentales para organizar archivos y estructurar proyectos en Linux.",
            "syntax": "mkdir [opciones] directorio...",
            "options": [
                {
                    "flag": "-p",
                    "description": "Crear directorios padres intermedios si no existen",
                },
                {
                    "flag": "-m",
                    "description": "Establecer permisos del directorio al momento de crearlo",
                },
                {
                    "flag": "-v",
                    "description": "Mostrar un mensaje por cada directorio creado",
                },
            ],
            "basicExamples": [
                {
                    "desc": "Crear un directorio llamado proyectos",
                    "cmd": "mkdir proyectos",
                },
                {
                    "desc": "Crear varios directorios a la vez",
                    "cmd": "mkdir dir1 dir2 dir3",
                },
                {
                    "desc": "Crear un directorio con permisos especificos",
                    "cmd": "mkdir -m 755 publico",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Crear una estructura completa de directorios anidados",
                    "cmd": "mkdir -p proyectos/web/src/components",
                },
                {
                    "desc": "Crear directorios con verbose para ver cada uno creado",
                    "cmd": "mkdir -vp backup/{daily,weekly,monthly}",
                },
            ],
            "commonErrors": [
                {
                    "error": "mkdir: No se puede crear el directorio: No existe el archivo o directorio",
                    "solution": "Usa la opcion -p para crear los directorios padres intermedios automaticamente",
                },
                {
                    "error": "mkdir: Permiso denegado",
                    "solution": "Tienes que tener permisos de escritura en el directorio padre o usar sudo",
                },
            ],
            "bestPractices": [
                "Usa siempre mkdir -p para crear estructuras jerarquicas sin preocuparte por directorios intermedios",
                "Define permisos explicitos con -m cuando crees directorios que requieran restricciones",
                "Combina con -v para confirmar visualmente la creacion de directorios",
            ],
            "relatedCommands": ["linux-rmdir", "linux-touch", "linux-chmod"],
            "resources": [
                {
                    "title": "Pagina man de mkdir",
                    "href": "https://man7.org/linux/man-pages/man1/mkdir.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como creo varios directorios anidados de una vez?",
                    "a": "Usa mkdir -p ruta/nivel1/nivel2/nivel3 para crear toda la jerarquia de una sola vez.",
                },
                {
                    "q": "Que significa el flag -p?",
                    "a": "-p (parents) crea automaticamente los directorios intermedios que no existan.",
                },
            ],
        },
        "linux-rmdir": {
            "id": "linux-rmdir",
            "title": "rmdir",
            "description": "Elimina directorios vacios",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
            "introduction": "El comando rmdir (remove directory) elimina directorios vacios. Es una forma segura de eliminar directorios ya que solo funciona cuando el directorio esta completamente vacio.",
            "syntax": "rmdir [opciones] directorio...",
            "options": [
                {
                    "flag": "-p",
                    "description": "Eliminar el directorio y sus padres vacios",
                },
                {
                    "flag": "--ignore-fail-on-non-empty",
                    "description": "No fallar si un directorio no esta vacio",
                },
            ],
            "basicExamples": [
                {
                    "desc": "Eliminar un directorio vacio",
                    "cmd": "rmdir directorio_vacio",
                },
                {
                    "desc": "Eliminar varios directorios vacios",
                    "cmd": "rmdir dir1 dir2 dir3",
                },
                {
                    "desc": "Eliminar directorio vacio con verbose",
                    "cmd": "rmdir -v directorio_vacio",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Eliminar una jerarquia completa de directorios vacios",
                    "cmd": "rmdir -p nivel1/nivel2/nivel3",
                },
                {
                    "desc": "Eliminar multiples directorios vacios sin fallar si alguno no lo esta",
                    "cmd": "rmdir --ignore-fail-on-non-empty dir1 dir2 dir3",
                },
            ],
            "commonErrors": [
                {
                    "error": "rmdir: fallo al eliminar: El directorio no esta vacio",
                    "solution": "rmdir solo elimina directorios vacios. Usa rm -r para eliminar directorios con contenido",
                },
                {
                    "error": "rmdir: permiso denegado",
                    "solution": "Verifica que tengas permisos de escritura en el directorio padre",
                },
            ],
            "bestPractices": [
                "Usa rmdir en lugar de rm -r cuando quieras eliminar directorios vacios de forma segura",
                "Combina con -p para eliminar toda una cadena de directorios vacios de una vez",
                "Verifica el contenido del directorio antes de eliminarlo con ls",
            ],
            "relatedCommands": ["linux-rm", "linux-mkdir", "linux-ls"],
            "resources": [
                {
                    "title": "Pagina man de rmdir",
                    "href": "https://man7.org/linux/man-pages/man1/rmdir.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como elimino un directorio que no esta vacio?",
                    "a": "rmdir no puede hacerlo. Usa rm -r directorio para eliminar un directorio y todo su contenido.",
                },
                {
                    "q": "Cuando usar rmdir en vez de rm -r?",
                    "a": "Usa rmdir cuando quieras eliminar directorios vacios de forma segura. rm -r es mas peligroso.",
                },
            ],
        },
        "linux-touch": {
            "id": "linux-touch",
            "title": "touch",
            "description": "Crea archivos vacios o actualiza tiempos de acceso y modificacion",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
            "introduction": "El comando touch se utiliza para crear archivos vacios o para actualizar las marcas de tiempo de archivos existentes. Es muy util para crear archivos de prueba o forzar la reconstruccion en scripts de compilacion.",
            "syntax": "touch [opciones] archivo...",
            "options": [
                {
                    "flag": "-a",
                    "description": "Solo cambiar la marca de tiempo de acceso",
                },
                {
                    "flag": "-m",
                    "description": "Solo cambiar la marca de tiempo de modificacion",
                },
                {"flag": "-c", "description": "No crear el archivo si no existe"},
                {"flag": "-d", "description": "Establecer una fecha y hora especifica"},
            ],
            "basicExamples": [
                {"desc": "Crear un archivo vacio", "cmd": "touch archivo.txt"},
                {
                    "desc": "Crear multiples archivos vacios",
                    "cmd": "touch file1.txt file2.txt file3.txt",
                },
                {
                    "desc": "Actualizar la marca de tiempo de un archivo existente",
                    "cmd": "touch archivo_existente.txt",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Crear archivos numerados del 01 al 10",
                    "cmd": "touch file{01..10}.txt",
                },
                {
                    "desc": "Establecer una fecha especifica a un archivo",
                    "cmd": "touch -d '2024-01-15 10:30:00' archivo.txt",
                },
            ],
            "commonErrors": [
                {
                    "error": "touch: no se puede crear el archivo: No existe el archivo o directorio",
                    "solution": "El directorio padre debe existir. Crea el directorio primero con mkdir -p",
                },
                {
                    "error": "touch: permiso denegado",
                    "solution": "Necesitas permisos de escritura en el directorio donde quieres crear el archivo",
                },
            ],
            "bestPractices": [
                "Usa touch para crear archivos de prueba rapidamente durante el desarrollo",
                "Combina con llaves {} para crear secuencias de archivos eficientemente",
                "Utiliza touch para forzar la recompilacion en sistemas Makefile",
            ],
            "relatedCommands": ["linux-mkdir", "linux-stat", "linux-chmod"],
            "resources": [
                {
                    "title": "Pagina man de touch",
                    "href": "https://man7.org/linux/man-pages/man1/touch.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Touch modifica el contenido de un archivo existente?",
                    "a": "No. Touch solo actualiza las marcas de tiempo (fecha de acceso y modificacion). El contenido permanece igual.",
                },
                {
                    "q": "Como creo un archivo con contenido usando touch?",
                    "a": 'Touch solo crea archivos vacios. Para crear un archivo con contenido usa echo "texto" > archivo.txt.',
                },
            ],
        },
        "linux-cp": {
            "id": "linux-cp",
            "title": "cp",
            "description": "Copia archivos y directorios",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
            "introduction": "El comando cp (copy) duplica archivos y directorios de una ubicacion a otra. Es una herramienta esencial para crear copias de seguridad, distribuir archivos y organizar informacion en el sistema.",
            "syntax": "cp [opciones] origen destino",
            "options": [
                {"flag": "-r", "description": "Copiar directorios recursivamente"},
                {"flag": "-i", "description": "Preguntar antes de sobrescribir"},
                {"flag": "-v", "description": "Mostrar cada archivo copiado"},
                {
                    "flag": "-p",
                    "description": "Preservar atributos originales (permisos, fechas)",
                },
                {
                    "flag": "-a",
                    "description": "Modo archivo: preserva todo (equivalente a -dpR)",
                },
                {"flag": "-f", "description": "Forzar sobrescribir sin preguntar"},
                {"flag": "-n", "description": "No sobrescribir archivos existentes"},
            ],
            "basicExamples": [
                {
                    "desc": "Copiar un archivo a otro nombre",
                    "cmd": "cp archivo.txt archivo_copia.txt",
                },
                {
                    "desc": "Copiar un archivo a un directorio",
                    "cmd": "cp archivo.txt /tmp/",
                },
                {
                    "desc": "Copiar un directorio recursivamente",
                    "cmd": "cp -r directorio/ destino/",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Copiar preservando permisos y fechas originales",
                    "cmd": "cp -a archivo.txt /backup/",
                },
                {
                    "desc": "Copiar todos los .txt a un directorio sin sobrescribir",
                    "cmd": "cp -n *.txt /backup/",
                },
            ],
            "commonErrors": [
                {
                    "error": "cp: omitiendo el directorio",
                    "solution": "No puedes copiar directorios sin -r. Usa cp -r directorio destino/",
                },
                {
                    "error": "cp: no se puede sobrescribir: Permiso denegado",
                    "solution": "No tienes permisos de escritura en el destino. Usa sudo o elige otro destino",
                },
            ],
            "bestPractices": [
                "Usa cp -i para evitar sobrescribir archivos importantes accidentalmente",
                "Usa cp -a para crear copias de seguridad que conserven todos los atributos",
                "Siempre termina los directorios destino con / para evitar confusiones",
            ],
            "relatedCommands": ["linux-mv", "linux-rsync", "linux-scp"],
            "resources": [
                {
                    "title": "Pagina man de cp",
                    "href": "https://man7.org/linux/man-pages/man1/cp.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como copio un directorio entero con todo su contenido?",
                    "a": "Usa cp -r directorio_origen directorio_destino/. El flag -r copia todos los archivos y subdirectorios.",
                },
                {
                    "q": "Como evito sobrescribir archivos existentes?",
                    "a": "Usa cp -i para que pida confirmacion o cp -n para que nunca sobrescriba sin preguntar.",
                },
            ],
        },
        "linux-mv": {
            "id": "linux-mv",
            "title": "mv",
            "description": "Mueve o renombra archivos y directorios",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg>',
            "introduction": "El comando mv (move) se utiliza para mover archivos y directorios de una ubicacion a otra, o para renombrarlos. A diferencia de cp, mv no crea una copia sino que cambia la ubicacion del archivo original.",
            "syntax": "mv [opciones] origen destino",
            "options": [
                {"flag": "-i", "description": "Preguntar antes de sobrescribir"},
                {"flag": "-f", "description": "Forzar sobrescribir sin preguntar"},
                {"flag": "-n", "description": "No sobrescribir archivos existentes"},
                {"flag": "-v", "description": "Mostrar cada archivo movido"},
                {
                    "flag": "-u",
                    "description": "Mover solo si el origen es mas reciente",
                },
                {"flag": "-b", "description": "Crear respaldo antes de sobrescribir"},
            ],
            "basicExamples": [
                {
                    "desc": "Renombrar un archivo",
                    "cmd": "mv viejo_nombre.txt nuevo_nombre.txt",
                },
                {
                    "desc": "Mover un archivo a un directorio",
                    "cmd": "mv archivo.txt /home/usuario/documentos/",
                },
                {
                    "desc": "Mover varios archivos a un directorio",
                    "cmd": "mv *.txt /tmp/",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Mover archivos modificados hoy a un directorio de backup",
                    "cmd": "find . -mtime 0 -exec mv {} /backup/ \\\\;",
                },
                {
                    "desc": "Renombrar archivos anadiendo un prefijo de forma segura",
                    "cmd": 'for f in *.txt; do mv -i "$f" "prefix_$f"; done',
                },
            ],
            "commonErrors": [
                {
                    "error": "mv: no se puede mover: No existe el archivo o directorio",
                    "solution": "Verifica que tanto el origen como el destino sean rutas validas",
                },
                {
                    "error": "mv: permiso denegado",
                    "solution": "No tienes permisos de escritura en el destino o permisos de eliminacion en el origen",
                },
            ],
            "bestPractices": [
                "Usa mv -i para evitar sobrescribir archivos importantes accidentalmente",
                "Para renombrar archivos, asegurate de que el destino este en el mismo directorio",
                "Usa mv -v para verificar que los archivos se movieron correctamente",
            ],
            "relatedCommands": ["linux-cp", "linux-rm", "linux-touch"],
            "resources": [
                {
                    "title": "Pagina man de mv",
                    "href": "https://man7.org/linux/man-pages/man1/mv.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como renombro un archivo sin moverlo?",
                    "a": "Simplemente usa mv nombre_viejo.txt nombre_nuevo.txt cuando ambos esten en el mismo directorio.",
                },
                {
                    "q": "Mv sobrescribe archivos existentes?",
                    "a": "Si, por defecto. Usa -i para que pida confirmacion o -n para no sobrescribir nunca.",
                },
            ],
        },
        "linux-rm": {
            "id": "linux-rm",
            "title": "rm",
            "description": "Elimina archivos y directorios",
            "category": "Linux",
            "icon": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
            "introduction": "El comando rm (remove) elimina archivos y directorios del sistema de archivos de forma permanente, sin posibilidad de recuperacion facil desde la linea de comandos.",
            "syntax": "rm [opciones] archivo...",
            "options": [
                {
                    "flag": "-r",
                    "description": "Eliminar directorios y su contenido recursivamente",
                },
                {
                    "flag": "-f",
                    "description": "Forzar eliminacion sin pedir confirmacion",
                },
                {"flag": "-i", "description": "Preguntar antes de cada eliminacion"},
                {"flag": "-v", "description": "Mostrar cada archivo eliminado"},
                {
                    "flag": "-rf",
                    "description": "Forzar eliminacion recursiva (muy peligroso)",
                },
            ],
            "basicExamples": [
                {"desc": "Eliminar un archivo", "cmd": "rm archivo.txt"},
                {
                    "desc": "Eliminar varios archivos",
                    "cmd": "rm archivo1.txt archivo2.txt archivo3.txt",
                },
                {
                    "desc": "Eliminar archivos con confirmacion",
                    "cmd": "rm -i archivo.txt",
                },
            ],
            "advancedExamples": [
                {
                    "desc": "Eliminar recursivamente un directorio y todo su contenido",
                    "cmd": "rm -r directorio/",
                },
                {
                    "desc": "Eliminar archivos .log de hace mas de 30 dias",
                    "cmd": "find /var/log -name '*.log' -mtime +30 -exec rm -f {} \\\\;",
                },
            ],
            "commonErrors": [
                {
                    "error": "rm: no se puede eliminar: No existe el archivo o directorio",
                    "solution": "Verifica la ruta y el nombre del archivo. Usa ls para comprobar si existe",
                },
                {
                    "error": "rm: no se puede eliminar un directorio",
                    "solution": "Usa rm -r para eliminar directorios recursivamente. rm sin -r solo funciona con archivos",
                },
            ],
            "bestPractices": [
                "Siempre usa rm -i antes de rm -rf para verificar que se va a eliminar",
                "Evita usar rm con comodines amplios sin verificar primero con ls",
                "Considera usar la papelera de reciclaje (trash-put) para archivos importantes",
            ],
            "relatedCommands": ["linux-rmdir", "linux-ls", "linux-find"],
            "resources": [
                {
                    "title": "Pagina man de rm",
                    "href": "https://man7.org/linux/man-pages/man1/rm.1.html",
                }
            ],
            "faq": [
                {
                    "q": "Como recupero un archivo eliminado con rm?",
                    "a": "Es muy dificil. rm elimina permanentemente. Sin herramientas especiales como extundelete o photorec, la recuperacion es muy limitada.",
                },
                {
                    "q": "Es seguro usar rm -rf /?",
                    "a": "Nunca uses rm -rf / sin --no-preserve-root. Destruiria todo el sistema.",
                },
            ],
        },
    }
)
print("Entries 1-10 written")
