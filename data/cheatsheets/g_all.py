#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os, sys

S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'


def sv(i):
    return S + i + "</svg>"


def o(f, d):
    return {"flag": f, "description": d}


def ex(d, c):
    return {"desc": d, "cmd": c}


def er(e, s):
    return {"error": e, "solution": s}


def fq(q, a):
    return {"q": q, "a": a}


def rs(t, h):
    return {"title": t, "href": h}


entries = {}

# 1
entries["linux-pwd"] = {
    "id": "linux-pwd",
    "title": "pwd",
    "description": "Imprime el directorio de trabajo actual",
    "category": "Linux",
    "icon": sv(
        '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'
    ),
    "introduction": "El comando pwd (print working directory) muestra la ruta completa del directorio en el que te encuentras actualmente. Es fundamental para saber donde estas dentro del sistema de archivos.",
    "syntax": "pwd [opciones]",
    "options": [
        o("-L", "Mostrar la ruta logica (incluyendo enlaces simbolicos)"),
        o("-P", "Mostrar la ruta fisica (resolviendo enlaces simbolicos)"),
    ],
    "basicExamples": [
        ex("Mostrar el directorio de trabajo actual", "pwd"),
        ex("Mostrar la ruta fisica", "pwd -P"),
        ex("Mostrar la ruta logica", "pwd -L"),
    ],
    "advancedExamples": [
        ex("Guardar la ruta actual en una variable", 'DIR=$(pwd) && echo "$DIR"'),
        ex("Cambiar al directorio padre y mostrar la ruta", "cd .. && pwd"),
    ],
    "commonErrors": [
        er(
            "pwd -P muestra una ruta diferente",
            "Esto ocurre dentro de un enlace simbolico; usa pwd -L para ver la ruta logica",
        )
    ],
    "bestPractices": [
        "Usa pwd antes de ejecutar comandos de copia o movimiento",
        "Combina pwd con cd para navegar de forma mas segura",
        "En scripts, usa pwd -P para obtener la ruta real",
    ],
    "relatedCommands": ["linux-cd", "linux-ls", "linux-tree"],
    "resources": [
        rs("Pagina man de pwd", "https://man7.org/linux/man-pages/man1/pwd.1.html")
    ],
    "faq": [
        fq(
            "Cual es la diferencia entre pwd -L y pwd -P?",
            "pwd -L muestra la ruta logica, pwd -P la fisica resolviendo enlaces.",
        ),
        fq(
            "Que hace cd sin argumentos?",
            "Te lleva al directorio home del usuario actual.",
        ),
    ],
}

# 2
entries["linux-ls"] = {
    "id": "linux-ls",
    "title": "ls",
    "description": "Lista el contenido de un directorio",
    "category": "Linux",
    "icon": sv(
        '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>'
    ),
    "introduction": "El comando ls es uno de los mas utilizados en Linux. Lista archivos y directorios proporcionando permisos, tamano, fecha de modificacion y propietario.",
    "syntax": "ls [opciones] [archivo...]",
    "options": [
        o("-l", "Formato de lista largo con detalles"),
        o("-a", "Mostrar archivos ocultos"),
        o("-h", "Mostrar tamanos en formato legible"),
        o("-R", "Listar recursivamente"),
        o("-t", "Ordenar por fecha de modificacion"),
        o("-S", "Ordenar por tamano"),
        o("--color", "Colorear la salida segun el tipo de archivo"),
    ],
    "basicExamples": [
        ex("Listar archivos del directorio actual", "ls"),
        ex("Listar todos los archivos con detalles", "ls -la"),
        ex("Listar archivos con tamanos legibles", "ls -lh"),
    ],
    "advancedExamples": [
        ex("Ordenar por tamano de mayor a menor", "ls -lhS"),
        ex("Listar recursivamente solo directorios", "ls -ld */"),
    ],
    "commonErrors": [
        er(
            "No se muestran archivos ocultos",
            "Usa la opcion -a para incluir archivos que empiezan con punto",
        ),
        er("La salida es demasiado larga", "Combina con less (ls -la | less)"),
    ],
    "bestPractices": [
        "Usa ls -lh para tamanos en formato legible",
        "Combina ls con alias: alias ll='ls -la'",
        "Usa ls -lt para ver los archivos modificados mas recientemente",
    ],
    "relatedCommands": ["linux-tree", "linux-find", "linux-stat"],
    "resources": [
        rs("Pagina man de ls", "https://man7.org/linux/man-pages/man1/ls.1.html")
    ],
    "faq": [
        fq(
            "Como ver los permisos?",
            "Usa ls -l para ver permisos, propietario, tamano y fecha.",
        ),
        fq("Como listo archivos de otro directorio?", "ls /home/usuario/documentos"),
    ],
}

# 3
entries["linux-cd"] = {
    "id": "linux-cd",
    "title": "cd",
    "description": "Cambia el directorio de trabajo actual",
    "category": "Linux",
    "icon": sv(
        '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>'
    ),
    "introduction": "El comando cd (change directory) permite navegar entre directorios del sistema de archivos. Es un comando integrado del shell fundamental para la navegacion.",
    "syntax": "cd [directorio]",
    "options": [
        o("~", "Ir al directorio home"),
        o("..", "Ir al directorio padre"),
        o("-", "Ir al directorio anterior"),
        o("/", "Ir al directorio raiz"),
    ],
    "basicExamples": [
        ex("Ir al directorio home", "cd ~"),
        ex("Ir al directorio de documentos", "cd /home/usuario/docs"),
        ex("Volver al directorio anterior", "cd -"),
    ],
    "advancedExamples": [
        ex("Crear directorio y entrar", "mkdir -p nuevo && cd $_"),
        ex("Ir al home de otro usuario", "cd ~otro_usuario"),
    ],
    "commonErrors": [
        er(
            "bash: cd: No such file or directory",
            "Verifica que el directorio exista con ls",
        ),
        er(
            "No se puede volver al directorio anterior",
            "Asegurate de haber cambiado de directorio al menos una vez antes de cd -",
        ),
    ],
    "bestPractices": [
        "Usa tabulador para autocompletar rutas",
        "Comprueba tu ubicacion con pwd despues de cambiar",
        "Usa cd - para alternar entre dos directorios",
    ],
    "relatedCommands": ["linux-pwd", "linux-pushd", "linux-popd"],
    "resources": [
        rs(
            "Guia de navegacion",
            "https://www.gnu.org/software/bash/manual/html_node/Directory-Builtins.html",
        )
    ],
    "faq": [
        fq(
            "Que hace cd sin argumentos?",
            "Te lleva al directorio home del usuario actual.",
        ),
        fq(
            "Como alterno entre dos directorios?",
            "Usa cd - que alterna entre el actual y el anterior.",
        ),
    ],
}

# 4
entries["linux-tree"] = {
    "id": "linux-tree",
    "title": "tree",
    "description": "Muestra una jerarquia de directorios en forma de arbol",
    "category": "Linux",
    "icon": sv(
        '<line x1="12" y1="2" x2="12" y2="22"/><line x1="5" y1="8" x2="19" y2="8"/><line x1="2" y1="14" x2="8" y2="14"/><line x1="16" y1="14" x2="22" y2="14"/><line x1="5" y1="20" x2="8" y2="20"/><line x1="16" y1="20" x2="19" y2="20"/>'
    ),
    "introduction": "El comando tree muestra la estructura de directorios y archivos de una ruta en forma de arbol. Es ideal para visualizar la organizacion de un proyecto.",
    "syntax": "tree [opciones] [directorio]",
    "options": [
        o("-a", "Mostrar archivos ocultos"),
        o("-d", "Mostrar solo directorios"),
        o("-L nivel", "Limitar la profundidad del arbol"),
        o("--dirsfirst", "Mostrar directorios antes que archivos"),
    ],
    "basicExamples": [
        ex("Mostrar el arbol del directorio actual", "tree"),
        ex("Mostrar solo directorios", "tree -d"),
        ex("Limitar la profundidad a 2 niveles", "tree -L 2"),
    ],
    "advancedExamples": [
        ex("Arbol con archivos ocultos y rutas completas", "tree -af"),
        ex("Directorios primero, limitar a 3 niveles", "tree -d --dirsfirst -L 3"),
    ],
    "commonErrors": [
        er(
            "bash: tree: command not found",
            "Instala con: sudo apt install tree (Debian/Ubuntu)",
        ),
        er(
            "La salida es demasiado grande",
            "Usa -L para limitar la profundidad o pipe con less",
        ),
    ],
    "bestPractices": [
        "Usa tree -d para ver solo la estructura de directorios",
        "Combina con -L para limitar niveles",
        "Usa --dirsfirst para agrupar directorios al inicio",
    ],
    "relatedCommands": ["linux-ls", "linux-find", "linux-du"],
    "resources": [
        rs("Pagina man de tree", "https://man7.org/linux/man-pages/man1/tree.1.html")
    ],
    "faq": [
        fq(
            "Como instalo tree?",
            "Debian/Ubuntu: sudo apt install tree. macOS: brew install tree.",
        ),
        fq("Como guardo la salida en un archivo?", "tree > estructura.txt"),
    ],
}

# 5
entries["linux-mkdir"] = {
    "id": "linux-mkdir",
    "title": "mkdir",
    "description": "Crea directorios nuevos",
    "category": "Linux",
    "icon": sv(
        '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>'
    ),
    "introduction": "El comando mkdir (make directory) crea uno o mas directorios nuevos. Es fundamental para organizar archivos y estructurar proyectos.",
    "syntax": "mkdir [opciones] directorio...",
    "options": [
        o("-p", "Crear directorios padres intermedios si no existen"),
        o("-m", "Establecer permisos al momento de crearlo"),
        o("-v", "Mostrar un mensaje por cada directorio creado"),
    ],
    "basicExamples": [
        ex("Crear un directorio", "mkdir proyectos"),
        ex("Crear varios directorios", "mkdir dir1 dir2 dir3"),
        ex("Crear con permisos especificos", "mkdir -m 755 publico"),
    ],
    "advancedExamples": [
        ex(
            "Crear estructura completa anidada", "mkdir -p proyectos/web/src/components"
        ),
        ex("Crear directorios con verbose", "mkdir -vp backup/{daily,weekly,monthly}"),
    ],
    "commonErrors": [
        er(
            "mkdir: No se puede crear el directorio",
            "Usa -p para crear los directorios padres intermedios",
        ),
        er(
            "mkdir: Permiso denegado",
            "Necesitas permisos de escritura en el directorio padre o usar sudo",
        ),
    ],
    "bestPractices": [
        "Usa siempre mkdir -p para estructuras jerarquicas",
        "Define permisos con -m para directorios con restricciones",
        "Combina con -v para confirmar la creacion visualmente",
    ],
    "relatedCommands": ["linux-rmdir", "linux-touch", "linux-chmod"],
    "resources": [
        rs("Pagina man de mkdir", "https://man7.org/linux/man-pages/man1/mkdir.1.html")
    ],
    "faq": [
        fq(
            "Como creo varios directorios anidados?",
            "mkdir -p ruta/nivel1/nivel2/nivel3",
        ),
        fq(
            "Que significa -p?",
            "-p crea automaticamente los directorios intermedios que no existan.",
        ),
    ],
}

# 6
entries["linux-rmdir"] = {
    "id": "linux-rmdir",
    "title": "rmdir",
    "description": "Elimina directorios vacios",
    "category": "Linux",
    "icon": sv(
        '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><line x1="9" y1="14" x2="15" y2="14"/>'
    ),
    "introduction": "El comando rmdir (remove directory) elimina directorios vacios. Solo funciona cuando el directorio esta completamente vacio, lo que lo hace seguro.",
    "syntax": "rmdir [opciones] directorio...",
    "options": [
        o("-p", "Eliminar el directorio y sus padres vacios"),
        o("--ignore-fail-on-non-empty", "No fallar si un directorio no esta vacio"),
    ],
    "basicExamples": [
        ex("Eliminar un directorio vacio", "rmdir directorio_vacio"),
        ex("Eliminar varios directorios vacios", "rmdir dir1 dir2 dir3"),
        ex("Eliminar con verbose", "rmdir -v directorio_vacio"),
    ],
    "advancedExamples": [
        ex("Eliminar jerarquia de directorios vacios", "rmdir -p nivel1/nivel2/nivel3"),
        ex(
            "Eliminar multiples sin fallar",
            "rmdir --ignore-fail-on-non-empty dir1 dir2",
        ),
    ],
    "commonErrors": [
        er(
            "rmdir: El directorio no esta vacio",
            "rmdir solo elimina directorios vacios. Usa rm -r para directorios con contenido",
        ),
        er(
            "rmdir: permiso denegado",
            "Verifica permisos de escritura en el directorio padre",
        ),
    ],
    "bestPractices": [
        "Usa rmdir para eliminar directorios vacios de forma segura",
        "Combina con -p para eliminar cadenas de directorios vacios",
        "Verifica el contenido con ls antes de eliminar",
    ],
    "relatedCommands": ["linux-rm", "linux-mkdir", "linux-ls"],
    "resources": [
        rs("Pagina man de rmdir", "https://man7.org/linux/man-pages/man1/rmdir.1.html")
    ],
    "faq": [
        fq(
            "Como elimino un directorio que no esta vacio?",
            "Usa rm -r directorio para eliminar todo su contenido.",
        ),
        fq(
            "Cuando usar rmdir vs rm -r?",
            "rmdir para vacios (seguro). rm -r para directorios con contenido (peligroso).",
        ),
    ],
}

# 7
entries["linux-touch"] = {
    "id": "linux-touch",
    "title": "touch",
    "description": "Crea archivos vacios o actualiza tiempos de acceso",
    "category": "Linux",
    "icon": sv('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    "introduction": "El comando touch crea archivos vacios o actualiza las marcas de tiempo de archivos existentes. Util para crear archivos de prueba o forzar recompilaciones.",
    "syntax": "touch [opciones] archivo...",
    "options": [
        o("-a", "Solo cambiar la marca de tiempo de acceso"),
        o("-m", "Solo cambiar la marca de tiempo de modificacion"),
        o("-c", "No crear el archivo si no existe"),
        o("-d", "Establecer una fecha y hora especifica"),
    ],
    "basicExamples": [
        ex("Crear un archivo vacio", "touch archivo.txt"),
        ex("Crear multiples archivos vacios", "touch file1.txt file2.txt file3.txt"),
        ex("Actualizar la marca de tiempo", "touch archivo_existente.txt"),
    ],
    "advancedExamples": [
        ex("Crear archivos numerados del 01 al 10", "touch file{01..10}.txt"),
        ex(
            "Establecer una fecha especifica",
            "touch -d '2024-01-15 10:30:00' archivo.txt",
        ),
    ],
    "commonErrors": [
        er(
            "touch: no se puede crear el archivo",
            "El directorio padre debe existir. Crea con mkdir -p primero",
        ),
        er(
            "touch: permiso denegado",
            "Necesitas permisos de escritura en el directorio destino",
        ),
    ],
    "bestPractices": [
        "Usa touch para crear archivos de prueba rapidamente",
        "Combina con llaves {} para crear secuencias de archivos",
        "Utiliza touch para forzar recompilacion en Makefiles",
    ],
    "relatedCommands": ["linux-mkdir", "linux-stat", "linux-chmod"],
    "resources": [
        rs("Pagina man de touch", "https://man7.org/linux/man-pages/man1/touch.1.html")
    ],
    "faq": [
        fq(
            "Touch modifica el contenido?",
            "No. Solo actualiza marcas de tiempo. El contenido permanece igual.",
        ),
        fq(
            "Como creo un archivo con contenido?",
            'Touch solo crea vacios. Usa echo "texto" > archivo.txt',
        ),
    ],
}

# 8
entries["linux-cp"] = {
    "id": "linux-cp",
    "title": "cp",
    "description": "Copia archivos y directorios",
    "category": "Linux",
    "icon": sv(
        '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>'
    ),
    "introduction": "El comando cp (copy) duplica archivos y directorios de una ubicacion a otra. Es esencial para copias de seguridad y distribucion de archivos.",
    "syntax": "cp [opciones] origen destino",
    "options": [
        o("-r", "Copiar directorios recursivamente"),
        o("-i", "Preguntar antes de sobrescribir"),
        o("-v", "Mostrar cada archivo copiado"),
        o("-p", "Preservar atributos originales"),
        o("-a", "Modo archivo: preserva todo"),
        o("-f", "Forzar sobrescribir"),
        o("-n", "No sobrescribir archivos existentes"),
    ],
    "basicExamples": [
        ex("Copiar un archivo a otro nombre", "cp archivo.txt copia.txt"),
        ex("Copiar un archivo a un directorio", "cp archivo.txt /tmp/"),
        ex("Copiar un directorio recursivamente", "cp -r directorio/ destino/"),
    ],
    "advancedExamples": [
        ex("Copiar preservando todos los atributos", "cp -a archivo.txt /backup/"),
        ex("Copiar .txt sin sobrescribir", "cp -n *.txt /backup/"),
    ],
    "commonErrors": [
        er(
            "cp: omitiendo el directorio",
            "No puedes copiar directorios sin -r. Usa cp -r directorio destino/",
        ),
        er(
            "cp: Permiso denegado",
            "No tienes permisos de escritura en el destino. Usa sudo.",
        ),
    ],
    "bestPractices": [
        "Usa cp -i para evitar sobrescribir archivos importantes",
        "Usa cp -a para copias de seguridad que conserven todos los atributos",
        "Termina los directorios destino con / para evitar confusiones",
    ],
    "relatedCommands": ["linux-mv", "linux-rsync", "linux-scp"],
    "resources": [
        rs("Pagina man de cp", "https://man7.org/linux/man-pages/man1/cp.1.html")
    ],
    "faq": [
        fq(
            "Como copio un directorio entero?",
            "cp -r directorio_origen directorio_destino/",
        ),
        fq(
            "Como evito sobrescribir?",
            "cp -i para confirmacion o cp -n para nunca sobrescribir.",
        ),
    ],
}

# 9
entries["linux-mv"] = {
    "id": "linux-mv",
    "title": "mv",
    "description": "Mueve o renombra archivos y directorios",
    "category": "Linux",
    "icon": sv('<path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/>'),
    "introduction": "El comando mv (move) mueve archivos y directorios de una ubicacion a otra, o los renombra. A diferencia de cp, mv no crea copia sino que cambia la ubicacion.",
    "syntax": "mv [opciones] origen destino",
    "options": [
        o("-i", "Preguntar antes de sobrescribir"),
        o("-f", "Forzar sobrescribir sin preguntar"),
        o("-n", "No sobrescribir archivos existentes"),
        o("-v", "Mostrar cada archivo movido"),
        o("-u", "Mover solo si el origen es mas reciente"),
        o("-b", "Crear respaldo antes de sobrescribir"),
    ],
    "basicExamples": [
        ex("Renombrar un archivo", "mv viejo.txt nuevo.txt"),
        ex("Mover un archivo a un directorio", "mv archivo.txt /home/user/docs/"),
        ex("Mover varios archivos", "mv *.txt /tmp/"),
    ],
    "advancedExamples": [
        ex(
            "Mover archivos modificados hoy a backup",
            "find . -mtime 0 -exec mv {} /backup/ \\\\;",
        ),
        ex(
            "Renombrar con prefijo de forma segura",
            'for f in *.txt; do mv -i "$f" "prefix_$f"; done',
        ),
    ],
    "commonErrors": [
        er("mv: no se puede mover", "Verifica que origen y destino sean rutas validas"),
        er(
            "mv: permiso denegado",
            "No tienes permisos de escritura en el destino o eliminacion en el origen",
        ),
    ],
    "bestPractices": [
        "Usa mv -i para evitar sobrescribir archivos importantes",
        "Para renombrar, asegurate que destino este en el mismo directorio",
        "Usa mv -v para verificar que los archivos se movieron",
    ],
    "relatedCommands": ["linux-cp", "linux-rm", "linux-touch"],
    "resources": [
        rs("Pagina man de mv", "https://man7.org/linux/man-pages/man1/mv.1.html")
    ],
    "faq": [
        fq(
            "Como renombro un archivo?",
            "mv nombre_viejo.txt nombre_nuevo.txt en el mismo directorio.",
        ),
        fq(
            "Mv sobrescribe archivos existentes?",
            "Si, por defecto. Usa -i para confirmar o -n para no sobrescribir.",
        ),
    ],
}

# 10
entries["linux-rm"] = {
    "id": "linux-rm",
    "title": "rm",
    "description": "Elimina archivos y directorios",
    "category": "Linux",
    "icon": sv(
        '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>'
    ),
    "introduction": "El comando rm (remove) elimina archivos y directorios de forma permanente, sin posibilidad de recuperacion facil desde la linea de comandos.",
    "syntax": "rm [opciones] archivo...",
    "options": [
        o("-r", "Eliminar directorios y contenido recursivamente"),
        o("-f", "Forzar eliminacion sin confirmacion"),
        o("-i", "Preguntar antes de cada eliminacion"),
        o("-v", "Mostrar cada archivo eliminado"),
        o("-rf", "Forzar eliminacion recursiva (peligroso)"),
    ],
    "basicExamples": [
        ex("Eliminar un archivo", "rm archivo.txt"),
        ex("Eliminar varios archivos", "rm archivo1.txt archivo2.txt"),
        ex("Eliminar con confirmacion", "rm -i archivo.txt"),
    ],
    "advancedExamples": [
        ex("Eliminar directorio recursivamente", "rm -r directorio/"),
        ex(
            "Eliminar .log de hace mas de 30 dias",
            "find /var/log -name '*.log' -mtime +30 -exec rm -f {} \\\\;",
        ),
    ],
    "commonErrors": [
        er("rm: no se puede eliminar", "Verifica la ruta con ls"),
        er(
            "rm: no se puede eliminar un directorio",
            "Usa rm -r para eliminar directorios recursivamente",
        ),
    ],
    "bestPractices": [
        "Siempre usa rm -i antes de rm -rf",
        "Evita rm con comodines amplios sin verificar con ls",
        "Considera trash-put para archivos importantes",
    ],
    "relatedCommands": ["linux-rmdir", "linux-ls", "linux-find"],
    "resources": [
        rs("Pagina man de rm", "https://man7.org/linux/man-pages/man1/rm.1.html")
    ],
    "faq": [
        fq(
            "Como recupero un archivo eliminado?",
            "Es muy dificil. rm elimina permanentemente.",
        ),
        fq(
            "Es seguro rm -rf /?",
            "Nunca uses rm -rf / sin --no-preserve-root. Destruiria todo.",
        ),
    ],
}

# 11
entries["linux-cat"] = {
    "id": "linux-cat",
    "title": "cat",
    "description": "Concatena y muestra el contenido de archivos",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>'
    ),
    "introduction": "El comando cat (concatenate) muestra el contenido completo de uno o mas archivos en la salida estandar. Util para visualizar archivos pequenos, concatenar archivos o crear archivos rapidamente.",
    "syntax": "cat [opciones] [archivo...]",
    "options": [
        o("-n", "Numerar todas las lineas"),
        o("-b", "Numerar solo lineas no vacias"),
        o("-s", "Comprimir lineas vacias multiples"),
        o("-E", "Mostrar $ al final de cada linea"),
        o("-T", "Mostrar tabuladores como ^I"),
        o("-A", "Mostrar caracteres no imprimibles"),
    ],
    "basicExamples": [
        ex("Mostrar el contenido de un archivo", "cat archivo.txt"),
        ex("Mostrar con numeracion de lineas", "cat -n archivo.txt"),
        ex("Concatenar dos archivos", "cat archivo1.txt archivo2.txt"),
    ],
    "advancedExamples": [
        ex(
            "Crear un archivo con heredoc",
            "cat > archivo.txt <<EOF\\nLinea 1\\nLinea 2\\nEOF",
        ),
        ex("Agregar texto al final", "cat >> archivo.txt <<EOF\\nNueva linea\\nEOF"),
    ],
    "commonErrors": [
        er(
            "cat: No existe el archivo",
            "Verifica que el archivo exista y la ruta sea correcta",
        ),
        er(
            "Salida demasiado larga para archivos grandes",
            "Usa less o more para navegar pagina por pagina",
        ),
    ],
    "bestPractices": [
        "Para archivos grandes usa less o more",
        "Combina cat con grep para filtrar contenido",
        "Usa cat -n para revisar archivos con numeracion",
    ],
    "relatedCommands": ["linux-less", "linux-more", "linux-head"],
    "resources": [
        rs("Pagina man de cat", "https://man7.org/linux/man-pages/man1/cat.1.html")
    ],
    "faq": [
        fq(
            "Cuando usar cat vs less?",
            "Cat para archivos pequenos o concatenar. Less para archivos grandes.",
        ),
        fq(
            "Como creo un archivo desde la linea de comandos?",
            "cat > archivo.txt, escribe, y presiona Ctrl+D.",
        ),
    ],
}

# 12
entries["linux-tac"] = {
    "id": "linux-tac",
    "title": "tac",
    "description": "Muestra archivos invertido linea por linea",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="8 13 12 17 16 13"/><line x1="12" y1="17" x2="12" y2="9"/>'
    ),
    "introduction": "El comando tac es el inverso de cat. Muestra el contenido de archivos invirtiendo el orden de las lineas. Util para logs donde la info mas reciente esta al final.",
    "syntax": "tac [opciones] [archivo...]",
    "options": [
        o("-s", "Especificar el separador de lineas"),
        o("-b", "Adjuntar separador antes de cada registro"),
        o("-r", "Tratar el separador como expresion regular"),
    ],
    "basicExamples": [
        ex("Mostrar archivo con lineas en orden inverso", "tac archivo.txt"),
        ex("Invertir y numerar lineas", "tac archivo.txt | cat -n"),
        ex("Usar separador diferente", "tac -s '::' archivo.txt"),
    ],
    "advancedExamples": [
        ex(
            "Ultimas 10 lineas de log en orden cronologico",
            "tac archivo.log | head -n 10",
        ),
        ex("Invertir con coma como separador", "tac -s ',' datos.csv | head -n 5"),
    ],
    "commonErrors": [
        er(
            "tac: No existe el archivo",
            "Verifica que el archivo exista y la ruta sea correcta",
        ),
        er(
            "La salida no se ve como se espera",
            "Verifica el separador de linea del archivo. Usa tac -r si es necesario",
        ),
    ],
    "bestPractices": [
        "Usa tac para procesar logs con info reciente al final",
        "Combina tac con head para ver ultimas lineas en orden cronologico",
        "Usa tac -s con separador personalizado para archivos especiales",
    ],
    "relatedCommands": ["linux-cat", "linux-head", "linux-less"],
    "resources": [
        rs("Pagina man de tac", "https://man7.org/linux/man-pages/man1/tac.1.html")
    ],
    "faq": [
        fq(
            "Diferencia entre tac y cat?",
            "Cat muestra en orden normal, tac en orden inverso (ultima linea primero).",
        ),
        fq(
            "Tac invierte caracteres dentro de cada linea?",
            "No. Solo invierte el orden de lineas. Para invertir caracteres usa rev.",
        ),
    ],
}

# 13
entries["linux-less"] = {
    "id": "linux-less",
    "title": "less",
    "description": "Visualiza archivos de forma interactiva",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>'
    ),
    "introduction": "El comando less es un visualizador interactivo que permite navegar archivos grandes eficientemente. Permite moverse hacia adelante y atras sin cargar todo el archivo en memoria.",
    "syntax": "less [opciones] archivo",
    "options": [
        o("-N", "Mostrar numeros de linea"),
        o("-S", "Truncar lineas largas"),
        o("-R", "Interpretar codigos de color ANSI"),
        o("-X", "No borrar la pantalla al salir"),
        o("-i", "Ignorar mayusculas/minusculas en busquedas"),
        o("+/patron", "Buscar patron al abrir"),
    ],
    "basicExamples": [
        ex("Visualizar un archivo", "less archivo.txt"),
        ex("Con numeros de linea", "less -N archivo.txt"),
        ex("Con colores ANSI", "less -R archivo.log"),
    ],
    "advancedExamples": [
        ex("Buscar patron al abrir", "less +/ERROR archivo.log"),
        ex("Visualizar salida de un comando", "ls -la / | less"),
    ],
    "commonErrors": [
        er(
            "No se como salir de less",
            "Presiona q para salir. h para ver ayuda con atajos",
        ),
        er(
            "Los colores no se muestran",
            "Usa -R para interpretar codigos de color ANSI",
        ),
    ],
    "bestPractices": [
        "Presiona q para salir en cualquier momento",
        "Usa / para buscar adelante y ? para buscar atras",
        "Presiona h para ver ayuda de atajos de teclado",
    ],
    "relatedCommands": ["linux-more", "linux-cat", "linux-head"],
    "resources": [
        rs("Pagina man de less", "https://man7.org/linux/man-pages/man1/less.1.html")
    ],
    "faq": [
        fq(
            "Less vs more?",
            "Less es mas potente: navegar atras, busca mas rapido, no carga todo.",
        ),
        fq(
            "Como busco en less?",
            "/ patron para adelante, ? patron para atras. n siguiente, N anterior.",
        ),
    ],
}

# 14
entries["linux-more"] = {
    "id": "linux-more",
    "title": "more",
    "description": "Visualiza archivos de forma paginada",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/>'
    ),
    "introduction": "El comando more visualiza archivos pagina por pagina. Es mas basico que less ya que solo permite avanzar. Preinstalado en todas las distribuciones de Linux.",
    "syntax": "more [opciones] archivo",
    "options": [
        o("-c", "Limpiar pantalla en lugar de desplazar"),
        o("-d", "Mostrar instrucciones en la parte inferior"),
        o("-s", "Comprimir lineas vacias multiples"),
        o("+/patron", "Buscar patron al abrir"),
    ],
    "basicExamples": [
        ex("Visualizar archivo paginado", "more archivo.txt"),
        ex("Con limpieza de pantalla", "more -c archivo.log"),
        ex("Comprimir lineas vacias", "more -s archivo.txt"),
    ],
    "advancedExamples": [
        ex("Buscar patron al abrir", "more +/ERROR archivo.log"),
        ex("Paginar salida de un comando", "dmesg | more"),
    ],
    "commonErrors": [
        er(
            "No puedo volver atras",
            "more solo permite avanzar. Usa less si necesitas retroceder",
        ),
        er(
            "more: no existe el archivo",
            "Verifica que el archivo exista y la ruta sea correcta",
        ),
    ],
    "bestPractices": [
        "Espacio para avanzar, q para salir",
        "Usa less para mas funcionalidades",
        "Combina con pipes para paginar salida de otros comandos",
    ],
    "relatedCommands": ["linux-less", "linux-cat", "linux-head"],
    "resources": [
        rs("Pagina man de more", "https://man7.org/linux/man-pages/man1/more.1.html")
    ],
    "faq": [
        fq(
            "Cuando usar more vs less?",
            "More para paginacion simple. Less para archivos grandes o busquedas.",
        ),
        fq(
            "Como busco en more?",
            "/ patron. Solo busca hacia adelante. Usa less para mas libertad.",
        ),
    ],
}

# 15
entries["linux-head"] = {
    "id": "linux-head",
    "title": "head",
    "description": "Muestra las primeras lineas de un archivo",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/>'
    ),
    "introduction": "El comando head muestra las primeras lineas de un archivo. Por defecto muestra 10 lineas. Util para vista rapida del contenido sin cargar archivos completos.",
    "syntax": "head [opciones] [archivo...]",
    "options": [
        o("-n", "Numero de lineas a mostrar"),
        o("-c", "Numero de bytes a mostrar"),
        o("-q", "No mostrar nombres de archivo"),
        o("-v", "Mostrar siempre nombres de archivo"),
    ],
    "basicExamples": [
        ex("Primeras 10 lineas", "head archivo.txt"),
        ex("Primeras 20 lineas", "head -n 20 archivo.txt"),
        ex("Primeros 100 bytes", "head -c 100 archivo.txt"),
    ],
    "advancedExamples": [
        ex("Primeras 5 lineas de todos los .txt", "head -n 5 *.txt"),
        ex("Encabezado de un CSV", "head -n 1 datos.csv"),
    ],
    "commonErrors": [
        er(
            "head: No existe el archivo",
            "Verifica que el archivo exista y la ruta sea correcta",
        ),
        er(
            "Cabeceras de archivos no deseadas",
            "Usa -q para suprimir nombres de archivo",
        ),
    ],
    "bestPractices": [
        "Usa head para inspeccionar el inicio de archivos grandes",
        "Combina head -n 1 para obtener solo la primera linea",
        "Util para ver encabezados de CSV",
    ],
    "relatedCommands": ["linux-tail", "linux-less", "linux-cat"],
    "resources": [
        rs("Pagina man de head", "https://man7.org/linux/man-pages/man1/head.1.html")
    ],
    "faq": [
        fq(
            "head -n 5 vs head -5?", "Ambos equivalentes. La forma -n es mas explicita."
        ),
        fq("Como muestro solo la primera linea?", "head -n 1 archivo.txt"),
    ],
}

# 16
entries["linux-tail"] = {
    "id": "linux-tail",
    "title": "tail",
    "description": "Muestra las ultimas lineas de un archivo",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/><polyline points="15 15 12 18 9 15"/>'
    ),
    "introduction": "El comando tail muestra las ultimas lineas de un archivo. Por defecto 10 lineas. Especialmente util para monitorear logs en tiempo real con -f.",
    "syntax": "tail [opciones] [archivo...]",
    "options": [
        o("-n", "Numero de lineas a mostrar"),
        o("-c", "Numero de bytes a mostrar"),
        o("-f", "Seguir archivo mostrando nuevas lineas en tiempo real"),
        o("-q", "No mostrar nombres de archivo"),
        o("-s", "Intervalo de espera con -f"),
    ],
    "basicExamples": [
        ex("Ultimas 10 lineas de un log", "tail archivo.log"),
        ex("Ultimas 25 lineas", "tail -n 25 archivo.log"),
        ex("Seguir archivo en tiempo real", "tail -f archivo.log"),
    ],
    "advancedExamples": [
        ex("Seguir multiples logs", "tail -f /var/log/syslog /var/log/auth.log"),
        ex(
            "Filtrar ERROR en tiempo real",
            "tail -f archivo.log | grep --line-buffered ERROR",
        ),
    ],
    "commonErrors": [
        er("tail: No existe el archivo", "Verifica en /var/log/ para archivos de log"),
        er("El comando -f no termina", "Presiona Ctrl+C para detener tail -f"),
    ],
    "bestPractices": [
        "Usa tail -f para monitorear logs en tiempo real",
        "Combina tail -f con grep para filtrar patrones",
        "Usa tail -n para ver ultimas N lineas sin seguir",
    ],
    "relatedCommands": ["linux-head", "linux-cat", "linux-grep"],
    "resources": [
        rs("Pagina man de tail", "https://man7.org/linux/man-pages/man1/tail.1.html")
    ],
    "faq": [
        fq(
            "Como sigo un log en tiempo real?",
            "tail -f /var/log/archivo.log. Ctrl+C para salir.",
        ),
        fq(
            "Puedo seguir un archivo que no existe?",
            "Si: tail -f --retry archivo.log esperara a que se cree.",
        ),
    ],
}

# 17
entries["linux-nl"] = {
    "id": "linux-nl",
    "title": "nl",
    "description": "Numera las lineas de un archivo",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/>'
    ),
    "introduction": "El comando nl (number lines) numera las lineas de un archivo. Ofrece mas control que cat -n con formatos personalizados y manejo de lineas vacias.",
    "syntax": "nl [opciones] [archivo...]",
    "options": [
        o("-b", "Metodo de numeracion (a=todas, t=no vacias, n=ninguna)"),
        o("-n", "Formato de numero (ln=izquierda, rn=derecha, rz=cero derecha)"),
        o("-w", "Ancho del campo de numero"),
        o("-s", "Separador entre numero y texto"),
        o("-v", "Numero de inicio"),
    ],
    "basicExamples": [
        ex("Numerar todas las lineas", "nl archivo.txt"),
        ex("Numerar solo lineas no vacias", "nl -ba archivo.txt"),
        ex("Formato a la derecha", "nl -n rn archivo.txt"),
    ],
    "advancedExamples": [
        ex("Comenzar desde el 100", "nl -v 100 archivo.txt"),
        ex("Separador personalizado", "nl -s ': ' archivo.txt"),
    ],
    "commonErrors": [
        er(
            "nl: No existe el archivo",
            "Verifica que el archivo exista y la ruta sea correcta",
        ),
        er(
            "Numeracion inesperada",
            "Verifica -b. nl por defecto numera solo lineas no vacias",
        ),
    ],
    "bestPractices": [
        "Usa nl en lugar de cat -n para mas control",
        "Combina nl con grep para numerar lineas filtradas",
        "Usa -p para numeracion continua con lineas vacias",
    ],
    "relatedCommands": ["linux-cat", "linux-less", "linux-grep"],
    "resources": [
        rs("Pagina man de nl", "https://man7.org/linux/man-pages/man1/nl.1.html")
    ],
    "faq": [
        fq(
            "nl vs cat -n?",
            "Cat -n es simple. nl ofrece formatos, separadores y numeracion de bloques.",
        ),
        fq(
            "Como numero solo lineas no vacias?", "nl -ba archivo.txt o simplemente nl."
        ),
    ],
}

# 18
entries["linux-od"] = {
    "id": "linux-od",
    "title": "od",
    "description": "Volcado de archivos en varios formatos",
    "category": "Linux",
    "icon": sv(
        '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="16" x2="13" y2="16"/>'
    ),
    "introduction": "El comando od (octal dump) volcado el contenido de archivos en multiples formatos numericos. Util para inspeccionar archivos binarios en formato octal o hexadecimal.",
    "syntax": "od [opciones] [archivo...]",
    "options": [
        o("-A", "Base de direcciones (d=decimal, o=octal, x=hex)"),
        o("-t", "Formato de salida (c=caracteres, x=hex, o=octal)"),
        o("-j", "Saltar los primeros N bytes"),
        o("-N", "Leer solo N bytes"),
        o("-v", "No comprimir lineas identicas"),
    ],
    "basicExamples": [
        ex("Volcar en formato octal", "od archivo.bin"),
        ex("Volcar en hexadecimal", "od -A x -t x1z archivo.bin"),
        ex("Mostrar caracteres imprimibles", "od -c archivo.txt"),
    ],
    "advancedExamples": [
        ex("Primeros 16 bytes en hex", "od -A x -t x1z -N 16 archivo.bin"),
        ex("Saltar 512 bytes, mostrar decimal", "od -A d -t d2 -j 512 archivo.bin"),
    ],
    "commonErrors": [
        er("od: No existe el archivo", "Verifica que el archivo exista"),
        er("Salida confusa", "Ajusta -t para un formato mas comprensible"),
    ],
    "bestPractices": [
        "Usa -t x1z para hex con caracteres imprimibles",
        "Combina -j y -N para inspeccionar secciones especificas",
        "Util para analizar binarios y formatos de datos",
    ],
    "relatedCommands": ["linux-strings", "linux-file", "xxd"],
    "resources": [
        rs("Pagina man de od", "https://man7.org/linux/man-pages/man1/od.1.html")
    ],
    "faq": [
        fq(
            "Para que sirve od?",
            "Inspeccionar archivos binarios mostrando bytes en octal, hex, decimal o caracteres.",
        ),
        fq("Como veo un archivo en hex con caracteres?", "od -A x -t x1z archivo"),
    ],
}

# 19
entries["linux-strings"] = {
    "id": "linux-strings",
    "title": "strings",
    "description": "Imprime cadenas de texto legibles de archivos binarios",
    "category": "Linux",
    "icon": sv(
        '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 7h10"/><path d="M7 12h6"/><path d="M7 17h8"/>'
    ),
    "introduction": "El comando strings extrae cadenas de texto legibles de archivos binarios. Invaluable para analizar ejecutables, buscar mensajes de error o URLs embebidas.",
    "syntax": "strings [opciones] [archivo...]",
    "options": [
        o("-n", "Longitud minima de cadena (por defecto 4)"),
        o("-e", "Codificacion de caracteres"),
        o("-t", "Formato de posicion (o=octal, d=decimal, x=hex)"),
    ],
    "basicExamples": [
        ex("Extraer cadenas de un binario", "strings /usr/bin/programa"),
        ex("Cadenas de al menos 8 caracteres", "strings -n 8 archivo.bin"),
        ex("Posicion hexadecimal", "strings -t x archivo.bin"),
    ],
    "advancedExamples": [
        ex("Buscar URLs embebidas", "strings archivo.bin | grep -i http"),
        ex(
            "Cadenas y frecuencias",
            "strings archivo.exe | sort | uniq -c | sort -rn | head -20",
        ),
    ],
    "commonErrors": [
        er("strings: No existe el archivo", "Verifica que el archivo exista"),
        er("Demasiada salida", "Aumenta -n para filtrar cadenas cortas sin sentido"),
    ],
    "bestPractices": [
        "Usa -n para longitud minima de cadenas",
        "Combina con grep para buscar patrones en binarios",
        "Util para analisis forense basico",
    ],
    "relatedCommands": ["linux-od", "linux-file", "grep"],
    "resources": [
        rs(
            "Pagina man de strings",
            "https://man7.org/linux/man-pages/man1/strings.1.html",
        )
    ],
    "faq": [
        fq(
            "Que longitud minima usar?",
            "Por defecto 4. Para binarios grandes usa 8 o mas.",
        ),
        fq(
            "Strings en archivos de texto?",
            "Funciona pero no tiene sentido, ya que son legibles.",
        ),
    ],
}

# 20
entries["linux-file"] = {
    "id": "linux-file",
    "title": "file",
    "description": "Determina el tipo de archivo",
    "category": "Linux",
    "icon": sv(
        '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="12" cy="14" r="3"/>'
    ),
    "introduction": "El comando file determina el tipo de un archivo analizando su contenido (magic numbers) en lugar de la extension. Esencial para identificar archivos con extension incorrecta.",
    "syntax": "file [opciones] archivo...",
    "options": [
        o("-b", "Modo breve: no mostrar nombre del archivo"),
        o("-i", "Mostrar tipo MIME"),
        o("-f", "Leer nombres desde archivo de lista"),
        o("-z", "Descomprimir antes de analizar"),
        o("-L", "Seguir enlaces simbolicos"),
    ],
    "basicExamples": [
        ex("Determinar tipo de archivo", "file archivo.txt"),
        ex("Mostrar tipo MIME", "file -i imagen.png"),
        ex("Verificar multiples archivos", "file *.jpg"),
    ],
    "advancedExamples": [
        ex(
            "Encontrar archivos de tipo especifico",
            "find /tmp -exec file {} \\\\; | grep PNG",
        ),
        ex("Identificar archivos con extension incorrecta", "file --extension *.*"),
    ],
    "commonErrors": [
        er("file: No existe el archivo", "Verifica que el archivo exista"),
        er(
            "Tipo detectado no coincide con extension",
            "file analiza contenido real. Puede indicar archivo corrupto o mal renombrado",
        ),
    ],
    "bestPractices": [
        "Usa file antes de procesar archivos de tipo desconocido",
        "Combina con find para filtrar por tipo real",
        "Usa -i para tipo MIME en contextos web",
    ],
    "relatedCommands": ["linux-stat", "linux-strings", "linux-od"],
    "resources": [
        rs("Pagina man de file", "https://man7.org/linux/man-pages/man1/file.1.html")
    ],
    "faq": [
        fq(
            "Como funciona file?",
            "Analiza magic numbers al inicio del archivo para determinar tipo real.",
        ),
        fq(
            "Por que un .jpg es texto?",
            "Archivo corrupto, renombrado incorrectamente, o con solo texto.",
        ),
    ],
}

# 21
entries["linux-find"] = {
    "id": "linux-find",
    "title": "find",
    "description": "Busca archivos en una jerarquia de directorios",
    "category": "Linux",
    "icon": sv(
        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'
    ),
    "introduction": "El comando find es una de las herramientas mas poderosas de Linux para buscar archivos y directorios por nombre, tipo, tamano, fecha, permisos y mas. Es recursivo por defecto.",
    "syntax": "find [ruta] [expresiones]",
    "options": [
        o("-name", "Buscar por nombre (case-sensitive)"),
        o("-iname", "Buscar por nombre ignorando mayusculas"),
        o("-type", "Buscar por tipo (f=archivo, d=directorio)"),
        o("-size", "Buscar por tamano (+mas grande, -mas pequeno)"),
        o("-mtime", "Buscar por dias desde modificacion"),
        o("-exec", "Ejecutar comando en cada resultado"),
        o("-delete", "Eliminar archivos encontrados"),
        o("-maxdepth", "Limitar profundidad de busqueda"),
    ],
    "basicExamples": [
        ex("Buscar archivos por nombre", "find /home -name '*.txt'"),
        ex("Buscar solo directorios", "find . -type d -name 'src'"),
        ex("Archivos modificados en 7 dias", "find . -mtime -7"),
    ],
    "advancedExamples": [
        ex("Eliminar .tmp mayores a 100MB", "find / -name '*.tmp' -size +100M -delete"),
        ex(
            "Cambiar permisos de archivos .sh",
            "find . -name '*.sh' -exec chmod +x {} \\\\;",
        ),
    ],
    "commonErrors": [
        er(
            "Permiso denegado en varios directorios",
            "Redirige errores: find / -name 'archivo' 2>/dev/null",
        ),
        er(
            "Demasiados argumentos para exec",
            "Usa \\; al final o -exec cmd {} + para lotes",
        ),
    ],
    "bestPractices": [
        "Especifica el directorio de inicio mas especifico posible",
        "Usa 2>/dev/null para suprimir errores de permiso",
        "Combina con xargs para procesar multiples archivos",
    ],
    "relatedCommands": ["linux-locate", "linux-grep", "linux-xargs"],
    "resources": [
        rs("Pagina man de find", "https://man7.org/linux/man-pages/man1/find.1.html")
    ],
    "faq": [
        fq(
            "find vs locate?",
            "find busca en tiempo real. locate usa base de datos precompilada (mas rapido pero desactualizada).",
        ),
        fq(
            "Como busco archivos vacios?",
            "find . -type f -empty para archivos, find . -type d -empty para directorios.",
        ),
    ],
}

# 22
entries["linux-locate"] = {
    "id": "linux-locate",
    "title": "locate",
    "description": "Encuentra archivos por nombre usando una base de datos",
    "category": "Linux",
    "icon": sv(
        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M8 11h6"/><path d="M11 8v6"/>'
    ),
    "introduction": "El comando locate busca archivos por nombre usando una base de datos precompilada (mlocate/plocate). Mucho mas rapido que find pero depende de updatedb.",
    "syntax": "locate [opciones] patron",
    "options": [
        o("-i", "Ignorar mayusculas/minusculas"),
        o("-c", "Mostrar solo el conteo de resultados"),
        o("-l N", "Mostrar solo los primeros N resultados"),
        o("-r", "Usar expresiones regulares"),
    ],
    "basicExamples": [
        ex("Buscar archivos por nombre", "locate archivo.txt"),
        ex("Ignorar mayusculas", "locate -i archivo"),
        ex("Contar coincidencias", "locate -c '*.conf'"),
    ],
    "advancedExamples": [
        ex("Buscar .py en directorios especificos", "locate -r '/home.*\\\\.py$'"),
        ex("Actualizar BD y buscar", "sudo updatedb && locate nuevo_archivo"),
    ],
    "commonErrors": [
        er("locate: command not found", "Instala: sudo apt install mlocate"),
        er(
            "No encuentra archivos recien creados",
            "Ejecuta sudo updatedb para actualizar la base de datos",
        ),
    ],
    "bestPractices": [
        "Actualiza la BD con sudo updatedb periodicamente",
        "Usa locate para busquedas rapidas por nombre",
        "Para busquedas en tiempo real usa find",
    ],
    "relatedCommands": ["linux-find", "linux-whereis", "linux-which"],
    "resources": [
        rs(
            "Pagina man de locate",
            "https://man7.org/linux/man-pages/man1/locate.1.html",
        )
    ],
    "faq": [
        fq(
            "Por que no encuentra archivos nuevos?",
            "La BD se actualiza periodicamente. Ejecuta sudo updatedb.",
        ),
        fq(
            "locate vs find?",
            "Locate es mas rapido (BD indexada). find es mas preciso (tiempo real).",
        ),
    ],
}

# 23
entries["linux-which"] = {
    "id": "linux-which",
    "title": "which",
    "description": "Localiza un comando en el PATH",
    "category": "Linux",
    "icon": sv(
        '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>'
    ),
    "introduction": "El comando which localiza el ejecutable de un comando en el PATH. Util para determinar que version de un programa se ejecutara cuando lo llames.",
    "syntax": "which [comando...]",
    "options": [
        o("-a", "Mostrar todas las ocurrencias en PATH"),
        o("--skip-alias", "Ignorar alias al buscar"),
    ],
    "basicExamples": [
        ex("Localizar el comando ls", "which ls"),
        ex("Todos los ejecutables de python", "which -a python"),
        ex("Verificar ruta de bash", "which bash"),
    ],
    "advancedExamples": [
        ex("Comprobar rutas de multiples comandos", "which gcc g++ make cmake"),
        ex("Ignorar alias y encontrar binario real", "which --skip-alias ls"),
    ],
    "commonErrors": [
        er(
            "which: no se encontro",
            "Verifica que el comando exista y el PATH este configurado",
        ),
        er(
            "No encuentra comandos internos del shell",
            "Usa type para comandos internos como cd o export",
        ),
    ],
    "bestPractices": [
        "Usa which para verificar que ejecutable se ejecutara",
        "Combina con -a para ver todas las versiones en PATH",
        "Usa type para comandos internos del shell",
    ],
    "relatedCommands": ["linux-whereis", "type", "command"],
    "resources": [
        rs("Pagina man de which", "https://man7.org/linux/man-pages/man1/which.1.html")
    ],
    "faq": [
        fq(
            "which vs whereis?",
            "Which solo encuentra ejecutables. Whereis tambien fuentes y man pages.",
        ),
        fq(
            "Por que no encuentra comandos internos?",
            "which solo busca en PATH. Usa type para builtins del shell.",
        ),
    ],
}

# 24
entries["linux-whereis"] = {
    "id": "linux-whereis",
    "title": "whereis",
    "description": "Localiza binario, fuente y paginas man",
    "category": "Linux",
    "icon": sv(
        '<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>'
    ),
    "introduction": "El comando whereis localiza el binario, archivos fuente y paginas de manual de un comando. Mas completo que which.",
    "syntax": "whereis [opciones] comando",
    "options": [
        o("-b", "Buscar solo binarios"),
        o("-m", "Buscar solo paginas de manual"),
        o("-s", "Buscar solo archivos fuente"),
        o("-u", "Mostrar entradas inusuales"),
    ],
    "basicExamples": [
        ex("Localizar binario, fuente y man", "whereis ls"),
        ex("Solo el ejecutable", "whereis -b gcc"),
        ex("Solo la pagina man", "whereis -m bash"),
    ],
    "advancedExamples": [
        ex("Buscar fuentes y binarios", "whereis -bs python3"),
        ex("Programas sin fuente", "whereis -u -s /usr/src -b vim"),
    ],
    "commonErrors": [
        er(
            "whereis: no encontro resultado",
            "El comando puede no estar instalado o no tener archivos fuente/man",
        ),
        er(
            "Resultados incompletos",
            "Whereis solo busca en rutas estandar predefinidas",
        ),
    ],
    "bestPractices": [
        "Usa whereis para encontrar todos los archivos de un comando",
        "Combina con -b, -m, -s para filtrar por tipo",
        "Util para encontrar man pages cuando no recuerdas la seccion",
    ],
    "relatedCommands": ["linux-which", "linux-find", "man"],
    "resources": [
        rs(
            "Pagina man de whereis",
            "https://man7.org/linux/man-pages/man1/whereis.1.html",
        )
    ],
    "faq": [
        fq(
            "Cuando usar whereis vs which?",
            "Whenis para encontrar ejecutable, documentacion y fuentes.",
        ),
        fq(
            "Por que no encuentra todos los archivos?",
            "Solo busca en directorios estandar predefinidos.",
        ),
    ],
}

# 25
entries["linux-grep"] = {
    "id": "linux-grep",
    "title": "grep",
    "description": "Busca patrones de texto en archivos",
    "category": "Linux",
    "icon": sv(
        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/>'
    ),
    "introduction": "El comando grep (global regular expression print) busca texto que coincida con un patron dentro de archivos. Fundamental en scripts, pipes y analisis de datos.",
    "syntax": "grep [opciones] patron [archivo...]",
    "options": [
        o("-i", "Ignorar mayusculas/minusculas"),
        o("-r", "Buscar recursivamente"),
        o("-n", "Mostrar numeros de linea"),
        o("-v", "Invertir: mostrar lineas que NO coinciden"),
        o("-c", "Contar lineas que coinciden"),
        o("-l", "Mostrar solo nombres de archivos"),
        o("-w", "Buscar palabras completas"),
        o("-E", "Expresiones regulares extendidas"),
        o("-o", "Mostrar solo la parte coincidente"),
        o("--color", "Resaltar coincidencias en color"),
    ],
    "basicExamples": [
        ex("Buscar patron en archivo", "grep 'error' archivo.log"),
        ex("Ignorar mayusculas", "grep -i 'error' archivo.log"),
        ex("Buscar recursivamente", "grep -r 'TODO' ./src/"),
    ],
    "advancedExamples": [
        ex(
            "Lineas que NO contienen patron", "grep -v '^#' archivo.conf | grep -v '^$'"
        ),
        ex(
            "Extraer IPs de un log",
            "grep -oE '[0-9]+\\\\.[0-9]+\\\\.[0-9]+\\\\.[0-9]+' access.log",
        ),
    ],
    "commonErrors": [
        er(
            "grep: No se encontraron coincidencias",
            "Verifica ortografia. Usa -i para ignorar mayusculas.",
        ),
        er(
            "Demasiadas coincidencias en binarios",
            "Agrega -I para ignorar binarios o --include='*.txt'",
        ),
    ],
    "bestPractices": [
        "Usa grep -r para busqueda recursiva",
        "Combina grep con pipes para filtrar resultados",
        "Usa grep -E para regex extendidas",
    ],
    "relatedCommands": ["linux-egrep", "linux-fgrep", "linux-awk"],
    "resources": [
        rs("Pagina man de grep", "https://man7.org/linux/man-pages/man1/grep.1.html")
    ],
    "faq": [
        fq(
            "grep vs egrep vs fgrep?",
            "grep: regex basicas. egrep (grep -E): regex extendidas. fgrep (grep -F): texto literal.",
        ),
        fq(
            "Como cuento coincidencias?",
            "grep -c patron para lineas, grep -o patron | wc -l para ocurrencias.",
        ),
    ],
}

# 26
entries["linux-egrep"] = {
    "id": "linux-egrep",
    "title": "egrep",
    "description": "Grep con expresiones regulares extendidas",
    "category": "Linux",
    "icon": sv(
        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M8 8l6 6"/><path d="M14 8l-6 6"/>'
    ),
    "introduction": "egrep es equivalente a grep -E y permite usar expresiones regulares extendidas (ERE). Permite usar +, ?, {} y () sin escapar.",
    "syntax": "egrep [opciones] patron [archivo...]",
    "options": [
        o("-i", "Ignorar mayusculas/minusculas"),
        o("-r", "Buscar recursivamente"),
        o("-n", "Numeros de linea"),
        o("-v", "Invertir coincidencias"),
        o("-c", "Contar lineas"),
        o("-o", "Mostrar solo parte coincidente"),
    ],
    "basicExamples": [
        ex("Buscar uno o mas digitos", "egrep '[0-9]+' archivo.txt"),
        ex("Alternacion (o)", "egrep 'error|warning|fatal' archivo.log"),
        ex(
            "Buscar emails",
            "egrep '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,}' archivo.txt",
        ),
    ],
    "advancedExamples": [
        ex("Lineas con exactamente 3 digitos", "egrep '^[0-9]{3}$' datos.txt"),
        ex(
            "Extraer fechas DD/MM/YYYY",
            "egrep -o '[0-9]{2}/[0-9]{2}/[0-9]{4}' archivo.txt",
        ),
    ],
    "commonErrors": [
        er(
            "Sintaxis de regex invalida",
            "Verifica la sintaxis. ERE no requiere escapar +, ?, {}, (), |",
        ),
        er("No coincidencias con regex complejas", "Prueba el patron con regex101.com"),
    ],
    "bestPractices": [
        "Usa egrep para regex extendidas sin escapar caracteres",
        "Combina con -o para extraer partes coincidentes",
        "Para patrones simples, grep estandar es suficiente",
    ],
    "relatedCommands": ["linux-grep", "linux-fgrep", "linux-sed"],
    "resources": [
        rs(
            "Pagina man de grep (ERE)",
            "https://man7.org/linux/man-pages/man1/grep.1.html",
        )
    ],
    "faq": [
        fq(
            "egrep sigue siendo valido?",
            "Sí. La forma recomendada es grep -E, pero egrep funciona.",
        ),
        fq(
            "Cuando usar egrep?", "Cuando necesites regex con +, ?, () o | sin escapar."
        ),
    ],
}

# 27
entries["linux-fgrep"] = {
    "id": "linux-fgrep",
    "title": "fgrep",
    "description": "Grep que busca cadenas de texto fijas",
    "category": "Linux",
    "icon": sv(
        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><rect x="8" y="8" width="6" height="6" rx="1"/>'
    ),
    "introduction": "fgrep es equivalente a grep -F y busca cadenas de texto fijas sin interpretar regex. Mas rapido para busquedas de texto literal.",
    "syntax": "fgrep [opciones] patron [archivo...]",
    "options": [
        o("-i", "Ignorar mayusculas/minusculas"),
        o("-r", "Buscar recursivamente"),
        o("-n", "Numeros de linea"),
        o("-v", "Invertir"),
        o("-c", "Contar"),
        o("-f", "Leer patrones desde archivo"),
    ],
    "basicExamples": [
        ex("Texto literal con caracteres especiales", "fgrep 'file.txt' archivo.log"),
        ex("Multiples cadenas literales", "fgrep -e 'error' -e 'warning' archivo.log"),
        ex("Desde archivo de patrones", "fgrep -f patrones.txt archivo.log"),
    ],
    "advancedExamples": [
        ex("Patrón complejo sin regex", "fgrep 'function(x) { return y; }' *.js"),
        ex("Excluir archivos", "fgrep -r --exclude='*.log' 'patron' /var/"),
    ],
    "commonErrors": [
        er(
            "No encuentra lo que grep si",
            "fgrep no interpreta regex. Caracteres especiales se buscan literalmente.",
        ),
        er(
            "Demasiado lento",
            "fgrep es mas rapido para texto literal. Verifica tamano del archivo.",
        ),
    ],
    "bestPractices": [
        "Usa fgrep para texto literal sin regex",
        "fgrep es mas rapido que grep para texto exacto",
        "Usa fgrep -f para buscar multiples terminos",
    ],
    "relatedCommands": ["linux-grep", "linux-egrep", "linux-awk"],
    "resources": [
        rs(
            "Pagina man de grep (fgrep)",
            "https://man7.org/linux/man-pages/man1/grep.1.html",
        )
    ],
    "faq": [
        fq(
            "fgrep esta deprecado?",
            "Marcado como obsoleto en algunos sistemas. Usa grep -F.",
        ),
        fq(
            "Cuando usar fgrep?",
            "Para texto literal con caracteres especiales. Mas rapido que grep.",
        ),
    ],
}

# 28
entries["linux-awk"] = {
    "id": "linux-awk",
    "title": "awk",
    "description": "Lenguaje de escaneo y procesamiento de patrones",
    "category": "Linux",
    "icon": sv(
        '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>'
    ),
    "introduction": "awk es un lenguaje de programacion completo para procesamiento de texto y datos estructurados. Poderoso para manipular columnas, generar reportes y transformar archivos.",
    "syntax": "awk 'patron {accion}' archivo",
    "options": [
        o("-F", "Delimitador de campo (por defecto espacio/tab)"),
        o("-v", "Asignar valores a variables"),
        o("-f", "Leer programa desde archivo"),
        o("BEGIN", "Ejecutar al inicio del procesamiento"),
        o("END", "Ejecutar al final del procesamiento"),
        o("$0", "Toda la linea"),
        o("$N", "Campo N de la linea"),
    ],
    "basicExamples": [
        ex("Primera columna de un archivo", "awk '{print $1}' archivo.txt"),
        ex("Primera y tercera columna con :", "awk -F: '{print $1, $3}' /etc/passwd"),
        ex("Contar lineas", "awk 'END {print NR}' archivo.txt"),
    ],
    "advancedExamples": [
        ex(
            "Sumar valores de la segunda columna",
            "awk '{sum += $2} END {print sum}' datos.txt",
        ),
        ex("Lineas con mas de 80 caracteres", "awk 'length > 80' archivo.txt"),
    ],
    "commonErrors": [
        er(
            "awk: syntax error",
            "Verifica sintaxis. Corchetes y llaves correctamente escritos.",
        ),
        er(
            "Campos no se separan correctamente",
            "Verifica -F. Por defecto awk usa espacios/tabs.",
        ),
    ],
    "bestPractices": [
        "Usa awk para procesamiento de columnas",
        "Combina con grep y sort para pipelines",
        "Usa BEGIN y END para codigo al inicio y fin",
    ],
    "relatedCommands": ["linux-sed", "linux-grep", "cut"],
    "resources": [
        rs("Pagina man de awk", "https://man7.org/linux/man-pages/man1/awk.1.html"),
        rs("GNU awk manual", "https://www.gnu.org/software/gawk/manual/gawk.html"),
    ],
    "faq": [
        fq(
            "awk vs grep vs sed?",
            "awk: columnas, calculos, reportes. grep: buscar patrones. sed: transformar texto.",
        ),
        fq(
            "Ultima columna de cada linea?",
            "awk '{print $NF}' - NF es numero de campos.",
        ),
    ],
}

# 29
entries["linux-sed"] = {
    "id": "linux-sed",
    "title": "sed",
    "description": "Editor de flujo para filtrar y transformar texto",
    "category": "Linux",
    "icon": sv(
        '<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>'
    ),
    "introduction": "sed (stream editor) realiza transformaciones sobre texto linea por linea. Ideal para sustituciones, eliminacion e insercion de texto en archivos y pipes.",
    "syntax": "sed [opciones] 'comando' archivo",
    "options": [
        o("s/old/new/g", "Sustituir old por new (g=todas)"),
        o("d", "Eliminar la linea"),
        o("i\\\\", "Insertar antes de la linea"),
        o("a\\\\", "Agregar despues de la linea"),
        o("-n", "Modo silencioso (solo con p)"),
        o("-i", "Editar archivo in-place"),
        o("p", "Imprimir la linea"),
    ],
    "basicExamples": [
        ex(
            "Reemplazar texto (sin modificar archivo)",
            "sed 's/antiguo/nuevo/g' archivo.txt",
        ),
        ex("Eliminar lineas vacias", "sed '/^$/d' archivo.txt"),
        ex("Mostrar lineas con patron", "sed -n '/error/p' archivo.log"),
    ],
    "advancedExamples": [
        ex("Reemplazar in-place", "sed -i 's/antiguo/nuevo/g' archivo.txt"),
        ex("Insertar linea despues de la 3ra", "sed '3i\\\\Nueva linea' archivo.txt"),
    ],
    "commonErrors": [
        er(
            "sed: sintaxis invalida",
            "Verifica delimitador consistente y caracteres escapados",
        ),
        er(
            "Archivo no se modifica con -i",
            "En macOS/BSD sed: sed -i '' 's/old/new/g' archivo",
        ),
    ],
    "bestPractices": [
        "Prueba sin -i primero para ver cambios",
        "Combina con grep y awk para pipelines complejos",
        "Usa sed para transformaciones simples de texto",
    ],
    "relatedCommands": ["linux-awk", "linux-grep", "cut"],
    "resources": [
        rs("Pagina man de sed", "https://man7.org/linux/man-pages/man1/sed.1.html")
    ],
    "faq": [
        fq(
            "Como edito in-place?",
            "sed -i 's/viejo/nuevo/g' archivo.txt. Respaldo con sed -i.bak",
        ),
        fq(
            "Reemplazar espacios por tabs?",
            "sed 's/ /\\\\t/g' archivo.txt. Usa comillas simples.",
        ),
    ],
}

# 30
entries["linux-xargs"] = {
    "id": "linux-xargs",
    "title": "xargs",
    "description": "Construye y ejecuta comandos desde stdin",
    "category": "Linux",
    "icon": sv(
        '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/>'
    ),
    "introduction": "xargs construye comandos desde la entrada estandar y los ejecuta. Herramienta clave para conectar comandos que no aceptan stdin directamente.",
    "syntax": "xargs [opciones] [comando]",
    "options": [
        o("-n", "Numero de argumentos por comando"),
        o("-P", "Maximo de procesos simultaneos"),
        o("-I", "Reemplazo de cadena"),
        o("-0", "Separar por bytes nulos"),
        o("-p", "Pedir confirmacion antes de ejecutar"),
        o("-t", "Mostrar comando antes de ejecutar"),
    ],
    "basicExamples": [
        ex("Eliminar archivos encontrados", "find . -name '*.tmp' | xargs rm"),
        ex("Buscar patron en multiples archivos", "ls *.txt | xargs grep 'patron'"),
        ex("Contar lineas de logs", "find . -name '*.log' | xargs wc -l"),
    ],
    "advancedExamples": [
        ex(
            "Archivos con espacios en el nombre",
            "find . -name '*.txt' -print0 | xargs -0 rm",
        ),
        ex(
            "Ejecutar en paralelo con 4 procesos",
            "find . -name '*.jpg' | xargs -P 4 -I {} convert {} resized_{}",
        ),
    ],
    "commonErrors": [
        er(
            "xargs: argumentos demasiado largos", "Usa xargs -n para lotes mas pequenos"
        ),
        er(
            "Archivos con espacios fallan",
            "Usa find -print0 | xargs -0 para nombres con espacios",
        ),
    ],
    "bestPractices": [
        "Siempre usa find -print0 | xargs -0 para nombres con espacios",
        "Usa -P para ejecutar en paralelo",
        "Usa -t para verificar comandos antes de ejecutar",
    ],
    "relatedCommands": ["linux-find", "linux-grep", "parallel"],
    "resources": [
        rs("Pagina man de xargs", "https://man7.org/linux/man-pages/man1/xargs.1.html")
    ],
    "faq": [
        fq(
            "xargs vs find -exec?",
            "xargs mas eficiente. find -exec mas seguro para nombres con espacios.",
        ),
        fq(
            "Nombres con espacios?",
            "find -print0 | xargs -0. El byte nulo separa correctamente.",
        ),
    ],
}

# 31
entries["linux-chmod"] = {
    "id": "linux-chmod",
    "title": "chmod",
    "description": "Cambia permisos de archivos y directorios",
    "category": "Linux",
    "icon": sv(
        '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/><circle cx="12" cy="16" r="1"/>'
    ),
    "introduction": "El comando chmod (change mode) modifica permisos de archivos y directorios. Usa permisos de propietario (u), grupo (g) y otros (o) con lectura (r), escritura (w) y ejecucion (x).",
    "syntax": "chmod [opciones] modo archivo...",
    "options": [
        o("u+g-o", "Notacion simbolica de permisos"),
        o("755", "rwxr-xr-x"),
        o("644", "rw-r--r--"),
        o("+x", "Agregar ejecucion a todos"),
        o("-R", "Aplicar recursivamente"),
    ],
    "basicExamples": [
        ex("Hacer script ejecutable", "chmod +x script.sh"),
        ex("Permisos con notacion numerica", "chmod 755 directorio"),
        ex("Quitar ejecucion a otros", "chmod o-x archivo.txt"),
    ],
    "advancedExamples": [
        ex("Solo lectura para todos", "chmod 444 archivo.txt"),
        ex("Permisos recursivos", "chmod -R 755 /var/www/html"),
    ],
    "commonErrors": [
        er("chmod: No existe el archivo", "Verifica que el archivo exista"),
        er(
            "chmod: operacion no permitida",
            "Necesitas ser propietario o tener permisos de root",
        ),
    ],
    "bestPractices": [
        "Usa notacion simbolica para cambios especificos, numerica para completos",
        "Evita 777 que da permisos totales",
        "Usa 644 para archivos y 755 para directorios/scripts",
    ],
    "relatedCommands": ["linux-chown", "linux-chgrp", "linux-umask"],
    "resources": [
        rs("Pagina man de chmod", "https://man7.org/linux/man-pages/man1/chmod.1.html")
    ],
    "faq": [
        fq(
            "Que significan los numeros?",
            "4=lectura, 2=escritura, 1=ejecucion. 7=4+2+1(todo), 5=lectura+ejecucion.",
        ),
        fq(
            "Como doy ejecucion a un script?",
            "chmod +x script.sh o chmod 755 script.sh",
        ),
    ],
}

# 32
entries["linux-chown"] = {
    "id": "linux-chown",
    "title": "chown",
    "description": "Cambia el propietario y grupo de archivos",
    "category": "Linux",
    "icon": sv(
        '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M16 3l4 4"/><path d="M16 7h4"/>'
    ),
    "introduction": "El comando chown (change owner) cambia propietario y/o grupo de archivos. Solo root puede cambiar el propietario de un archivo.",
    "syntax": "chown [opciones] propietario[:grupo] archivo...",
    "options": [
        o("-R", "Aplicar recursivamente"),
        o("-c", "Reportar cambios realizados"),
        o("-h", "No seguir enlaces simbolicos"),
        o("-v", "Mostrar cada archivo procesado"),
    ],
    "basicExamples": [
        ex("Cambiar propietario", "sudo chown usuario archivo.txt"),
        ex("Cambiar propietario y grupo", "sudo chown usuario:grupo archivo.txt"),
        ex("Cambiar recursivamente", "sudo chown -R usuario:grupo /directorio"),
    ],
    "advancedExamples": [
        ex("Cambiar solo el grupo", "sudo chown :nuevogrupo archivo.txt"),
        ex("Propietario de archivos .html", "sudo chown -R www-data:www-data /var/www"),
    ],
    "commonErrors": [
        er(
            "chown: operacion no permitida",
            "Solo root puede cambiar propietario. Usa sudo.",
        ),
        er(
            "chown: usuario no valido",
            "Verifica que el usuario/grupo exista con id o getent",
        ),
    ],
    "bestPractices": [
        "Usa sudo con chown",
        "Cambia propietario despues de copiar archivos de otros usuarios",
        "Combina chown con chmod para configurar ambos",
    ],
    "relatedCommands": ["linux-chmod", "linux-chgrp", "linux-id"],
    "resources": [
        rs("Pagina man de chown", "https://man7.org/linux/man-pages/man1/chown.1.html")
    ],
    "faq": [
        fq(
            "Cambiar propietario sin root?",
            "No. Solo root puede cambiar el propietario.",
        ),
        fq(
            "Cambiar solo el grupo?",
            "chown :nuevogrupo archivo.txt o chgrp nuevogrupo archivo.txt",
        ),
    ],
}

# 33
entries["linux-chgrp"] = {
    "id": "linux-chgrp",
    "title": "chgrp",
    "description": "Cambia la pertenencia de grupo",
    "category": "Linux",
    "icon": sv(
        '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>'
    ),
    "introduction": "El comando chgrp (change group) cambia el grupo propietario. El propietario del archivo puede cambiar su grupo sin root si pertenece al grupo destino.",
    "syntax": "chgrp [opciones] grupo archivo...",
    "options": [
        o("-R", "Aplicar recursivamente"),
        o("-c", "Verbose solo con cambios"),
        o("-h", "No seguir enlaces simbolicos"),
        o("-v", "Mostrar cada archivo procesado"),
    ],
    "basicExamples": [
        ex("Cambiar grupo", "chgrp desarrolladores archivo.txt"),
        ex("Cambiar grupo recursivamente", "sudo chgrp -R www-data /var/www"),
        ex("Verificar grupo actual", "ls -l archivo.txt"),
    ],
    "advancedExamples": [
        ex(
            "Cambiar grupo de archivos de un usuario",
            "find /home/user -user user -exec chgrp nuevo {} \\\\;",
        ),
        ex("Cambiar grupo solo si es staff", "chgrp --from=staff nuevos archivo.txt"),
    ],
    "commonErrors": [
        er("chgrp: grupo no valido", "Verifica con getent group gruponuevo"),
        er(
            "chgrp: operacion no permitida",
            "El propietario puede cambiar a un grupo al que pertenece. Usa sudo para otros.",
        ),
    ],
    "bestPractices": [
        "Usa chgrp cuando solo necesites cambiar el grupo",
        "Verifica pertenencia al grupo destino",
        "Combina con ls -l para verificar cambios",
    ],
    "relatedCommands": ["linux-chown", "linux-chmod", "linux-groups"],
    "resources": [
        rs("Pagina man de chgrp", "https://man7.org/linux/man-pages/man1/chgrp.1.html")
    ],
    "faq": [
        fq(
            "Cambiar grupo sin root?",
            "Si, si eres propietario y perteneces al grupo destino.",
        ),
        fq(
            "chgrp vs chown?",
            "chgrp solo grupo. chown puede cambiar ambos. chgrp es mas conveniente para solo grupo.",
        ),
    ],
}

# 34
entries["linux-umask"] = {
    "id": "linux-umask",
    "title": "umask",
    "description": "Establece la mascara de creacion de archivos",
    "category": "Linux",
    "icon": sv(
        '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="3" x2="21" y2="21"/>'
    ),
    "introduction": "El comando umask define los permisos que se sustraen al crear archivos nuevos. Controla los permisos predeterminados de los nuevos archivos del sistema.",
    "syntax": "umask [mascara]",
    "options": [
        o("022", "Predeterminada: archivos 644, dirs 755"),
        o("027", "Mas restrictiva: archivos 640, dirs 750"),
        o("077", "Muy restrictiva: archivos 600, dirs 700"),
        o("-S", "Mostrar en formato simbolico"),
        o("-p", "Imprimir en formato reutilizable"),
    ],
    "basicExamples": [
        ex("Mostrar mascara actual", "umask"),
        ex("Establecer mascara restrictiva", "umask 077"),
        ex("Mostrar en formato simbolico", "umask -S"),
    ],
    "advancedExamples": [
        ex("Umask temporal para sesion", "umask 027 && mkdir proyecto"),
        ex(
            "Ver permisos de archivos nuevos",
            "umask -S && touch test.txt && ls -l test.txt",
        ),
    ],
    "commonErrors": [
        er(
            "Archivos no tienen permisos esperados",
            "umask SUSTRAE permisos. 666-022=644 para archivos.",
        ),
        er(
            "umask 077 es demasiado restrictivo",
            "Considera si lo necesitas. Para uso compartido 022 o 027 es mejor.",
        ),
    ],
    "bestPractices": [
        "Configura en ~/.bashrc o ~/.profile",
        "Usa 022 para servidores compartidos, 077 para alta seguridad",
        "Verifica permisos despues de cambiar umask",
    ],
    "relatedCommands": ["linux-chmod", "linux-chown", "linux-chgrp"],
    "resources": [
        rs("Pagina man de umask", "https://man7.org/linux/man-pages/man1/umask.1.html")
    ],
    "faq": [
        fq(
            "Como calculo permisos?",
            "Archivo=666-umask. Directorio=777-umask. Ej: umask 022 -> 644/755.",
        ),
        fq("Donde configuro permanentemente?", "En ~/.bashrc: umask 022"),
    ],
}

# 35
entries["linux-stat"] = {
    "id": "linux-stat",
    "title": "stat",
    "description": "Muestra el estado de archivos o filesystems",
    "category": "Linux",
    "icon": sv(
        '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'
    ),
    "introduction": "El comando stat muestra informacion detallada sobre archivos: tamano, permisos, propietario, fechas de acceso/modificacion/cambio, y tipo. Mas detallado que ls -l.",
    "syntax": "stat [opciones] archivo...",
    "options": [
        o("-c", "Formato de salida personalizado"),
        o("-f", "Mostrar info del filesystem"),
        o("-L", "Seguir enlaces simbolicos"),
        o("-t", "Salida en una linea"),
    ],
    "basicExamples": [
        ex("Info detallada de archivo", "stat archivo.txt"),
        ex("Info del filesystem", "stat -f /"),
        ex("Formato personalizado", "stat -c '%a %U %n' archivo.txt"),
    ],
    "advancedExamples": [
        ex("Solo fecha de modificacion", "stat -c '%y' archivo.txt"),
        ex("Comparar fechas de dos archivos", "stat -c '%y' archivo1.txt archivo2.txt"),
    ],
    "commonErrors": [
        er("stat: No existe el archivo", "Verifica que el archivo exista"),
        er(
            "Formato de salida confuso",
            "Usa -c para personalizar y mostrar solo lo necesario",
        ),
    ],
    "bestPractices": [
        "Usa stat para info mas detallada que ls -l",
        "Combina con -c para extraer campos especificos",
        "Usa stat -f para verificar espacio en disco",
    ],
    "relatedCommands": ["linux-ls", "linux-file", "df"],
    "resources": [
        rs("Pagina man de stat", "https://man7.org/linux/man-pages/man1/stat.1.html")
    ],
    "faq": [
        fq(
            "stat vs ls -l?",
            "stat es mas detallado: 3 tiempos (acceso, modificacion, cambio) e inode.",
        ),
        fq(
            "Que significan las 3 fechas?",
            "Access: ultimo acceso. Modify: ultimo cambio de contenido. Change: cambio de metadatos.",
        ),
    ],
}

# 36
entries["linux-getfacl"] = {
    "id": "linux-getfacl",
    "title": "getfacl",
    "description": "Obtiene las listas de control de acceso",
    "category": "Linux",
    "icon": sv(
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>'
    ),
    "introduction": "El comando getfacl muestra las listas de control de acceso (ACL) de archivos. ACLs permiten permisos mas granulares que el sistema tradicional propietario/grupo/otros.",
    "syntax": "getfacl [opciones] archivo...",
    "options": [
        o("-a", "Mostrar ACL basica"),
        o("-d", "Mostrar ACL predeterminada de directorios"),
        o("-R", "Listar recursivamente"),
        o("-c", "No mostrar cabecera de comentarios"),
    ],
    "basicExamples": [
        ex("Mostrar ACL de archivo", "getfacl archivo.txt"),
        ex("ACL predeterminada de directorio", "getfacl -d directorio/"),
        ex("ACL recursivamente", "getfacl -R directorio/"),
    ],
    "advancedExamples": [
        ex("Guardar ACL para restaurar", "getfacl archivo.txt > permisos.acl"),
        ex("Sin cabecera de comentarios", "getfacl -c archivo.txt"),
    ],
    "commonErrors": [
        er("getfacl: No existe el archivo", "Verifica que exista"),
        er(
            "No hay ACLs configuradas",
            "Si solo aparecen permisos basicos, no hay ACLs extendidas",
        ),
    ],
    "bestPractices": [
        "Usa getfacl antes de setfacl para ver actuales",
        "Guarda ACLs antes de cambios importantes",
        "Combina con setfacl para restaurar desde archivo",
    ],
    "relatedCommands": ["linux-setfacl", "linux-chmod", "linux-stat"],
    "resources": [
        rs(
            "Pagina man de getfacl",
            "https://man7.org/linux/man-pages/man1/getfacl.1.html",
        )
    ],
    "faq": [
        fq(
            "Que son las ACLs?",
            "Listas de control de acceso que extienden permisos tradicionales para usuarios/grupos especificos.",
        ),
        fq(
            "Cuando usar ACLs vs chmod?",
            "Cuando mas de un usuario/grupo necesite permisos diferentes sobre el mismo archivo.",
        ),
    ],
}

# 37
entries["linux-setfacl"] = {
    "id": "linux-setfacl",
    "title": "setfacl",
    "description": "Establece las listas de control de acceso",
    "category": "Linux",
    "icon": sv(
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="12" y1="9" x2="12" y2="15"/>'
    ),
    "introduction": "El comando setfacl modifica las listas de control de acceso de archivos. Permite definir permisos granulares para usuarios y grupos especificos.",
    "syntax": "setfacl [opciones] reglas archivo...",
    "options": [
        o("-m", "Modificar la ACL"),
        o("-x", "Eliminar una entrada"),
        o("-b", "Eliminar todas las ACLs extendidas"),
        o("-R", "Aplicar recursivamente"),
        o("-d", "Establecer ACL predeterminada"),
    ],
    "basicExamples": [
        ex("Dar lectura a usuario especifico", "setfacl -m u:juan:r archivo.txt"),
        ex("Escritura a un grupo", "setfacl -m g:equipo:rw directorio/"),
        ex("Eliminar todas las ACLs", "setfacl -b archivo.txt"),
    ],
    "advancedExamples": [
        ex(
            "ACL predeterminada para nuevos archivos",
            "setfacl -d -m g:equipo:rw directorio/",
        ),
        ex(
            "Copiar ACLs entre archivos",
            "getfacl origen | setfacl --set-file=- destino",
        ),
    ],
    "commonErrors": [
        er(
            "setfacl: Mascara no puede ser menor",
            "setfacl ajusta automaticamente la mascara",
        ),
        er(
            "Filesystem no soporta ACLs",
            "Verifica soporte ACL. Monta con opcion acl si es necesario",
        ),
    ],
    "bestPractices": [
        "Verifica con getfacl antes de modificar con setfacl",
        "Usa -R cuidadosamente",
        "Guarda copia de ACLs antes de cambios masivos",
    ],
    "relatedCommands": ["linux-getfacl", "linux-chmod", "linux-chown"],
    "resources": [
        rs(
            "Pagina man de setfacl",
            "https://man7.org/linux/man-pages/man1/setfacl.1.html",
        )
    ],
    "faq": [
        fq(
            "Permisos a usuario sin cambiar grupo?",
            "setfacl -m u:nombre:rw archivo.txt",
        ),
        fq(
            "Eliminar todas las ACLs?",
            "setfacl -b archivo.txt vuelve al sistema tradicional.",
        ),
    ],
}

# 38
entries["linux-id"] = {
    "id": "linux-id",
    "title": "id",
    "description": "Imprime IDs de usuario y grupo",
    "category": "Linux",
    "icon": sv(
        '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>'
    ),
    "introduction": "El comando id muestra el ID de usuario real y efectivo, el ID de grupo real y efectivo, y los grupos secundarios del usuario actual o de un usuario especificado.",
    "syntax": "id [opciones] [usuario]",
    "options": [
        o("-u", "Mostrar solo ID de usuario efectivo"),
        o("-g", "Mostrar solo ID de grupo efectivo"),
        o("-G", "Mostrar todos los IDs de grupo"),
        o("-n", "Mostrar nombres en lugar de numeros"),
        o("-r", "Mostrar IDs reales en lugar de efectivos"),
    ],
    "basicExamples": [
        ex("Mostrar IDs del usuario actual", "id"),
        ex("Mostrar solo el UID", "id -u"),
        ex("Mostrar IDs de otro usuario", "id usuario2"),
    ],
    "advancedExamples": [
        ex("Mostrar nombre del usuario actual", "id -un"),
        ex("Mostrar grupos del usuario actual", "id -Gn"),
    ],
    "commonErrors": [
        er(
            "id: usuario2: no such user",
            "El usuario especificado no existe en el sistema",
        ),
        er(
            "Salida en formato no deseado",
            "Combina -n con -u, -g o -G para obtener solo nombres",
        ),
    ],
    "bestPractices": [
        "Usa id para verificar tu identidad en scripts",
        "Combina -n con -u para obtener solo el nombre de usuario",
        "Usa id -G para ver a que grupos perteneces",
    ],
    "relatedCommands": ["linux-whoami", "linux-groups", "linux-who"],
    "resources": [
        rs("Pagina man de id", "https://man7.org/linux/man-pages/man1/id.1.html")
    ],
    "faq": [
        fq(
            "Diferencia entre id y whoami?",
            "id muestra UID, GID y grupos. whoami muestra solo el nombre de usuario.",
        ),
        fq(
            "Como ver todos los grupos?",
            "id -Gn muestra todos los grupos a los que perteneces.",
        ),
    ],
}

# 39
entries["linux-whoami"] = {
    "id": "linux-whoami",
    "title": "whoami",
    "description": "Imprime el nombre del usuario efectivo",
    "category": "Linux",
    "icon": sv(
        '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>'
    ),
    "introduction": "El comando whoami muestra el nombre del usuario efectivo actual. Es el equivalente a ejecutar id -un.",
    "syntax": "whoami",
    "options": [o("--help", "Mostrar ayuda"), o("--version", "Mostrar version")],
    "basicExamples": [
        ex("Mostrar el usuario actual", "whoami"),
        ex("Verificar usuario en un script", "whoami"),
        ex("Comparar con otros usuarios", "su - otro_usuario -c whoami"),
    ],
    "advancedExamples": [
        ex(
            "En un script con condicionales",
            "if [ $(whoami) != 'root' ]; then echo 'Necesitas root'; fi",
        ),
        ex("Guardar usuario en variable", "USR=$(whoami) && echo $USR"),
    ],
    "commonErrors": [
        er(
            "Salida inesperada despues de su",
            "whoami muestra el usuario efectivo, no el real. Usa id -un para el real.",
        )
    ],
    "bestPractices": [
        "Usa whoami para verificar con que usuario estas ejecutando",
        "Combina con sudo para comparar usuario actual vs root",
        "En scripts, usa id -un para mayor portabilidad",
    ],
    "relatedCommands": ["linux-id", "linux-groups", "linux-who"],
    "resources": [
        rs(
            "Pagina man de whoami",
            "https://man7.org/linux/man-pages/man1/whoami.1.html",
        )
    ],
    "faq": [
        fq(
            "whoami vs id -un?",
            "Ambos muestran el nombre de usuario. id -un es mas portable entre sistemas.",
        ),
        fq(
            "Por que cambia despues de su?",
            "su cambia el usuario efectivo. whoami refleja el usuario actual.",
        ),
    ],
}

# 40
entries["linux-groups"] = {
    "id": "linux-groups",
    "title": "groups",
    "description": "Imprime las membresias de grupo",
    "category": "Linux",
    "icon": sv(
        '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>'
    ),
    "introduction": "El comando groups muestra los grupos a los que pertenece un usuario. Es util para verificar membresias antes de cambiar permisos o pertenencia a grupos.",
    "syntax": "groups [usuario...]",
    "options": [],
    "basicExamples": [
        ex("Grupos del usuario actual", "groups"),
        ex("Grupos de otro usuario", "groups usuario2"),
        ex("Grupos de multiples usuarios", "groups user1 user2 user3"),
    ],
    "advancedExamples": [
        ex(
            "Verificar si perteneco a un grupo",
            "groups | grep -q 'docker' && echo 'Pertenece a docker'",
        ),
        ex(
            "Listar usuarios de un grupo",
            "getent group sudo | cut -d: -f4 | tr ',' '\\n'",
        ),
    ],
    "commonErrors": [
        er(
            "groups: usuario2: no such user",
            "El usuario especificado no existe en el sistema",
        )
    ],
    "bestPractices": [
        "Usa groups antes de cambiar permisos para verificar membresia",
        "Combina con id -Gn para ver grupos con nombres",
        "Verifica membresia a grupos de administracion antes de ejecutar comandos privilegiados",
    ],
    "relatedCommands": ["linux-id", "linux-chgrp", "linux-newgrp"],
    "resources": [
        rs(
            "Pagina man de groups",
            "https://man7.org/linux/man-pages/man1/groups.1.html",
        )
    ],
    "faq": [
        fq(
            "groups vs id -Gn?",
            "Ambos muestran los grupos. id -Gn es mas estandar y portable.",
        ),
        fq("Como ver si pertenezco a un grupo?", "groups | grep nombre_grupo"),
    ],
}

# Write to file
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "linux.json")
with open(p, "w", encoding="utf-8") as f:
    json.dump(entries, f, ensure_ascii=False, indent=2)
print(f"Written {len(entries)} entries to {p}")
