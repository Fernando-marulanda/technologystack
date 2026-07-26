const fs = require('fs');
const data = {};

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, iconPaths) {
  data[id] = {
    id, title, description: desc, category: 'Linux',
    icon: svg(iconPaths || '<path d="M4 17l6-6-6-6"/><path d="M12 19h8"/>'),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: [{title:'Man page en línea', href:`https://man7.org/linux/man-pages/man1/${title.replace(/ .*/,'')}.1.html`}],
    faq
  };
}

// ==========================================
// 1. pwd
// ==========================================
add('linux-pwd','pwd','Muestra el directorio de trabajo actual.',
  'El comando <code>pwd</code> (Print Working Directory) imprime la ruta absoluta del directorio donde te encuentras. Es un built-in esencial de bash, fundamental para navegación y scripts.',
  'pwd [-L | -P]',
  [{flag:'-L',description:'Muestra la ruta lógica (sigue enlaces simbólicos)'},{flag:'-P',description:'Muestra la ruta física (resuelve enlaces)'}],
  [{desc:'Mostrar directorio actual',cmd:'pwd'},{desc:'Mostrar ruta física',cmd:'pwd -P'},{desc:'Guardar en variable',cmd:'dir=$(pwd) && echo $dir'}],
  [{desc:'Volver al directorio anterior después de operar',cmd:'cd /tmp && echo "Trabajando" && cd - && pwd'},{desc:'Verificar dónde estás en un script',cmd:'echo "Ejecutando desde: $(pwd)"'}],
  [{error:'pwd muestra enlace simbólico',solution:'Usa pwd -P para resolver enlaces y ver la ruta real.'}],
  ['Siempre usa pwd antes de operaciones con rutas relativas','Combina con cd - para volver rápidamente','Usa pwd -P en scripts para consistencia'],
  ['linux-cd','linux-ls','linux-tree'],
  [{q:'¿pwd -L o -P?',a:'-L muestra ruta lógica (con enlaces), -P muestra ruta física (resolviendo enlaces).'}]);

// ==========================================
// 2. ls
// ==========================================
add('linux-ls','ls','Lista el contenido de directorios.',
  'El comando <code>ls</code> es el más utilizado para listar archivos. Ofrece opciones para mostrar permisos, tamaño, propietario, fechas y más. Esencial para cualquier operación en terminal.',
  'ls [opciones] [archivo...]',
  [{flag:'-l',description:'Formato largo con detalles'},{flag:'-a',description:'Incluye archivos ocultos (. y ..)'},{flag:'-la',description:'Largo + ocultos'},{flag:'-lh',description:'Tamaño legible por humanos (K, M, G)'},{flag:'-R',description:'Listado recursivo'},{flag:'-t',description:'Ordena por fecha de modificación'},{flag:'-S',description:'Ordena por tamaño'},{flag:'-1',description:'Un archivo por línea'},{flag:'--color',description:'Colorea la salida por tipo de archivo'},{flag:'-d',description:'Lista directorios sin su contenido'}],
  [{desc:'Listar archivos',cmd:'ls'},{desc:'Listar con detalles',cmd:'ls -l'},{desc:'Listar todo incluyendo ocultos',cmd:'ls -la'},{desc:'Tamaño legible',cmd:'ls -lh'}],
  [{desc:'Ordenar por tamaño (mayor primero)',cmd:'ls -lhS'},{desc:'Listar archivos modificados hoy',cmd:'ls -lt --time-style=long-iso | head'},{desc:'Listar solo directorios',cmd:'ls -d */'},{desc:'Contar archivos por extensión',cmd:'ls | awk -F. "{print $NF}" | sort | uniq -c | sort -rn'}],
  [{error:'ls: cannot access archivo: No such file',solution:'Verifica la ruta. Usa Tab para autocompletar.'},{error:'Salida demasiado larga',solution:'Pipa a less: ls -la | less'}],
  ['Alias: ll="ls -lah" para uso diario','Combina -lht para ver archivos por fecha','Usa ls -d */ para listar solo directorios'],
  ['linux-tree','linux-find','linux-stat'],
  [{q:'¿Cómo ver solo los directorios?',a:'Usa ls -d */ o ls -F | grep /'},{q:'¿Cómo ordenar por tamaño?',a:'ls -S (mayor a menor) o ls -Sr (menor a mayor).'}]);

// ==========================================
// 3. cd
// ==========================================
add('linux-cd','cd','Cambia el directorio de trabajo actual.',
  'El comando <code>cd</code> (Change Directory) permite navegar entre directorios. Sin argumentos lleva al home. Es un built-in de bash imprescindible.',
  'cd [directorio]',
  [{flag:'cd',description:'Va al directorio home (~)'},{flag:'cd -',description:'Va al directorio anterior'},{flag:'cd ~',description:'Va al home'},{flag:'cd ..',description:'Sube un nivel'},{flag:'cd /',description:'Va a la raíz'}],
  [{desc:'Ir al home',cmd:'cd'},{desc:'Ir a un directorio',cmd:'cd /var/log'},{desc:'Volver al anterior',cmd:'cd -'},{desc:'Subir un nivel',cmd:'cd ..'}],
  [{desc:'Crear y entrar en directorio',cmd:'mkdir -p proyecto/src && cd $_'},{desc:'Ir al home de otro usuario',cmd:'cd ~otro_usuario'}],
  [{error:'cd: no such file or directory',solution:'Verifica que el directorio existe con ls.'},{error:'cd: permission denied',solution:'No tienes permisos. Usa sudo o navega a otro directorio.'}],
  ['Usa cd - para alternar entre dos directorios','Crea alias: alias proj="cd ~/proyectos"','cd sin argumentos = cd ~'],
  ['linux-pwd','linux-mkdir','linux-pushd'],
  [{q:'¿Qué hace cd - ?',a:'Alterna entre los dos últimos directorios visitados.'},{q:'¿Cómo crear y entrar a la vez?',a:'mkdir -p dir && cd $_ usa la última línea de mkdir como argumento.'}]);

// ==========================================
// 4. tree
// ==========================================
add('linux-tree','tree','Muestra la estructura de directorios como un árbol.',
  'El comando <code>tree</code> visualiza la jerarquía de directorios y archivos como un árbol gráfico. Es ideal para ver la estructura de proyectos.',
  'tree [opciones] [directorio]',
  [{flag:'-L N',description:'Limita la profundidad a N niveles'},{flag:'-a',description:'Incluye archivos ocultos'},{flag:'-d',description:'Solo muestra directorios'},{flag:'-f',description:'Muestra las rutas completas'},{flag:'--dirsfirst',description:'Directorios primero'},{flag:'-I PATRÓN',description:'Excluye archivos que coincidan con el patrón'}],
  [{desc:'Mostrar árbol del directorio actual',cmd:'tree'},{desc:'Limitar a 2 niveles',cmd:'tree -L 2'},{desc:'Solo directorios',cmd:'tree -d'},{desc:'Excluir node_modules',cmd:'tree -I "node_modules"'}],
  [{desc:'Árbol con archivos ocultos y directorios primero',cmd:'tree -a --dirsfirst'},{desc:'Guardar árbol en archivo',cmd:'tree -I "node_modules" > estructura.txt'}],
  [{error:'tree: command not found',solution:'Instala con: sudo apt install tree (Debian/Ubuntu) o brew install tree (macOS)'},{error:'Salida demasiado grande',solution:'Usa -L para limitar la profundidad.'}],
  ['Combina -d y -L para ver solo estructura de directorios','Usa -I para excluir directorios molestos','Guarda la salida en un archivo README.md'],
  ['linux-ls','linux-find','linux-mkdir'],
  [{q:'¿Cómo instalar tree?',a:'sudo apt install tree (Ubuntu/Debian), sudo yum install tree (CentOS), brew install tree (macOS)'},{q:'¿Cómo excluir archivos?',a:'Usa -I "patrón" como tree -I "node_modules|.git"'}]);

// ==========================================
// 5. mkdir
// ==========================================
add('linux-mkdir','mkdir','Crea directorios nuevos.',
  'El comando <code>mkdir</code> (Make Directory) crea uno o más directorios. Con -p crea toda la jerarquía de padres necesaria.',
  'mkdir [opciones] directorio...',
  [{flag:'-p',description:'Crea toda la jerarquía de directorios padres'},{flag:'-v',description:'Muestra cada directorio creado'},{flag:'-m',description:'Establece permisos del directorio'}],
  [{desc:'Crear directorio',cmd:'mkdir mi_dir'},{desc:'Crear varios directorios',cmd:'mkdir dir1 dir2 dir3'},{desc:'Crear con permisos',cmd:'mkdir -m 755 publico'},{desc:'Crear jerarquía completa',cmd:'mkdir -p src/components/utils'}],
  [{desc:'Crear estructura de proyecto',cmd:'mkdir -p myapp/{src,tests,docs,config}'},{desc:'Crear directorio temporal seguro',cmd:'mkdir -m 700 /tmp/secure_$(date +%s)'}],
  [{error:'mkdir: cannot create directory: No such file',solution:'El directorio padre no existe. Usa mkdir -p.'},{error:'mkdir: Permission denied',solution:'Necesitas permisos en el directorio padre.'}],
  ['Siempre usa -p para crear jerarquías','Establece permigos con -m en scripts','Usa -v para confirmar creación'],
  ['linux-rmdir','linux-touch','linux-cp'],
  [{q:'¿Cómo crear varios niveles?',a:'mkdir -p nivel1/nivel2/nivel3 crea toda la jerarquía.'}]);

// ==========================================
// 6. rmdir
// ==========================================
add('linux-rmdir','rmdir','Elimina directorios vacíos.',
  'El comando <code>rmdir</code> elimina directorios solo si están completamente vacíos. Es más seguro que rm -r para eliminar directorios específicos.',
  'rmdir [opciones] directorio...',
  [{flag:'-p',description:'Elimina el directorio y sus padres si quedan vacíos'},{flag:'--ignore-fail-on-non-empty',description:'No falla si el directorio no está vacío'}],
  [{desc:'Eliminar directorio vacío',cmd:'rmdir mi_directorio'},{desc:'Eliminar varios directorios vacíos',cmd:'rmdir dir1 dir2 dir3'},{desc:'Eliminar jerarquía vacía',cmd:'rmdir -p a/b/c'}],
  [{desc:'Eliminar cadena de directorios vacíos',cmd:'rmdir -p proyecto/src/old/'},{desc:'Eliminar todos los .git empty',cmd:'find . -type d -name ".git" -empty -delete'}],
  [{error:'rmdir: failed to remove: Directory not empty',solution:'El directorio tiene contenido. Usa rm -r o elimina los archivos primero.'},{error:'rmdir: no such file or directory',solution:'El directorio no existe o ya fue eliminado.'}],
  ['Usa rmdir para eliminación segura de directorios vacíos','Verifica contenido con ls antes de eliminar','Usa -p para limpiar la jerarquía completa'],
  ['linux-rm','linux-mkdir','linux-find'],
  [{q:'¿Cómo eliminar directorios no vacíos?',a:'rmdir no puede. Usa rm -r pero con precaución, o elimina archivos primero.'}]);

// ==========================================
// 7. touch
// ==========================================
add('linux-touch','touch','Crea archivos vacíos o actualiza marcas de tiempo.',
  'El comando <code>touch</code> crea archivos vacíos si no existen, o actualiza las marcas de tiempo de archivos existentes. Muy usado en scripts y para crear archivos de prueba.',
  'touch [opciones] archivo...',
  [{flag:'-a',description:'Solo cambia la hora de acceso'},{flag:'-m',description:'Solo cambia la hora de modificación'},{flag:'-c',description:'No crea el archivo si no existe'},{flag:'-d STRING',description:'Fecha personalizada'}],
  [{desc:'Crear archivo vacío',cmd:'touch archivo.txt'},{desc:'Crear varios archivos',cmd:'touch f1.txt f2.txt f3.txt'},{desc:'Actualizar timestamp',cmd:'touch archivo.txt'},{desc:'Crear rango de archivos',cmd:'touch file_{01..10}.txt'}],
  [{desc:'Establecer fecha específica',cmd:'touch -d "2025-01-15 10:30:00" archivo.txt'},{desc:'Touch con timestamps personalizados',cmd:'touch -t 202506011200 archivo.txt'}],
  [{error:'touch: cannot touch: Permission denied',solution:'No tienes permisos de escritura en el directorio.'}],
  ['Úsalo en scripts para crear archivos de control','Combina con brace expansion para múltiples archivos','Usa -c para evitar crear archivos innecesarios'],
  ['linux-mkdir','linux-rm','linux-stat'],
  [{q:'¿Crea contenido touch?',a:'No, solo crea archivos vacíos o actualiza timestamps.'}]);

// ==========================================
// 8. cp
// ==========================================
add('linux-cp','cp','Copia archivos y directorios.',
  'El comando <code>cp</code> duplica archivos o directorios. Es esencial para backups, distribución de archivos y gestión de proyectos.',
  'cp [opciones] origen destino',
  [{flag:'-r, -R',description:'Copia recursivamente (directorios)'},{flag:'-i',description:'Pide confirmación antes de sobrescribir'},{flag:'-f',description:'Fuerza sobrescritura'},{flag:'-v',description:'Muestra archivos mientras copia'},{flag:'-p',description:'Preserva permisos y timestamps'},{flag:'-a',description:'Modo archivo (preserva todo)'},{flag:'-n',description:'No sobrescribe existentes'},{flag:'-u',description:'Solo copia si origen es más reciente'}],
  [{desc:'Copiar archivo',cmd:'cp archivo.txt copia.txt'},{desc:'Copiar a directorio',cmd:'cp archivo.txt /tmp/'},{desc:'Copiar directorio recursivo',cmd:'cp -r dir/ destino/'},{desc:'Copiar preservando todo',cmd:'cp -a origen/ backup/'}],
  [{desc:'Copiar solo más recientes',cmd:'cp -ru /origen/* /destino/'},{desc:'Copiar por patrón',cmd:'cp src/*.{js,ts} dist/'}],
  [{error:'cp: -r not specified; omitting directory',solution:'Agrega -r para directorios.'},{error:'cp: Permission denied',solution:'Verifica permisos de escritura en destino.'}],
  ['Usa -a para backups','Agrega -i para evitar sobrescrituras accidentales','Usa -v en scripts para registrar'],
  ['linux-rsync','linux-scp','linux-mv'],
  [{q:'¿Cómo copiar preservando permisos?',a:'cp -a origen/ destino/ preserva todo incluyendo permisos.'}]);

// ==========================================
// 9. mv
// ==========================================
add('linux-mv','mv','Mueve o renombra archivos y directorios.',
  'El comando <code>mv</code> mueve archivos de ubicación o los renombra. A diferencia de cp, no duplica el original.',
  'mv [opciones] origen destino',
  [{flag:'-i',description:'Pide confirmación antes de sobrescribir'},{flag:'-f',description:'Fuerza la sobrescritura'},{flag:'-n',description:'No sobrescribe existentes'},{flag:'-v',description:'Muestra archivos movidos'},{flag:'-u',description:'Solo mueve si más reciente'}],
  [{desc:'Renombrar archivo',cmd:'mv viejo.txt nuevo.txt'},{desc:'Mover a directorio',cmd:'mv archivo.txt /tmp/'},{desc:'Mover varios',cmd:'mv *.jpg ~/fotos/'},{desc:'Mover sin sobrescribir',cmd:'mv -n archivo.txt destino/'}],
  [{desc:'Mover más recientes',cmd:'mv -u /tmp/nuevos/* /destino/'},{desc:'Renombrar con patrón',cmd:'for f in *.txt; do mv "$f" "${f%.txt}.md"; done'}],
  [{error:'mv: cannot move into subdirectory',solution:'No puedes mover un directorio dentro de sí mismo.'},{error:'mv: Permission denied',solution:'Verifica permisos en origen (lectura) y destino (escritura).'}],
  ['Usa -i para evitar sobrescrituras','Renombrar: mv viejo nuevo','Mover: mv archivo /destino/'],
  ['linux-cp','linux-rm','linux-rename'],
  [{q:'¿Cómo renombrar múltiples archivos?',a:'Usa un loop: for f in *.txt; do mv "$f" "${f%.txt}.md"; done'}]);

// ==========================================
// 10. rm
// ==========================================
add('linux-rm','rm','Elimina archivos y directorios permanentemente.',
  'El comando <code>rm</code> elimina archivos permanentemente. No hay papelera. Usa con precaución, especialmente con -rf.',
  'rm [opciones] archivo...',
  [{flag:'-f',description:'Fuerza eliminación sin confirmar'},{flag:'-r, -R',description:'Elimina recursivamente'},{flag:'-i',description:'Pide confirmación'},{flag:'-v',description:'Muestra cada archivo eliminado'},{flag:'-d',description:'Elimina directorios vacíos'}],
  [{desc:'Eliminar archivo',cmd:'rm archivo.txt'},{desc:'Eliminar con confirmación',cmd:'rm -i archivo.txt'},{desc:'Eliminar directorio recursivo',cmd:'rm -r mi_dir/'},{desc:'Eliminar forzadamente',cmd:'rm -f archivo.txt'}],
  [{desc:'Eliminar por patrón',cmd:'rm -v *.log *.tmp'},{desc:'Eliminar mayores a 30 días',cmd:'find /tmp -type f -mtime +30 -delete'}],
  [{error:'rm: cannot remove: Is a directory',solution:'Agrega -r para directorios.'},{error:'rm: Permission denied',solution:'Verifica permisos o usa sudo con precaución.'}],
  ['NUNCA ejecutes rm -rf /','Siempre usa ls para verificar antes','Considera trash-cli en lugar de rm'],
  ['linux-rmdir','linux-find','linux-mv'],
  [{q:'¿Cómo eliminar directorio vacío?',a:'rmdir o rm -d para directorios vacíos.'},{q:'¿Cómo eliminar sin confirmar?',a:'rm -f fuerza sin confirmar. ¡Cuidado!'}]);

// ==========================================
// 11-20: Visualización de archivos
// ==========================================
add('linux-cat','cat','Muestra el contenido de archivos.',
  'El comando <code>cat</code> (concatenate) muestra el contenido completo de archivos en la salida estándar. También sirve para crear archivos y combinar múltiples archivos.',
  'cat [opciones] [archivo...]',
  [{flag:'-n',description:'Numera todas las líneas'},{flag:'-b',description:'Numera solo líneas no vacías'},{flag:'-s',description:'Elimina líneas vacías múltiples'},{flag:'-E',description:'Muestra $ al final de cada línea'},{flag:'-T',description:'Muestra tabs como ^I'}],
  [{desc:'Mostrar archivo',cmd:'cat archivo.txt'},{desc:'Mostrar con números de línea',cmd:'cat -n archivo.txt'},{desc:'Crear archivo con cat',cmd:'cat > nuevo.txt << EOF\\nHola\\nMundo\\nEOF'},{desc:'Concatenar archivos',cmd:'cat archivo1.txt archivo2.txt > combinado.txt'}],
  [{desc:'Mostrar sin líneas vacías',cmd:'cat -s archivo.txt'},{desc:'Mostrar línea inicial de cada archivo',cmd:'for f in *.txt; do echo "=== $f ==="; head -5 "$f"; done'}],
  [{error:'cat: archivo.txt: No such file',solution:'Verifica que el archivo exista.'},{error:'cat: Permission denied',solution:'No tienes permisos de lectura.'}],
  ['Usa less o head en lugar de cat para archivos largos','cat es útil para crear archivos con heredoc','Combina con grep para filtrar: cat file | grep pattern'],
  ['linux-less','linux-head','linux-tail'],
  [{q:'¿Cómo crear archivo con cat?',a:'cat > archivo.txt y escribe, luego Ctrl+D para guardar.'}]);

add('linux-tac','tac','Muestra archivos invertido línea por línea.',
  'El comando <code>tac</code> es cat al revés: muestra las líneas de un archivo en orden inverso. Útil para logs y archivos con datos más recientes al final.',
  'tac [opciones] [archivo...]',
  [{flag:'-s SEPARATOR',description:'Usa SEPARATOR como delimitador en lugar de nueva línea'},{flag:'-b',description:'El delimitador se adjunta al campo anterior'},{flag:'-r',description:'Trata SEPARATOR como expresión regular'}],
  [{desc:'Invertir líneas de un archivo',cmd:'tac archivo.txt'},{desc:'Invertir con separador',cmd:'tac -s "," archivo.csv'},{desc:'Últimas 5 líneas de un log',cmd:'tac log.txt | head -5'}],
  [{desc:'Invertir y buscar patrón',cmd:'tac archivo.txt | grep -m 1 "pattern"'},{desc:'Invertir archivo CSV por comas',cmd:'tac -s "," archivo.csv'}],
  [{error:'tac: command not found',solution:'En algunas distribuciones viene con coreutils. Si no está: sudo apt install coreutils'}],
  ['tac es ideal para logs donde lo más reciente está al final','Combina con grep para encontrar la última ocurrencia','Usa -s para delimitadores personalizados'],
  ['linux-cat','linux-head','linux-tail'],
  [{q:'¿Qué hace tac?',a:'Muestra las líneas de un archivo en orden inverso (la última línea primero).'}]);

add('linux-less','less','Visualiza archivos de forma interactiva.',
  'El comando <code>less</code> es un visor de archivos interactivo que permite navegar sin cargar todo el archivo en memoria. Más avanzado que more.',
  'less [opciones] archivo',
  [{flag:'-N',description:'Numera las líneas'},{flag:'-S',description:'Trunca líneas largas en vez de envolverlas'},{flag:'-R',description:'Interpreta secuencias de color ANSI'},{flag:'+G',description:'Va al final del archivo'},{flag:'+F',description:'Sigue el final del archivo (como tail -f)'}],
  [{desc:'Ver archivo',cmd:'less archivo.txt'},{desc:'Ver con números de línea',cmd:'less -N archivo.txt'},{desc:'Seguir cambios en tiempo real',cmd:'less +F /var/log/syslog'},{desc:'Buscar dentro de less',cmd:'less archivo.txt  luego /patrón'}],
  [{desc:'Ver archivo con colores ANSI',cmd:'less -R output_with_colors.log'},{desc:'Ir a línea específica',cmd:'less +100 archivo.txt  # va a la línea 100'}],
  [{error:'Less vacío o sin respuesta',solution:'Presiona q para salir. Si está en modo +F, presiona Ctrl+C primero.'}],
  ['Atajos: /buscar, n=siguiente, N=anterior, g=inicio, G=fin','Presiona q para salir','Usa +F para seguir logs en tiempo real'],
  ['linux-more','linux-cat','linux-tail'],
  [{q:'¿less o more?',a:'less es más avanzado: permite navegar hacia atrás, buscar y soporta más atajos de teclado.'}]);

add('linux-more','more','Visualiza archivos página por página.',
  'El comando <code>more</code> es un visor básico de archivos que muestra contenido una pantalla a la vez. Fue reemplazado gradualmente por less.',
  'more [opciones] archivo',
  [{flag:'-N',description:'Numera las líneas'},{flag:'-d',description:'Muestra mensajes de ayuda'},{flag:'-c',description:'Limpia la pantalla antes de mostrar cada página'}],
  [{desc:'Ver archivo página por página',cmd:'more archivo.txt'},{desc:'Ver con limpieza de pantalla',cmd:'more -c archivo.txt'},{desc:'Ver con números de línea',cmd:'more -N archivo.txt'}],
  [{desc:'Pasar salida a more',cmd:'ls -la | more'},{desc:'Ver solo las primeras 20 líneas',cmd:'more -20 archivo.txt'}],
  [{error:'more: no se puede retroceder',solution:'more solo avanza. Usa less si necesitas navegar hacia atrás.'}],
  ['Presiona Espacio para avanzar, b para retroceder','Usa less en su lugar para más funcionalidad','more es útil para pipes simples'],
  ['linux-less','linux-cat','linux-head'],
  [{q:'¿more o less?',a:'less es superior: permite buscar, retroceder y tiene más atajos. Usa less siempre que puedas.'}]);

add('linux-head','head','Muestra las primeras líneas de un archivo.',
  'El comando <code>head</code> muestra las primeras N líneas de un archivo (por defecto 10). Esencial para inspección rápida de archivos.',
  'head [opciones] [archivo...]',
  [{flag:'-n N',description:'Muestra las primeras N líneas'},{flag:'-c N',description:'Muestra los primeros N bytes'},{flag:'-q',description:'No muestra nombres de archivo'},{flag:'-v',description:'Siempre muestra nombre de archivo'}],
  [{desc:'Primeras 10 líneas (por defecto)',cmd:'head archivo.txt'},{desc:'Primeras 20 líneas',cmd:'head -n 20 archivo.txt'},{desc:'Primeros 100 bytes',cmd:'head -c 100 archivo.txt'},{desc:'Primeras líneas de varios archivos',cmd:'head -n 5 *.txt'}],
  [{desc:'Primeras líneas ignorando cabecera',cmd:'tail -n +2 archivo.txt | head -n 10'},{desc:'Ver cabecera de un CSV',cmd:'head -1 datos.csv | tr "," "\\n" | cat -n'}],
  [{error:'head: invalid number of lines',solution:'Verifica el número después de -n.'}],
  ['head es ideal para inspeccionar archivos grandes','Combina con tail para rangos específicos','head -c es útil para ver bytes específicos'],
  ['linux-tail','linux-cat','linux-less'],
  [{q:'¿Cómo ver líneas 10-20?',a:'tail -n +10 archivo.txt | head -n 11'}]);

add('linux-tail','tail','Muestra las últimas líneas de un archivo.',
  'El comando <code>tail</code> muestra las últimas N líneas de un archivo. Con -f sigue los cambios en tiempo real, esencial para monitorear logs.',
  'tail [opciones] [archivo...]',
  [{flag:'-n N',description:'Muestra las últimas N líneas'},{flag:'-f',description:'Sigue los cambios en tiempo real'},{flag:'-c N',description:'Muestra los últimos N bytes'},{flag:'--pid PID',description:'Termina cuando el proceso PID muere'},{flag:'-q',description:'No muestra nombres de archivo'}],
  [{desc:'Últimas 10 líneas (por defecto)',cmd:'tail archivo.txt'},{desc:'Últimas 50 líneas',cmd:'tail -n 50 archivo.txt'},{desc:'Seguir log en tiempo real',cmd:'tail -f /var/log/syslog'},{desc:'Últimos 20 bytes',cmd:'tail -c 20 archivo.txt'}],
  [{desc:'Seguir log y buscar',cmd:'tail -f log.txt | grep --line-buffered "ERROR"'},{desc:'Seguir hasta que proceso termine',cmd:'tail -f log.txt --pid 1234'}],
  [{error:'tail: invalid number',solution:'Verifica el número después de -n.'},{error:'tail -f no se detiene',solution:'Presiona Ctrl+C para salir del modo follow.'}],
  ['tail -f es esencial para monitorear logs','Combina con grep para filtrar en tiempo real','Usa --retry si el archivo puede ser recreado'],
  ['linux-head','linux-cat','linux-less'],
  [{q:'¿Cómo seguir un log?',a:'tail -f /var/log/syslog. Presiona Ctrl+C para salir.'}]);

add('linux-nl','nl','Numera las líneas de un archivo.',
  'El comando <code>nl</code> (number lines) numera las líneas de archivos con formato personalizable.',
  'nl [opciones] [archivo...]',
  [{flag:'-b a',description:'Numera todas las líneas'},{flag:'-b t',description:'Numera solo líneas no vacías (por defecto)'},{flag:'-n ln',description:'Numera a la izquierda'},{flag:'-n rn',description:'Numera a la derecha sin punto'},{flag:'-s STRING',description:'Separador entre número y texto'},{flag:'-w N',description:'Ancho del número'}],
  [{desc:'Numeral líneas de un archivo',cmd:'nl archivo.txt'},{desc:'Numeral todas incluyendo vacías',cmd:'nl -b a archivo.txt'},{desc:'Numeral con separador',cmd:'nl -s ". " archivo.txt'},{desc:'Numeral a la derecha',cmd:'nl -n rn archivo.txt'}],
  [{desc:'Numeral y guardar',cmd:'nl -b a archivo.txt > archivo_numerado.txt'},{desc:'Numeral solo código',cmd:'nl -b a -v 1 -s ": " script.sh'}],
  [{error:'nl: invalid numbering style',solution:'Verifica los valores válidos para -n: ln, rn, rz, in'}],
  ['nl es mejor que cat -n para formato personalizado','Úsalo para documentar código','Combina con awk para filtrar por número de línea'],
  ['linux-cat','linux-grep','linux-awk'],
  [{q:'¿nl o cat -n?',a:'nl ofrece más control sobre el formato de numeración y permite excluir líneas vacías por defecto.'}]);

add('linux-od','od','Muestra el contenido de archivos en varios formatos.',
  'El comando <code>od</code> (octal dump) muestra archivos en formatos como octal, hexadecimal, decimal y ASCII. Ideal para inspeccionar archivos binarios.',
  'od [opciones] [archivo...]',
  [{flag:'-A x',description:'Formato de dirección en hexadecimal'},{flag:'-t x1',description:'Formato de bytes en hexadecimal'},{flag:'-t c',description:'Formato de caracteres ASCII'},{flag:'-t d1',description:'Formato decimal'},{flag:'-j N',description:'Salta los primeros N bytes'},{flag:'-N N',description:'Lee solo N bytes'}],
  [{desc:'Dump en octal (por defecto)',cmd:'od archivo.txt'},{desc:'Dump en hexadecimal',cmd:'od -A x -t x1 archivo.txt'},{desc:'Dump en caracteres',cmd:'od -t c archivo.txt'},{desc:'Ver los primeros 32 bytes',cmd:'od -A x -N 32 -t x1 archivo.txt'}],
  [{desc:'Dump de un archivo binario',cmd:'od -A x -t x1z -v binary_file'},{desc:'Comparar archivos byte a byte',cmd:'od -A x -t x1 file1 | diff - <(od -A x -t x1 file2)'}],
  [{error:'od: unknown type',solution:'Verifica el formato en -t. Usa od --help para ver opciones válidas.'}],
  ['Usa -t x1 para hex dump estándar','Combina con diff para comparar binarios','od es útil para debug de archivos corruptos'],
  ['linux-strings','linux-file','linux-xxd'],
  [{q:'¿od o xxd?',a:'od es estándar de POSIX, xxd es de vim y ofrece formato hex más legible.'}]);

add('linux-strings','strings','Extrae cadenas de texto de archivos.',
  'El comando <code>strings</code> imprime cadenas de caracteres imprimibles de archivos, incluso binarios. Útil para encontrar texto oculto en ejecutables.',
  'strings [opciones] [archivo...]',
  [{flag:'-n N',description:'Busca cadenas de al menos N caracteres (por defecto 4)'},{flag:'-e ENCODING',description:'Codificación: s (ASCII), l (16-bit little-endian), b (16-bit big-endian)'},{flag:'-t x',description:'Muestra la dirección hexadecimal donde se encontró'}],
  [{desc:'Buscar cadenas en un binario',cmd:'strings programa'},{desc:'Cadenas de al menos 8 caracteres',cmd:'strings -n 8 programa'},{desc:'Buscar en archivo de imagen',cmd:'strings foto.jpg | head -20'},{desc:'Con dirección hexadecimal',cmd:'strings -t x programa'}],
  [{desc:'Buscar URLs en un binario',cmd:'strings programa | grep -i http'},{desc:'Buscar emails en un archivo',cmd:'strings archivo | grep -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+"'},{desc:'Contar cadenas únicas',cmd:'strings archivo | sort | uniq | wc -l'}],
  [{error:'strings: no se encuentra el archivo',solution:'Verifica la ruta y que tengas permisos de lectura.'}],
  ['strings es esencial para análisis de malware','Combina con grep para filtrar resultados','Usa -n para reducir ruido'],
  ['linux-od','linux-file','linux-grep'],
  [{q:'¿Cómo encontrar URLs en un binario?',a:'strings binario | grep -i http://'},{q:'¿Qué longitud usar?',a:'-n 8 reduce ruido, -n 4 encuentra más cadenas.'}]);

add('linux-file','file','Determina el tipo de un archivo.',
  'El comando <code>file</code> identifica el tipo de archivo analizando su contenido (magic numbers), no por extensión.',
  'file [opciones] archivo...',
  [{flag:'-b',description:'Modo breve (sin mostrar nombre del archivo)'},{flag:'-i',description:'Muestra el tipo MIME'},{flag:'-f ARCHIVO',description:'Lee archivos desde una lista'},{flag:'-z',description:'Examina archivos comprimidos'},{flag:'--mime-type',description:'Solo muestra el tipo MIME'}],
  [{desc:'Verificar tipo de archivo',cmd:'file imagen.png'},{desc:'Verificar varios archivos',cmd:'file *'},{desc:'Modo breve con MIME',cmd:'file -bi archivo'},{desc:'Verificar si es ejecutable',cmd:'file -b programa | grep -i "elf\\|executable"'}],
  [{desc:'Verificar tipo de todos los archivos en un directorio',cmd:'find . -type f -exec file {} \\;'},{desc:'Verificar archivo comprimido',cmd:'file -z archivo.gz'}],
  [{error:'file: command not found',solution:'file es parte de file-commands. Instala con: sudo apt install file'}],
  ['file es más confiable que la extensión para identificar archivos','Combina con magic para ver las reglas','Útil para validación de uploads'],
  ['linux-strings','linux-od','linux-stat'],
  [{q:'¿Cómo detectar un archivo disfrazado?',a:'file engañosa.txt puede revelar que no es realmente un .txt.'}]);

// ==========================================
// 21-30: Búsqueda
// ==========================================
add('linux-find','find','Busca archivos en una jerarquía de directorios.',
  'El comando <code>find</code> es el buscador más poderoso de Linux. Recorre directorios y encuentra archivos según nombre, tamaño, fecha, permisos y más.',
  'find [ruta] [expresiones]',
  [{flag:'-name PATRÓN',description:'Busca por nombre (case-sensitive)'},{flag:'-iname PATRÓN',description:'Busca por nombre (case-insensitive)'},{flag:'-type f/d/l',description:'Tipo: f=archivo, d=directorio, l=enlace'},{flag:'-size +/-Nc/k/M/G',description:'Por tamaño'},{flag:'-mtime +/-N',description:'Modificado hace N días'},{flag:'-perm',description:'Por permisos'},{flag:'-exec CMD {} \\;',description:'Ejecuta comando en cada resultado'},{flag:'-delete',description:'Elimina los archivos encontrados'},{flag:'-maxdepth N',description:'Profundidad máxima de búsqueda'}],
  [{desc:'Buscar archivo por nombre',cmd:'find / -name "config.txt" 2>/dev/null'},{desc:'Buscar por extensión',cmd:'find . -name "*.log"'},{desc:'Buscar directorios',cmd:'find . -type d -name "src"'},{desc:'Buscar archivos grandes',cmd:'find / -size +100M 2>/dev/null'}],
  [{desc:'Eliminar archivos .tmp de más de 7 días',cmd:'find /tmp -type f -name "*.tmp" -mtime +7 -delete'},{desc:'Cambiar permisos de archivos .sh',cmd:'find . -name "*.sh" -exec chmod +x {} \\;'},{desc:'Encontrar archivos vacíos',cmd:'find . -type f -empty'},{desc:'Buscar y ejecutar con xargs',cmd:'find . -name "*.log" -print0 | xargs -0 grep "ERROR"'}],
  [{error:'find: Permission denied',solution:'Redirige errores: find / -name archivo 2>/dev/null'},{error:'Búsqueda muy lenta',solution:'Limita con -maxdepth o busca en directorios específicos.'}],
  ['Combina -print0 con xargs -0 para nombres con espacios','Usa -maxdepth para acelerar búsquedas','Siempre redirige errores 2>/dev/null en búsquedas globales'],
  ['linux-locate','linux-grep','linux-xargs'],
  [{q:'¿find o locate?',a:'find busca en tiempo real, locate usa una base de datos actualizada con updatedb. locate es más rápido pero puede estar desactualizado.'}]);

add('linux-locate','locate','Encuentra archivos usando una base de datos.',
  'El comando <code>locate</code> busca en una base de datos precompilada, mucho más rápido que find. La BD se actualiza con updatedb.',
  'locate [opciones] patrón',
  [{flag:'-i',description:'Búsqueda case-insensitive'},{flag:'-c',description:'Cuenta coincidencias'},{flag:'-n N',description:'Limita a N resultados'},{flag:'-r',description:'Expresión regular'},{flag:'-S',description:'Muestra estadísticas de la base de datos'}],
  [{desc:'Buscar archivo',cmd:'locate archivo.txt'},{desc:'Búsqueda case-insensitive',cmd:'locate -i config'},{desc:'Contar coincidencias',cmd:'locate -c ".conf"'},{desc:'Buscar con regex',cmd:'locate -r "\\.log$"'},{desc:'Actualizar base de datos',cmd:'sudo updatedb'}],
  [{desc:'Buscar y mostrar detalles',cmd:'locate -i nginx | head -20'},{desc:'Limitar resultados',cmd:'locate -n 10 ".py"'},{desc:'Verificar estadísticas',cmd:'locate -S'}],
  [{error:'locate: database not found',solution:'Actualiza con: sudo updatedb'},{error:'locate: no results',solution:'La BD puede estar desactualizada. Ejecuta updatedb.'}],
  ['locate es más rápido que find','Actualiza la BD con updatedb después de instalar software','Usa -i para búsquedas flexibles'],
  ['linux-find','linux-updatedb','linux-mlocate'],
  [{q:'¿Cómo actualizar la base de datos?',a:'sudo updatedb actualiza la base de datos de locate.'}]);

add('linux-which','which','Localiza un comando en el PATH.',
  'El comando <code>which</code> muestra la ruta completa del ejecutable que se ejecutaría. Esencial para verificar instalaciones y resolver conflictos de PATH.',
  'which [opciones] comando...',
  [{flag:'-a',description:'Muestra todas las ocurrencias en el PATH'},{flag:'-s',description:'Modo silencioso (sin salida, solo código de retorno)'}],
  [{desc:'Localizar un comando',cmd:'which python'},{desc:'Todas las versiones en PATH',cmd:'which -a python'},{desc:'Verificar si un comando existe',cmd:'which -s git && echo "Git instalado" || echo "Git no encontrado"'}],
  [{desc:'Verificar rutas de múltiples comandos',cmd:'which python python3 node npm'},{desc:'Usar en script condicional',cmd:'if which docker >/dev/null 2>&1; then echo "Docker OK"; fi'}],
  [{error:'which: no git in (...)',solution:'El comando no está en el PATH. Verifica la instalación.'}],
  ['which solo busca ejecutables, no builtins de bash','Usa type para ver builtins: type cd','which -s es útil en scripts'],
  ['linux-whereis','linux-type','linux-command'],
  [{q:'¿which o type?',a:'which solo encuentra ejecutables en PATH. type muestra builtins, aliases y funciones también.'}]);

add('linux-whereis','whereis','Localiza binario, fuente y manual de un comando.',
  'El comando <code>whereis</code> encuentra la ubicación del binario, fuentes y páginas de man de un programa.',
  'whereis [opciones] comando',
  [{flag:'-b',description:'Solo binarios'},{flag:'-m',description:'Solo man pages'},{flag:'-s',description:'Solo fuentes'},{flag:'-u',description:'Busca entradas no estándar'}],
  [{desc:'Localizar todo de un comando',cmd:'whereis gcc'},{desc:'Solo binario',cmd:'whereis -b python'},{desc:'Solo man pages',cmd:'whereis -m ls'},{desc:'Múltiples comandos',cmd:'whereis git docker node'}],
  [{desc:'Buscar fuentes de kernel',cmd:'whereis -s kernel'},{desc:'Verificar instalación completa',cmd:'whereis -b -m -s gcc'}],
  [{error:'whereis: no se encuentra',solution:'El programa no está instalado o no tiene fuentes/man pages en el sistema.'}],
  ['whereis es más rápido que find para localización básica','Útil para verificar instalaciones completas','No busca en directorios de usuario por defecto'],
  ['linux-which','linux-find','linux-type'],
  [{q:'¿whereis o which?',a:'whereis busca binario + fuentes + man. which solo busca el ejecutable en PATH.'}]);

add('linux-grep','grep','Busca patrones de texto en archivos.',
  'El comando <code>grep</code> (Global Regular Expression Print) es el buscador de texto más potente de Linux. Filtra líneas que coinciden con un patrón.',
  'grep [opciones] PATRÓN [archivo...]',
  [{flag:'-i',description:'Case-insensitive'},{flag:'-r, -R',description:'Búsqueda recursiva en directorios'},{flag:'-n',description:'Muestra número de línea'},{flag:'-c',description:'Cuenta líneas coincidentes'},{flag:'-l',description:'Solo muestra nombres de archivos'},{flag:'-v',description:'Invierte: muestra líneas que NO coinciden'},{flag:'-E',description:'Expresiones regulares extendidas (egrep)'},{flag:'-P',description:'Patrones Perl (grep -P)'},{flag:'-A N',description:'Muestra N líneas después del match'},{flag:'-B N',description:'Muestra N líneas antes del match'},{flag:'-C N',description:'Muestra N líneas de contexto'}],
  [{desc:'Buscar texto en archivo',cmd:'grep "error" log.txt'},{desc:'Case-insensitive',cmd:'grep -i "error" log.txt'},{desc:'Buscar recursivamente',cmd:'grep -r "TODO" src/'},{desc:'Contar coincidencias',cmd:'grep -c "error" log.txt'}],
  [{desc:'Buscar con regex extendida',cmd:'grep -E "(error|warning|fatal)" log.txt'},{desc:'Excluir directorios',cmd:'grep -r "pattern" --exclude-dir={node_modules,.git}'},{desc:'Mostrar contexto',cmd:'grep -C 3 "Exception" log.txt'},{desc:'Invertir: líneas sin el patrón',cmd:'grep -v "^#" config.txt | grep -v "^$"'}],
  [{error:'grep: patterns too long',solution:'Usa -f para leer patrones desde archivo.'},{error:'Demasiados archivos',solution:'Usa -l para solo nombres o limita el directorio.'}],
  ['Combina -r con --include para filtrar extensiones','Usa -E para regex extendidas','grep -v es útil para eliminar comentarios y líneas vacías'],
  ['linux-egrep','linux-fgrep','linux-sed','linux-awk'],
  [{q:'¿grep o ripgrep (rg)?',a:'ripgrep es más rápido y moderno, pero grep está en todas partes. grep es más portátil.'}]);

add('linux-egrep','egrep','Búsqueda con expresiones regulares extendidas.',
  'El comando <code>egrep</code> es equivalente a <code>grep -E</code>. Permite usar |, +, ? y () sin escapar.',
  'egrep [opciones] PATRÓN [archivo...]',
  [{flag:'-i',description:'Case-insensitive'},{flag:'-r',description:'Búsqueda recursiva'},{flag:'-n',description:'Muestra número de línea'},{flag:'-c',description:'Cuenta coincidencias'},{flag:'-o',description:'Solo la parte que coincide'},{flag:'-w',description:'Coincidencia de palabra completa'}],
  [{desc:'Buscar con OR',cmd:'egrep "error|warning" log.txt'},{desc:'Buscar email',cmd:'egrep -o "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+" archivo.txt'},{desc:'Coincidencia de palabra',cmd:'egrep -w "port" config.txt'}],
  [{desc:'Buscar IPs',cmd:'egrep -o "([0-9]{1,3}\\.){3}[0-9]{1,3}" access.log'},{desc:'Buscar fechas',cmd:'egrep "[0-9]{4}-[0-9]{2}-[0-9]{2}" log.txt'}],
  [{error:'egrep deprecated',solution:'Usa grep -E en su lugar, es el equivalente moderno.'}],
  ['egrep es equivalente a grep -E','Usa | para OR, () para agrupar','La tendencia es usar grep -E'],
  ['linux-grep','linux-fgrep','linux-sed'],
  [{q:'¿egrep o grep -E?',a:'Son equivalentes, pero grep -E es la forma recomendada actualmente.'}]);

add('linux-fgrep','fgrep','Búsqueda de cadenas fijas (sin regex).',
  'El comando <code>fgrep</code> es equivalente a <code>grep -F</code>. Busca cadenas literales,interpretando los metacaracteres como texto plano.',
  'fgrep [opciones] PATRÓN [archivo...]',
  [{flag:'-i',description:'Case-insensitive'},{flag:'-r',description:'Búsqueda recursiva'},{flag:'-n',description:'Muestra número de línea'},{flag:'-c',description:'Cuenta coincidencias'},{flag:'-f ARCHIVO',description:'Lee patrones desde archivo'}],
  [{desc:'Buscar texto literal',cmd:'fgrep "function()" src/'},{desc:'Buscar con patrones especiales como texto',cmd:'fgrep "$HOME" config.txt'},{desc:'Múltiples patrones desde archivo',cmd:'fgrep -f patrones.txt archivos/'}],
  [{desc:'Buscar regex como texto literal',cmd:'fgrep "[a-z]" archivo.txt  # busca literal [a-z]'}],
  [{error:'fgrep deprecated',solution:'Usa grep -F en su lugar.'}],
  ['fgrep es más rápido que grep para cadenas literales','Útil cuando el patrón contiene caracteres regex','Usa grep -F en su lugar'],
  ['linux-grep','linux-egrep','linux-awk'],
  [{q:'¿fgrep o grep -F?',a:'Son equivalentes, pero grep -F es la forma recomendada.'}]);

add('linux-awk','awk','Lenguaje de patrones para procesamiento de texto.',
  'El comando <code>awk</code> es un lenguaje completo de procesamiento de texto. Divide cada línea en campos y permite manipulaciones potentes.',
  'awk [opciones] \'patrón {acción}\' [archivo]',
  [{flag:'-F DELIMITADOR',description:'Establece el delimitador de campo'},{flag:'-v VAR=VAL',description:'Pasa variables a awk'},{flag:'-f ARCHIVO',description:'Lee el programa desde un archivo'}],
  [{desc:'Imprimir primera columna',cmd:'awk "{print \\$1}" archivo.txt'},{desc:'Imprimir primera y tercera columna',cmd:'awk "{print \\$1, \\$3}" archivo.txt'},{desc:'Delimiter personalizado',cmd:'awk -F: "{print \\$1}" /etc/passwd'},{desc:'Contar líneas',cmd:'awk "END{print NR}" archivo.txt'}],
  [{desc:'Sumar columna numérica',cmd:'awk "{sum+=\\$2} END{print sum}" datos.txt'},{desc:'Filtrar por condición',cmd:'awk "$3 > 100" ventas.txt'},{desc:'Agregar columna de suma',cmd:'awk "{print \\$0, \\$1+\\$2}" datos.txt'}],
  [{error:'awk: syntax error near line',solution:'Verifica la sintaxis de las comillas y llaves.'}],
  ['awk es más potente que cut y sed para procesamiento de columnas','Usa -F para delimitadores personalizados','NR=num línea, NF=num campos, $0=línea completa'],
  ['linux-sed','linux-grep','linux-cut'],
  [{q:'¿awk o sed?',a:'awk es mejor para procesamiento de campos/columnas. sed es mejor para transformaciones de línea.'}]);

add('linux-sed','sed','Editor de flujo para filtrar y transformar texto.',
  'El comando <code>sed</code> (Stream Editor) procesa texto línea por línea con operaciones de búsqueda, reemplazo, inserción y eliminación.',
  'sed [opciones] \'comando\' [archivo]',
  [{flag:'-e CMD',description:'Ejecuta el comando'},{flag:'-i',description:'Edita el archivo in-place'},{flag:'-n',description:'Suprime la salida automática'},{flag:'-r, -E',description:'Usa regex extendida'}],
  [{desc:'Reemplazar texto',cmd:'sed "s/antiguo/nuevo/g" archivo.txt'},{desc:'Eliminar líneas vacías',cmd:'sed "/^$/d" archivo.txt'},{desc:'Imprimir líneas 5-10',cmd:'sed -n "5,10p" archivo.txt'},{desc:'Eliminar comentario',cmd:'sed "/^#/d" config.txt'}],
  [{desc:'Editar archivo in-place',cmd:'sed -i "s/foo/bar/g" archivo.txt'},{desc:'Insertar línea después de patrón',cmd:'sed "/pattern/a nueva_línea" archivo.txt'},{desc:'Eliminar espacios extra',cmd:'sed "s/  */ /g" archivo.txt'}],
  [{error:'sed: -i requires extension',solution:'En macOS: sed -i "" ... En Linux: sed -i ...'},{error:'sed: no se puede leer',solution:'Verifica que el archivo exista y tengas permisos.'}],
  ['sed es ideal para reemplazos rápidos en línea','Usa -i con precaución (edita el archivo directamente)','Combina con -n y p para imprimir líneas específicas'],
  ['linux-awk','linux-grep','linux-perl'],
  [{q:'¿sed o awk?',a:'sed para transformaciones de línea. awk para procesamiento de campos y cálculos.'}]);

add('linux-xargs','xargs','Construye y ejecuta comandos desde la entrada estándar.',
  'El comando <code>xargs</code> lee entrada de stdin y la convierte en argumentos para otro comando. Esencial para pipes con comandos que no aceptan stdin.',
  'xargs [opciones] [comando]',
  [{flag:'-n N',description:'Pasa N argumentos por ejecución'},{flag:'-I {}',description:'Reemplaza {} con cada entrada'},{flag:'-0',description:'Usa null como delimitador'},{flag:'-P N',description:'Ejecuta N procesos en paralelo'},{flag:'-t',description:'Muestra cada comando antes de ejecutarlo'},{flag:'-p',description:'Pide confirmación antes de ejecutar'}],
  [{desc:'Eliminar archivos encontrados',cmd:'find . -name "*.tmp" -print0 | xargs -0 rm -f'},{desc:'Buscar patrón en archivos',cmd:'find . -name "*.js" | xargs grep "function"'},{desc:'Ejecutar en paralelo',cmd:'find . -name "*.gz" | xargs -P 4 -I {} gunzip {}'}],
  [{desc:'Crear archivos con nombres',cmd:'echo "file1 file2 file3" | xargs touch'},{desc:'Copiar archivos a directorio',cmd:'ls *.txt | xargs -I {} cp {} /backup/'},{desc:'Ejecutar con confirmación',cmd:'find . -name "*.old" | xargs -p rm'}],
  [{error:'xargs: unmatched quote',solution:'Verifica que las comillas estén balanceadas en la entrada.'}],
  ['Usa -print0 con xargs -0 para nombres con espacios','xargs -I {} es más portable que xargs con {} implícito','Usa -P para procesamiento paralelo'],
  ['linux-find','linux-grep','linux-parallel'],
  [{q:'¿xargs o -exec de find?',a:'xargs es más eficiente (un solo proceso) pero find -exec es más seguro para nombres raros.'}]);

// ==========================================
// 31-40: Permisos
// ==========================================
add('linux-chmod','chmod','Cambia los permisos de archivos y directorios.',
  'El comando <code>chmod</code> (Change Mode) modifica los permisos de lectura (r), escritura (w) y ejecución (x) de archivos y directorios.',
  'chmod [modo] archivo...',
  [{flag:'u+x',description:'Agrega ejecución al propietario'},{flag:'g+w',description:'Agrega escritura al grupo'},{flag:'o-r',description:'Quita lectura a otros'},{flag:'a+rw',description:'Agrega lectura y escritura a todos'},{flag:'755',description:'rwxr-xr-x (propietario: todo, grupo/otros: lectura+ejecución)'},{flag:'644',description:'rw-r--r-- (propietario: rw, grupo/otros: solo lectura)'}],
  [{desc:'Hacer ejecutable',cmd:'chmod +x script.sh'},{desc:'Dar permisos 755',cmd:'chmod 755 directorio/'},{desc:'Quitar permisos a otros',cmd:'chmod o-rwx archivo.txt'},{desc:'Dar permisos de escritura al grupo',cmd:'chmod g+w archivo.txt'}],
  [{desc:'Cambiar permisos recursivamente',cmd:'chmod -R 755 /var/www/html/'},{desc:'Quitar permisos de ejecución de todos',cmd:'chmod -x *.txt'},{desc:'Dar permisos mínimos',cmd:'chmod 600 clave_privada.pem'}],
  [{error:'chmod: changing permissions: Operation not permitted',solution:'No eres propietario del archivo. Usa chown primero o sudo.'},{error:'chmod: invalid mode',solution:'Verifica la sintaxis del modo (número octal o símbolos).'}],
  ['755 para directorios, 644 para archivos','600 para archivos sensibles (claves, contraseñas)','Nunca uses 777 en producción'],
  ['linux-chown','linux-umask','linux-stat'],
  [{q:'¿755 o 777?',a:'755: propietario tiene todo, otros solo lectura/ejecución. 777: todos tienen acceso total. Nunca uses 777.'}]);

add('linux-chown','chown','Cambia el propietario y grupo de archivos.',
  'El comando <code>chown</code> (Change Owner) modifica el propietario y/o grupo propietario de archivos y directorios.',
  'chown [opciones] propietario[:grupo] archivo...',
  [{flag:'-R',description:'Operación recursiva'},{flag:'-v',description:'Muestra cada cambio'},{flag:'--reference=RUTA',description:'Usa los permisos de RUTA como referencia'}],
  [{desc:'Cambiar propietario',cmd:'sudo chown usuario archivo.txt'},{desc:'Cambiar propietario y grupo',cmd:'sudo chown usuario:grupo archivo.txt'},{desc:'Cambiar recursivamente',cmd:'sudo chown -R www-data:www-data /var/www/'}],
  [{desc:'Cambiar solo el grupo',cmd:'chown :developers archivo.txt'},{desc:'Copiar propietario de otro archivo',cmd:'sudo chown --reference=plantilla.txt nuevo.txt'}],
  [{error:'chown: changing ownership: Operation not permitted',solution:'Necesitas sudo para cambiar propietario de archivos que no te pertenecen.'}],
  ['Siempre usa sudo con chown','Combina con -R para directorios completos','Cambia grupo con chown usuario:grupo'],
  ['linux-chmod','linux-chgrp','linux-id'],
  [{q:'¿Cómo cambiar solo el grupo?',a:'chown :nuevo_grupo archivo.txt o chgrp nuevo_grupo archivo.txt'}]);

add('linux-chgrp','chgrp','Cambia el grupo propietario de archivos.',
  'El comando <code>chgrp</code> (Change Group) modifica el grupo propietario de archivos y directorios.',
  'chgrp [opciones] grupo archivo...',
  [{flag:'-R',description:'Operación recursiva'},{flag:'-v',description:'Verbose'},{flag:'--reference=RUTA',description:'Usa el grupo de RUTA como referencia'}],
  [{desc:'Cambiar grupo',cmd:'chgrp developers archivo.txt'},{desc:'Cambiar recursivamente',cmd:'chgrp -R www-data /var/www/'}],
  [{desc:'Cambiar grupo de varios archivos',cmd:'chgrp staff *.conf'},{desc:'Copiar grupo de otro archivo',cmd:'chgrp --reference=origen.txt destino.txt'}],
  [{error:'chgrp: changing group: Operation not permitted',solution:'Necesitas ser propietario del archivo o usar sudo.'}],
  ['chgrp es más simple que chown para cambiar solo el grupo','Combina con -R para directorios','Verifica el grupo con ls -l'],
  ['linux-chown','linux-chmod','linux-groups'],
  [{q:'¿chgrp o chown?',a:'chgrp solo cambia el grupo. chown puede cambiar propietario y grupo a la vez.'}]);

add('linux-umask','umask','Establece la máscara de creación de archivos.',
  'El comando <code>umask</code> define los permisos que se eliminan al crear archivos nuevos. Determina los permisos por defecto.',
  'umask [modo]',
  [{flag:'-S',description:'Muestra la máscara en formato simbólico'},{flag:'modo octal',description:'Ejemplo: 022 significa quitar escritura para grupo y otros'}],
  [{desc:'Ver máscara actual',cmd:'umask'},{desc:'Establecer máscara 022',cmd:'umask 022'},{desc:'Máscara restrictiva',cmd:'umask 077'},{desc:'Ver en formato simbólico',cmd:'umask -S'}],
  [{desc:'Establecer en script',cmd:'#!/bin/bash\\numask 022\\nmkdir directorio  # tendrá permisos 755'}],
  [{error:'umask: invalid number',solution:'El valor debe ser un número octal de 3-4 dígitos (000-0777).'}],
  ['022 es la máscara estándar (archivos 644, directorios 755)','077 es la más restrictiva (solo propietario)','Umask se aplica al crear, no a archivos existentes'],
  ['linux-chmod','linux-mkdir','linux-touch'],
  [{q:'¿Cómo calcular permisos resultantes?',a:'Umask se resta de 666 (archivos) o 777 (directorios). 022 → archivos 644, directorios 755.'}]);

add('linux-stat','stat','Muestra el estado detallado de archivos y sistemas de archivos.',
  'El comando <code>stat</code> muestra información detallada incluyendo tamaño, permisos, propietario, timestamps y más.',
  'stat [opciones] archivo...',
  [{flag:'-c FORMAT',description:'Formato de salida personalizado'},{flag:'-f',description:'Muestra info del sistema de archivos'},{flag:'-t',description:'Salida en formato corto'}],
  [{desc:'Info completa de un archivo',cmd:'stat archivo.txt'},{desc:'Solo permisos en formato',cmd:'stat -c "%A %a %U %n" archivo.txt'},{desc:'Info del filesystem',cmd:'stat -f /'}],
  [{desc:'Timestamps legibles',cmd:'stat -c "Modificado: %y\\nAccedido: %x" archivo.txt'},{desc:'Comparar timestamps de dos archivos',cmd:'stat -c "%n: %y" archivo1.txt archivo2.txt'}],
  [{error:'stat: cannot stat: No such file',solution:'Verifica que el archivo exista.'}],
  ['stat es más detallado que ls -l','Usa -c para formato personalizado','stat -f muestra info del filesystem'],
  ['linux-file','linux-ls','linux-touch'],
  [{q:'¿stat o ls -l?',a:'stat es más detallado: muestra nanoseconds, inode, bloque de asignación, y formatos personalizados.'}]);

add('linux-getfacl','getfacl','Obtiene las listas de control de acceso.',
  'El comando <code>getfacl</code> muestra las ACLs (Access Control Lists) de archivos y directorios, ofreciendo permisos más granulares que el sistema tradicional.',
  'getfacl [opciones] archivo...',
  [{flag:'-R',description:'Recursivo'},{flag:'-p',description:'No elimina el prefijo /'},{flag:'-s',description:'No muestra comentarios header'}],
  [{desc:'Ver ACLs de un archivo',cmd:'getfacl archivo.txt'},{desc:'Ver ACLs recursivas',cmd:'getfacl -R directorio/'}],
  [{desc:'Guardar ACLs en archivo',cmd:'getfacl -R directorio/ > permisos.txt'},{desc:'Ver sin cabecera',cmd:'getfacl -s archivo.txt'}],
  [{error:'getfacl: command not found',solution:'Instala con: sudo apt install acl'}],
  ['ACLs ofrecen permisos más allá de usuario/grupo/otros','Combina con setfacl para modificar ACLs','Las ACLs son heredadas con -R en setfacl'],
  ['linux-setfacl','linux-chmod','linux-stat'],
  [{q:'¿Qué son las ACLs?',a:'Listas de Control de Acceso permiten definir permisos para usuarios y grupos específicos, más allá del sistema tradicional rwx.'}]);

add('linux-setfacl','setfacl','Establece listas de control de acceso.',
  'El comando <code>setfacl</code> modifica las ACLs (Access Control Lists) para definir permisos granulares por usuario o grupo.',
  'setfacl [opciones] reglas',
  [{flag:'-m',description:'Modifica la ACL'},{flag:'-x',description:'Elimina una entrada ACL'},{flag:'-b',description:'Elimina todas las ACL'},{flag:'-R',description:'Recursivo'},{flag:'-d',description:'ACL por defecto para directorios'}],
  [{desc:'Dar permiso de lectura a un usuario',cmd:'setfacl -m u:juan:r archivo.txt'},{desc:'Dar acceso completo a un grupo',cmd:'setfacl -m g:dev:rwx directorio/'},{desc:'Eliminar ACL de un usuario',cmd:'setfacl -x u:juan archivo.txt'}],
  [{desc:'Establecer ACL por defecto en directorio',cmd:'setfacl -d -m g:dev:rw directorio/'},{desc:'Copiar ACLs entre archivos',cmd:'getfacl plantilla.txt | setfacl --set-file=- nuevo.txt'}],
  [{error:'setfacl: command not found',solution:'Instala con: sudo apt install acl'},{error:'setfacl: Operation not supported',solution:'El filesystem no soporta ACLs (verifica mount options).'}],
  ['Las ACLs se heredan en subdirectorios con -d','Combina con getfacl para ver y modificar','No todos los filesystems soportan ACLs'],
  ['linux-getfacl','linux-chmod','linux-chown'],
  [{q:'¿Cuándo usar ACLs?',a:'Cuando necesitas permisos para usuarios/grupos específicos que no se ajustan al modelo tradicional owner/group/other.'}]);

add('linux-id','id','Muestra el ID de usuario y grupo.',
  'El comando <code>id</code> muestra el ID de usuario (uid), grupo (gid) y grupos suplementarios del usuario actual o especificado.',
  'id [usuario]',
  [{flag:'-u',description:'Solo muestra el uid'},{flag:'-g',description:'Solo muestra el gid'},{flag:'-G',description:'Muestra todos los grupos'},{flag:'-n',description:'Nombres en lugar de números'}],
  [{desc:'Ver IDs del usuario actual',cmd:'id'},{desc:'Ver de otro usuario',cmd:'id www-data'},{desc:'Solo uid',cmd:'id -u'},{desc:'Solo nombre del grupo',cmd:'id -gn'}],
  [{desc:'Verificar si es root',cmd:'test $(id -u) -eq 0 && echo "ROOT" || echo "no root"'},{desc:'Listar todos los usuarios',cmd:'cut -d: -f1 /etc/passwd | while read u; do echo "$u: $(id -u "$u")"; done'}],
  [{error:'id: usuario: no such user',solution:'El usuario no existe en el sistema.'}],
  ['id es esencial en scripts para verificar permisos','id -u retorna 0 solo para root','Combina con groups para ver membresías'],
  ['linux-whoami','linux-groups','linux-who'],
  [{q:'¿id o whoami?',a:'id muestra uid, gid y grupos. whoami solo muestra el nombre del usuario.'}]);

add('linux-whoami','whoami','Muestra el nombre del usuario actual.',
  'El comando <code>whoami</code> imprime el nombre del usuario efectivo actual. Es un atajo para id -un.',
  'whoami',
  [{flag:'No tiene opciones',description:'Simplemente imprime el nombre del usuario'}],
  [{desc:'Ver usuario actual',cmd:'whoami'},{desc:'Comparar con sudo',cmd:'whoami && sudo whoami'},{desc:'En script condicional',cmd:'if [ "$(whoami)" != "root" ]; then echo "Necesitas root"; fi'}],
  [{desc:'Verificar usuario antes de operar',cmd:'[ "$(whoami)" = "root" ] && echo "CUIDADO: eres root"'}],
  [{error:'whoami: no se ejecuta fuera de shell',solution:'whoami necesita un shell activo.'}],
  ['whoami es más legible que id -un','Útil para confirmar usuario en scripts','whoami ≠ who (who muestra todos los usuarios conectados)'],
  ['linux-id','linux-who','linux-whoami'],
  [{q:'¿whoami o id?',a:'whoami imprime el nombre. id muestra uid, gid, grupos y más información.'}]);

add('linux-groups','groups','Muestra los grupos de un usuario.',
  'El comando <code>groups</code> muestra todos los grupos a los que pertenece un usuario.',
  'groups [usuario]',
  [{flag:'No tiene opciones adicionales',description:'Muestra la lista de grupos del usuario'}],
  [{desc:'Grupos del usuario actual',cmd:'groups'},{desc:'Grupos de otro usuario',cmd:'groups www-data'},{desc:'Verificar membresía',cmd:'groups $USER | grep -q docker && echo "Docker OK"'}],
  [{desc:'Listar todos los usuarios y sus grupos',cmd:'cut -d: -f1,4 /etc/passwd | while IFS=: read u g; do echo "$u: $(getent group $g | cut -d: -f1)"; done'}],
  [{error:'groups: usuario: no such user',solution:'El usuario no existe en el sistema.'}],
  ['Los grupos se definen en /etc/group','Un usuario puede pertenecer a múltiples grupos','El grupo principal se establece en /etc/passwd'],
  ['linux-id','linux-chgrp','linux-newgrp'],
  [{q:'¿Cómo agregar un usuario a un grupo?',a:'sudo usermod -aG grupo usuario (-a preserva grupos existentes).'}]);

// ==========================================
// 41-50: Procesos
// ==========================================
add('linux-ps','ps','Muestra información de procesos en ejecución.',
  'El comando <code>ps</code> (Process Status) muestra un snapshot de los procesos activos. Es fundamental para monitoreo y administración del sistema.',
  'ps [opciones]',
  [{flag:'-e',description:'Muestra todos los procesos'},{flag:'-f',description:'Formato completo (UID, PID, PPID, etc.)'},{flag:'-aux',description:'Formato BSD: todos los procesos del usuario'},{flag:'-ef',description:'Formato System V: todos los procesos'},{flag:'--forest',description:'Muestra árbol de procesos'}],
  [{desc:'Ver procesos del usuario actual',cmd:'ps aux'},{desc:'Ver todos los procesos',cmd:'ps -ef'},{desc:'Árbol de procesos',cmd:'ps auxf'},{desc:'Buscar proceso específico',cmd:'ps aux | grep nginx'}],
  [{desc:'Ver procesos con más CPU',cmd:'ps aux --sort=-%cpu | head -10'},{desc:'Ver procesos con más RAM',cmd:'ps aux --sort=-%mem | head -10'},{desc:'Ver procesos de un usuario',cmd:'ps -u www-data -o pid,pcpu,pmem,comm'}],
  [{error:'ps: too many arguments',solution:'Verifica la sintaxis. ps -aux no es ps -a -u -x.'}],
  ['ps aux es el formato más usado','Combina con grep para buscar procesos','ps -ef es el formato System V'],
  ['linux-top','linux-htop','linux-pgrep'],
  [{q:'¿ps o top?',a:'ps muestra un snapshot (una vez). top muestra actualizaciones en tiempo real.'}]);

add('linux-top','top','Muestra procesos en actualización continua.',
  'El comando <code>top</code> muestra los procesos más activos en tiempo real, actualizándose periódicamente. Es el monitor de procesos por defecto.',
  'top [opciones]',
  [{flag:'-d N',description:'Intervalo de actualización en segundos'},{flag:'-p PID',description:'Monitorea procesos específicos'},{flag:'-u USER',description:'Filtra por usuario'},{flag:'-b',description:'Modo batch (salida sin formato para pipes)'}],
  [{desc:'Ejecutar top',cmd:'top'},{desc:'Actualizar cada 2 segundos',cmd:'top -d 2'},{desc:'Ver procesos de un usuario',cmd:'top -u www-data'},{desc:'Modo batch para logs',cmd:'top -b -n 1 > top_output.txt'}],
  [{desc:'Monitorear procesos específicos',cmd:'top -p $(pgrep -d, nginx)'},{desc:'Guardar snapshot',cmd:'top -b -n 1 | head -20 > top_snapshot.txt'}],
  [{error:'top se cuelga',solution:'Presiona q para salir. Si no responde, usa kill -9.'}],
  ['Atajos: M=ordenar por memoria, P=CPU, k=matar proceso','top -b es útil para pipes y redirecciones','htop es una alternativa más amigable'],
  ['linux-htop','linux-ps','linux-uptime'],
  [{q:'¿top o htop?',a:'htop es más visual y fácil de usar. top está preinstalado en casi todos los sistemas.'}]);

add('linux-htop','htop','Visor interactivo de procesos mejorado.',
  'El comando <code>htop</code> es una alternativa interactiva y visual a top, con colores, ratón soporte y más información.',
  'htop [opciones]',
  [{flag:'-d N',description:'Retraso de actualización (décimas de segundo)'},{flag:'-p PID',description:'Monitorea PID específicos'},{flag:'-u USER',description:'Filtra por usuario'},{flag:'-t',description:'Modo árbol'}],
  [{desc:'Ejecutar htop',cmd:'htop'},{desc:'Modo árbol',cmd:'htop -t'},{desc:'Filtrar por usuario',cmd:'htop -u www-data'}],
  [{desc:'Monitorear un solo proceso',cmd:'htop -p $(pgrep nginx)'},{desc:'Salida sin formato',cmd:'htop -d 10 -t --no-color | head -50'}],
  [{error:'htop: command not found',solution:'Instala con: sudo apt install htop (Ubuntu) o sudo yum install htop (CentOS)'}],
  ['Usa F5 para árbol, F6 para ordenar, F9 para matar','Click izquierdo para seleccionar, derecho para menú','htop es más intuitivo que top'],
  ['linux-top','linux-ps','linux-pgrep'],
  [{q:'¿Cómo instalar htop?',a:'sudo apt install htop (Ubuntu/Debian), sudo yum install htop (CentOS/RHEL), brew install htop (macOS).'}]);

add('linux-pidof','pidof','Encuentra el PID de un proceso por nombre.',
  'El comando <code>pidof</code> muestra los IDs de proceso (PID) de procesos que coinciden con un nombre dado.',
  'pidof [opciones] programa',
  [{flag:'-s',description:'Modo silencioso (solo un PID)'},{flag:'-x',description:'Incluye argumentos del shell'},{flag:'-o PID',description:'Excluye un PID específico'}],
  [{desc:'PID de nginx',cmd:'pidof nginx'},{desc:'PID silencioso (uno solo)',cmd:'pidof -s nginx'},{desc:'Excluir PID específico',cmd:'pidof -o $$ nginx  # excluye el proceso actual'}],
  [{desc:'Matar todos los procesos de un servicio',cmd:'kill $(pidof nginx)'},{desc:'Verificar si un proceso está corriendo',cmd:'pidof -s nginx > /dev/null && echo "Running" || echo "Stopped"'}],
  [{error:'pidof: no se encontró',solution:'El proceso no está ejecutándose.'}],
  ['pidof es más rápido que pgrep para nombres exactos','Combina con kill para controlar procesos','Usa -s si solo necesitas un PID'],
  ['linux-pgrep','linux-kill','linux-ps'],
  [{q:'¿pidof o pgrep?',a:'pidof busca por nombre exacto. pgrep acepta patrones regex y es más flexible.'}]);

add('linux-pgrep','pgrep','Busca PID de procesos por patrón.',
  'El comando <code>pgrep</code> busca procesos por nombre o atributos y muestra sus PIDs. Más flexible que pidof.',
  'pgrep [opciones] patrón',
  [{flag:'-l',description:'Muestra el PID y el nombre'},{flag:'-a',description:'Muestra PID y línea de comando completa'},{flag:'-u USER',description:'Filtra por usuario propietario'},{flag:'-f',description:'Busca en la línea completa de comandos'},{flag:'-d DELIM',description:'Delimitador entre PIDs'}],
  [{desc:'PID de nginx',cmd:'pgrep nginx'},{desc:'PID con nombre',cmd:'pgrep -l nginx'},{desc:'PID completo',cmd:'pgrep -a nginx'},{desc:'Procesos de un usuario',cmd:'pgrep -u www-data'}],
  [{desc:'Procesos con args específicas',cmd:'pgrep -f "python.*servidor.py"'},{desc:'Matar procesos encontrados',cmd:'pkill -f "python.*servidor.py"'}],
  [{error:'pgrep: no match',solution:'No hay procesos que coincidan con el patrón.'}],
  ['pgrep usa regex por defecto','Combina con pkill para matar procesos encontrados','Usa -f para buscar en argumentos completos'],
  ['linux-pkill','linux-pidof','linux-kill'],
  [{q:'¿pgrep o pidof?',a:'pgrep acepta regex y busca en más campos. pidof es más simple y rápido para nombres exactos.'}]);

add('linux-kill','kill','Envía señales a procesos.',
  'El comando <code>kill</code> envía señales a procesos. Se usa para terminar, pausar o controlar procesos.',
  'kill [señal] PID...',
  [{flag:'-9 (SIGKILL)',description:'Termina forzadamente el proceso'},{flag:'-15 (SIGTERM)',description:'Termina el proceso elegantemente (por defecto)'},{flag:'-1 (SIGHUP)',description:'Reinicia el proceso'},{flag:'-2 (SIGINT)',description:'Interrumpe (como Ctrl+C)'},{flag:'-18 (SIGCONT)',description:'Continúa un proceso pausado'},{flag:'-19 (SIGSTOP)',description:'Pausa el proceso'}],
  [{desc:'Terminar proceso',cmd:'kill 1234'},{desc:'Matar forzadamente',cmd:'kill -9 1234'},{desc:'Reiniciar proceso',cmd:'kill -HUP 1234'},{desc:'Terminar por nombre',cmd:'killall nginx'}],
  [{desc:'Terminar todos los procesos de un usuario',cmd:'kill -9 -u juan'},{desc:'Matar procesos zombie',cmd:'kill -9 $(ps aux | awk "/Z/{print \\$2}")'}],
  [{error:'kill: (1234) - Operation not permitted',solution:'Necesitas ser propietario del proceso o usar sudo.'},{error:'kill: (1234) - No such process',solution:'El proceso ya terminó o el PID no existe.'}],
  ['Intenta SIGTERM antes de SIGKILL','kill -9 es el último recurso','kill -0 PID verifica si un proceso está activo'],
  ['linux-killall','linux-pkill','linux-ps'],
  [{q:'¿kill -9 o kill -15?',a:'-15 (SIGTERM) permite limpieza优雅. -9 (SIGKILL) termina inmediatamente sin limpieza.'}]);

add('linux-killall','killall','Termina procesos por nombre.',
  'El comando <code>killall</code> termina todos los procesos que coinciden con un nombre dado.',
  'killall [opciones] nombre',
  [{flag:'-9',description:'Termina forzadamente'},{flag:'-u USER',description:'Solo procesos de un usuario'},{flag:'-i',description:'Pide confirmación para cada proceso'},{flag:'-w',description:'Espera a que terminen'}],
  [{desc:'Matar todos los nginx',cmd:'killall nginx'},{desc:'Matar forzadamente',cmd:'killall -9 chrome'},{desc:'Con confirmación',cmd:'killall -i python'}],
  [{desc:'Matar procesos de otro usuario',cmd:'sudo killall -u juan firefox'},{desc:'Matar y esperar',cmd:'killall -w nginx'}],
  [{error:'killall: no process found',solution:'No hay procesos con ese nombre.'}],
  ['killall -i es más seguro que killall directo','killall usa el nombre exacto del proceso','kill -9 es un último recurso'],
  ['linux-pkill','linux-kill','linux-killall5'],
  [{q:'¿killall o pkill?',a:'killall busca por nombre exacto. pkill acepta patrones regex y es más flexible.'}]);

add('linux-pkill','pkill','Termina procesos por patrón.',
  'El comando <code>pkill</code> envía una señal a procesos que coinciden con un patrón. Más flexible que killall.',
  'pkill [opciones] patrón',
  [{flag:'-9',description:'Termina forzadamente'},{flag:'-u USER',description:'Filtra por usuario'},{flag:'-f',description:'Busca en la línea completa de comandos'},{flag:'-l',description:'Muestra nombre del proceso'}],
  [{desc:'Matar por nombre',cmd:'pkill nginx'},{desc:'Matar forzadamente por args',cmd:'pkill -9 -f "python.*server"'},{desc:'Matar de un usuario',cmd:'pkill -u juan chrome'}],
  [{desc:'Matar todos los procesos de un usuario',cmd:'pkill -9 -u juan'},{desc:'Ver qué va a matar',cmd:'pgrep -a nginx | head'}],
  [{error:'pkill: no match found',solution:'No hay procesos que coincidan con el patrón.'}],
  ['pkill es más flexible que killall','Combina con pgrep para ver qué vas a matar','Usa -f para buscar en argumentos completos'],
  ['linux-killall','linux-pgrep','linux-kill'],
  [{q:'¿pkill o killall?',a:'pkill acepta regex y busca en args. killall es más simple para nombres exactos.'}]);

add('linux-jobs','jobs','Lista los procesos de fondo del shell.',
  'El comando <code>jobs</code> muestra los procesos que están ejecutándose en segundo plano o pausados en el shell actual.',
  'jobs [opciones]',
  [{flag:'-l',description:'Muestra el PID junto con el job number'},{flag:'-p',description:'Muestra solo los PIDs'}],
  [{desc:'Ver trabajos en fondo',cmd:'jobs'},{desc:'Ver con PID',cmd:'jobs -l'},{desc:'Solo PIDs',cmd:'jobs -p'}],
  [{desc:'Enviar a segundo plano y recuperar',cmd:'sleep 100 &\\njobs\\nfg %1'}],
  [{error:'jobs: no hay trabajos',solution:'No hay procesos de fondo en el shell actual.'}],
  ['jobs es específico del shell actual','Usa & para ejecutar en segundo plano','fg %n para traer al primer plano, bg %n para fondo'],
  ['linux-fg','linux-bg','linux-nohup'],
  [{q:'¿Cómo controlar procesos en background?',a:'& envía a bg, fg %n trae al frente, Ctrl+Z pausa, bg %n reanuda en background.'}]);

add('linux-nice','nice','Ejecuta un comando con prioridad modificada.',
  'El comando <code>nice</code> ejecuta un programa con una prioridad de CPU ajustada. Valores negativos requieren root.',
  'nice [opciones] [comando]',
  [{flag:'-n NIVIO',description:'Ajusta la prioridad (-20 a 19, menor = más prioridad)'},{flag:'--adjustment=N',description:'Equivalente a -n N'}],
  [{desc:'Ejecutar con prioridad baja',cmd:'nice -n 10 tar czvf backup.tar.gz /home/'},{desc:'Ejecutar con prioridad máxima',cmd:'sudo nice -n -20 proceso_critico'},{desc:'Ver prioridad actual',cmd:'nice -n 0 echo "Prioridad por defecto"'}],
  [{desc:'Priorizar backup sobre otras tareas',cmd:'nice -n 15 rsync -av /src/ /dst/'}],
  [{error:'nice: cannot set priority: Permission denied',solution:'Valores negativos requieren root. Usa valores positivos o sudo.'}],
  ['Valores negativos (-20 a -1) requieren root','0 es la prioridad por defecto','19 es la prioridad más baja'],
  ['linux-renice','linux-top','linux-ps'],
  [{q:'¿Cómo cambiar prioridad de un proceso en ejecución?',a:'Usa renice: renice -n 5 -p PID'}]);

// ==========================================
// 51-60: Servicios
// ==========================================
add('linux-systemctl','systemctl','Controla servicios y unidades de systemd.',
  'El comando <code>systemctl</code> es la herramienta principal para gestionar servicios, mount points, dispositivos y más con systemd.',
  'systemctl [comando] [unidad]',
  [{flag:'start',description:'Inicia un servicio'},{flag:'stop',description:'Detiene un servicio'},{flag:'restart',description:'Reinicia un servicio'},{flag:'reload',description:'Recarga configuración sin reiniciar'},{flag:'status',description:'Muestra el estado actual'},{flag:'enable',description:'Habilita inicio automático'},{flag:'disable',description:'Deshabilita inicio automático'},{flag:'is-active',description:'Verifica si está activo'},{flag:'list-units',description:'Lista todas las unidades'}],
  [{desc:'Ver estado de nginx',cmd:'systemctl status nginx'},{desc:'Iniciar servicio',cmd:'sudo systemctl start nginx'},{desc:'Detener servicio',cmd:'sudo systemctl stop nginx'},{desc:'Reiniciar servicio',cmd:'sudo systemctl restart nginx'}],
  [{desc:'Habilitar para iniciar con el sistema',cmd:'sudo systemctl enable nginx'},{desc:'Verificar si está activo',cmd:'systemctl is-active nginx'},{desc:'Listar servicios fallidos',cmd:'systemctl --failed'}],
  [{error:'Failed to start: Unit not found',solution:'El servicio no existe. Verifica: systemctl list-unit-files | grep nombre'},{error:'Access denied',solution:'Necesitas sudo para controlar servicios.'}],
  ['systemctl start/stop no persiste tras reinicio, usa enable','systemctl status muestra logs recientes','systemctl list-units --type=service lista todos los servicios'],
  ['linux-service','linux-journalctl','linux-dmesg'],
  [{q:'¿systemctl o service?',a:'systemctl es la herramienta moderna (systemd). service es para SystemV init, la forma legacy.'}]);

add('linux-service','service','Ejecuta scripts de init del sistema.',
  'El comando <code>service</code>提供了兼容ibilidad con SystemV init para gestionar servicios. Es la forma legacy, reemplazada por systemctl.',
  'service nombre_servicio comando',
  [{flag:'start',description:'Inicia el servicio'},{flag:'stop',description:'Detiene el servicio'},{flag:'restart',description:'Reinicia el servicio'},{flag:'status',description:'Muestra el estado'}],
  [{desc:'Iniciar servicio',cmd:'sudo service nginx start'},{desc:'Detener servicio',cmd:'sudo service nginx stop'},{desc:'Reiniciar',cmd:'sudo service nginx restart'},{desc:'Ver estado',cmd:'service nginx status'}],
  [{desc:'Listar servicios disponibles',cmd:'service --status-all'},{desc:'Reiniciar todos los servicios',cmd:'for s in $(service --status-all | awk "{print \\$2}"); do sudo service $s restart; done'}],
  [{error:'service: unrecognized command',solution:'Usa systemctl en su lugar (sistemas con systemd).'}],
  ['service es legacy, usa systemctl si está disponible','service --status-all lista servicios','En Docker, service no suele estar disponible'],
  ['linux-systemctl','linux-chkconfig','linux-update-rc.d'],
  [{q:'¿service o systemctl?',a:'systemctl es la forma moderna (systemd). service es para compatibilidad con sistemas antiguos.'}]);

add('linux-journalctl','journalctl','Consulta el journal de systemd.',
  'El comando <code>journalctl</code> accede al journal centralizado de systemd para consultar logs de servicios, kernel y más.',
  'journalctl [opciones]',
  [{flag:'-u SERVICIO',description:'Filtra por servicio'},{flag:'-f',description:'Sigue los logs en tiempo real'},{flag:'-n N',description:'Muestra las últimas N líneas'},{flag:'--since FECHA',description:'Logs desde una fecha'},{flag:'--priority',description:'Filtra por nivel (emerg, alert, crit, err, warning, notice, info, debug)'},{flag:'-p err',description:'Solo errores'},{flag:'-b',description:'Logs del último boot'}],
  [{desc:'Últimas 50 líneas de syslog',cmd:'journalctl -n 50'},{desc:'Seguir logs de nginx',cmd:'journalctl -u nginx -f'},{desc:'Logs de errores',cmd:'journalctl -p err'},{desc:'Logs desde una fecha',cmd:'journalctl --since "2025-01-01"'}],
  [{desc:'Logs del kernel',cmd:'journalctl -k'},{desc:'Logs de un servicio con timestamps',cmd:'journalctl -u docker --since today'},{desc:'Exportar logs',cmd:'journalctl -u nginx --since "1 hour ago" > nginx_logs.txt'}],
  [{error:'journalctl: no entries',solution:'No hay logs para ese filtro. Verifica el servicio o la fecha.'}],
  ['journalctl -f es como tail -f pero para systemd','journalctl -u es la forma más común de ver logs de servicio','journalctl --boot -1 muestra logs del boot anterior'],
  ['linux-dmesg','linux-systemctl','linux-syslog'],
  [{q:'¿journalctl o /var/log?',a:'journalctl es el método moderno con systemd. /var/log es la ubicación tradicional para logs en texto plano.'}]);

add('linux-dmesg','dmesg','Muestra mensajes del kernel.',
  'El comando <code>dmesg</code> (diagnostic message) imprime el búfer de mensajes del kernel, útil para diagnosticar hardware y problemas del sistema.',
  'dmesg [opciones]',
  [{flag:'-T',description:'Muestra timestamps legibles'},{flag:'-w',description:'Sigue nuevos mensajes (como tail -f)'},{flag:'-l NIVEL',description:'Filtra por nivel (err, warn, info, etc.)'},{flag:'-e',description:'Muestra timestamps con datetime'}],
  [{desc:'Ver mensajes del kernel',cmd:'dmesg'},{desc:'Con timestamps legibles',cmd:'dmesg -T'},{desc:'Solo errores',cmd:'dmesg -l err,crit,alert,emerg'},{desc:'Seguir nuevos mensajes',cmd:'dmesg -wT'}],
  [{desc:'Ver info de hardware',cmd:'dmesg -T | grep -i "usb\\|disk\\|memory"'},{desc:'Ver errores de disco',cmd:'dmesg -T | grep -iE "error|fail|bad" | head -20'}],
  [{error:'dmesg: read kernel buffer failed: Operation not permitted',solution:'Necesitas sudo o ser root para acceder al kernel ring buffer.'}],
  ['dmesg -T es más legible con timestamps','dmesg -w es como tail -f para el kernel','Útil para diagnosticar problemas de hardware'],
  ['linux-journalctl','linux-klogd','linux-syslog'],
  [{q:'¿dmesg o journalctl -k?',a:'dmesg es la herramienta directa. journalctl -k también muestra logs del kernel con más filtros.'}]);

add('linux-uptime','uptime','Muestra cuánto tiempo lleva encendido el sistema.',
  'El comando <code>uptime</code> muestra la hora actual, tiempo encendido, usuarios conectados y carga promedio.',
  'uptime [opciones]',
  [{flag:'-s',description:'Muestra la hora de encendido'},{flag:'-p',description:'Muestra uptime en formato legible'}],
  [{desc:'Ver uptime',cmd:'uptime'},{desc:'Hora de encendido',cmd:'uptime -s'},{desc:'Formato legible',cmd:'uptime -p'}],
  [{desc:'Ver uptime y guardar en log',cmd:'echo "$(date): $(uptime -p)" >> uptime.log'},{desc:'Verificar si el sistema lleva mucho tiempo',cmd:'test $(awk "{print int(\\$1/86400)}" /proc/uptime) -gt 30 && echo "Reinicia el server"'}],
  [{error:'uptime: no se ejecuta',solution:'uptime debería estar en todos los sistemas Linux.'}],
  ['Los 3 números son las cargas promedio (1, 5, 15 min)','Carga > num CPUs indica sobrecarga','uptime -s es útil para planificar reinicios'],
  ['linux-top','linux-w','linux-who'],
  [{q:'¿Qué significan los números de carga?',a:'Son promedios de procesos en cola (1, 5, 15 min). Si el número supera las CPUs, el sistema está sobrecargado.'}]);

add('linux-hostnamectl','hostnamectl','Consulta y cambia el nombre del sistema.',
  'El comando <code>hostnamectl</code> gestiona el hostname del sistema con systemd.',
  'hostnamectl [opciones] [nuevo_hostname]',
  [{flag:'set-hostname',description:'Establece el hostname'},{flag:'status',description:'Muestra el estado actual'},{flag:'--static',description:'Hostname estático'},{flag:'--pretty',description:'Hostname legible'}],
  [{desc:'Ver hostname',cmd:'hostnamectl status'},{desc:'Cambiar hostname',cmd:'sudo hostnamectl set-hostname mi-servidor'},{desc:'Hostname solo el estático',cmd:'hostnamectl --static'}],
  [{desc:'Verificar hostname',cmd:'hostnamectl | grep "hostname"'}],
  [{error:'Failed to set hostname: Access denied',solution:'Necesitas sudo para cambiar el hostname.'}],
  ['hostnamectl es la forma systemd de gestionar hostname','El cambio requiere reiniciar la sesión o el sistema','hostname es una alternativa rápida para verlo'],
  ['linux-timedatectl','linux-systemctl','linux-ip'],
  [{q:'¿Cómo cambiar el hostname?',a:'sudo hostnamectl set-hostname nuevo-nombre. Verifica con hostnamectl status.'}]);

add('linux-timedatectl','timedatectl','Consulta y configura la hora del sistema.',
  'El comando <code>timedatectl</code> gestiona la configuración de hora, zona horaria y NTP con systemd.',
  'timedatectl [opciones]',
  [{flag:'set-timezone ZONA',description:'Establece la zona horaria'},{flag:'set-ntp true|false',description:'Habilita/deshabilita NTP'},{flag:'set-time FECHA',description:'Establece la fecha/hora manualmente'}],
  [{desc:'Ver configuración de hora',cmd:'timedatectl'},{desc:'Zonas horarias disponibles',cmd:'timedatectl list-timezones'},{desc:'Cambiar zona horaria',cmd:'sudo timedatectl set-timezone America/Mexico_City'},{desc:'Habilitar NTP',cmd:'sudo timedatectl set-ntp true'}],
  [{desc:'Configurar zona horaria en España',cmd:'sudo timedatectl set-timezone Europe/Madrid'},{desc:'Verificar sincronización NTP',cmd:'timedatectl status | grep -i ntp'}],
  [{error:'Failed to set timezone: No such file',solution:'Verifica el nombre exacto de la zona: timedatectl list-timezones | grep pais'}],
  ['timedatectl es la herramienta systemd para hora','Siempre usa NTP para mantener la hora precisa','La zona horaria afecta logs y scripts'],
  ['linux-chronyd','linux-ntpdate','linux-date'],
  [{q:'¿Cómo sincronizar la hora?',a:'sudo timedatectl set-ntp true habilita NTP. Usa chrony o ntpd para sincronización continua.'}]);

add('linux-loginctl','loginctl','Gestiona sesiones de usuario y dispositivos.',
  'El comando <code>loginctl</code> controla systemd-logind para gestionar sesiones de usuario, dispositivos y polkit.',
  'loginctl [comando]',
  [{flag:'list-sessions',description:'Lista sesiones activas'},{flag:'list-users',description:'Lista usuarios con sesiones'},{flag:'show-user USUARIO',description:'Muestra info de un usuario'},{flag:'terminate-session ID',description:'Termina una sesión'},{flag:'enable-linger USER',description:'Permite servicios sin sesión activa'}],
  [{desc:'Ver sesiones activas',cmd:'loginctl list-sessions'},{desc:'Ver usuarios conectados',cmd:'loginctl list-users'},{desc:'Info de un usuario',cmd:'loginctl show-user $USER'}],
  [{desc:'Habilitar linger para un usuario',cmd:'sudo loginctl enable-linger www-data'},{desc:'Termina sesión',cmd:'sudo loginctl terminate-session <session-id>'}],
  [{error:'loginctl: Unknown operation',solution:'Verifica la sintaxis con loginctl --help.'}],
  ['loginctl es la herramienta systemd para sesiones','enable-linger permite servicios sin sesión SSH','list-sessions es como who pero con más info'],
  ['linux-who','linux-w','linux-systemctl'],
  [{q:'¿Qué es linger?',a:'Permite que los servicios de un usuario se ejecuten aunque no tenga sesión activa. Esencial para servicios de usuario.'}]);

add('linux-reboot','reboot','Reinicia el sistema.',
  'El comando <code>reboot</code> reinicia el sistema. Requiere privilegios de root.',
  'reboot [opciones]',
  [{flag:'-f',description:'Fuerza el reinicio sin apagado limpio'},{flag:'-p',description:'Apaga en lugar de reiniciar'}],
  [{desc:'Reiniciar el sistema',cmd:'sudo reboot'},{desc:'Reiniciar inmediatamente',cmd:'sudo reboot -f'},{desc:'Programar reinicio en 5 min',cmd:'sudo shutdown -r +5 "Reinicio programado"'}],
  [{desc:'Reiniciar y forzar',cmd:'sudo reboot -f'}],
  [{error:'reboot: Permission denied',solution:'Necesitas sudo o ser root.'}],
  ['Siempre cierra aplicaciones antes de reiniciar','shutdown -r es más controlado que reboot','reboot -f es para emergencias'],
  ['linux-shutdown','linux-halt','linux-poweroff'],
  [{q:'¿reboot o shutdown -r?',a:'shutdown -r permite programar el reinicio y notificar usuarios. reboot es más directo.'}]);

add('linux-shutdown','shutdown','Apaga o reinicia el sistema programadamente.',
  'El comando <code>shutdown</code> apaga o reinicia el sistema de forma segura, permitiendo programar la hora y notificar a los usuarios.',
  'shutdown [opciones] tiempo [mensaje]',
  [{flag:'-r',description:'Reinicia después del apagado'},{flag:'-h',description:'Apaga (halt) el sistema'},{flag:'-c',description:'Cancela un shutdown programado'},{flag:'now',description:'Ejecuta inmediatamente'},{flag:'+N',description:'En N minutos'}],
  [{desc:'Apagar ahora',cmd:'sudo shutdown now'},{desc:'Reiniciar en 5 minutos',cmd:'sudo shutdown -r +5 "Mantenimiento"'},{desc:'Programar apagado a las 23:00',cmd:'sudo shutdown -h 23:00 "Apagado nocturno"'},{desc:'Cancelar shutdown',cmd:'sudo shutdown -c'}],
  [{desc:'Apagar en 10 minutos y notificar',cmd:'sudo shutdown +10 "El sistema se apagará en 10 minutos"'}],
  [{error:'shutdown: Need to be root',solution:'Necesitas sudo o ser root.'}],
  ['shutdown es más seguro que reboot para programar','Siempre notifica a usuarios con un mensaje','shutdown -c cancela un apagado programado'],
  ['linux-reboot','linux-halt','linux-poweroff'],
  [{q:'¿Cómo cancelar un apagado programado?',a:'sudo shutdown -c cancela cualquier apagado o reinicio programado.'}]);

// ==========================================
// 61-70: Compresión
// ==========================================
add('linux-tar','tar','Empaqueta y desempaqueta archivos.',
  'El comando <code>tar</code> (tape archive) es la herramienta estándar para crear y extraer archivos archivados, frecuentemente combinada con compresión gzip, bzip2 o xz.',
  'tar [opciones] archivo.tar [archivos...]',
  [{flag:'-c',description:'Crea un archivo'},{flag:'-x',description:'Extrae un archivo'},{flag:'-t',description:'Lista el contenido'},{flag:'-v',description:'Modo verbose'},{flag:'-f ARCHIVO',description:'Especifica el nombre del archivo'},{flag:'-z',description:'Usa gzip'},{flag:'-j',description:'Usa bzip2'},{flag:'-J',description:'Usa xz'},{flag:'-C DIR',description:'Cambia a directorio antes de operar'}],
  [{desc:'Crear archivo tar.gz',cmd:'tar -czvf backup.tar.gz directorio/'},{desc:'Extraer archivo tar.gz',cmd:'tar -xzvf backup.tar.gz'},{desc:'Listar contenido',cmd:'tar -tvf backup.tar.gz'},{desc:'Extraer en directorio específico',cmd:'tar -xzvf backup.tar.gz -C /destino/'}],
  [{desc:'Crear archivo tar.bz2',cmd:'tar -cjvf backup.tar.bz2 directorio/'},{desc:'Crear archivo tar.xz (mejor compresión)',cmd:'tar -cJf backup.tar.xz directorio/'},{desc:'Extraer solo archivos .txt',cmd:'tar -xzvf backup.tar.gz --include="*.txt"'},{desc:'Excluir archivos',cmd:'tar -czvf backup.tar.gz --exclude="*.log" directorio/'}],
  [{error:'tar: This does not look like a tar archive',solution:'Verifica la extensión o el tipo de compresión (-z, -j, -J).'}],
  ['tar -czvf es el comando más común para backups','La posición de -f es al final (tar -czvf archivo.tar.gz dir)','--exclude es útil para ignorar archivos'],
  ['linux-gzip','linux-bzip2','linux-xz'],
  [{q:'¿tar.gz, tar.bz2 o tar.xz?',a:'xz (.tar.xz) mejor compresión, gzip (.tar.gz) más rápido, bzip2 (.tar.bz2) balance entre ambos.'}]);

add('linux-gzip','gzip','Comprime archivos con algoritmo gzip.',
  'El comando <code>gzip</code> comprime archivos usando el algoritmo DEFLATE. Reemplaza el archivo original con la versión comprimida (.gz).',
  'gzip [opciones] archivo...',
  [{flag:'-k',description:'Mantiene el archivo original'},{flag:'-d',description:'Descomprime'},{flag:'-r',description:'Recursivo (directorios)'},{flag:'-9',description:'Máxima compresión'},{flag:'-1',description:'Compresión más rápida'},{flag:'-l',description:'Muestra información de compresión'}],
  [{desc:'Comprimir archivo',cmd:'gzip archivo.txt'},{desc:'Descomprimir',cmd:'gunzip archivo.txt.gz'},{desc:'Comprimir sin eliminar original',cmd:'gzip -k archivo.txt'},{desc:'Máxima compresión',cmd:'gzip -9 archivo.txt'}],
  [{desc:'Comprimir todos los .txt',cmd:'gzip *.txt'},{desc:'Ver ratio de compresión',cmd:'gzip -l archivo.txt.gz'},{desc:'Comprimir directorio',cmd:'gzip -r directorio/'}],
  [{error:'gzip: archivo: unknown suffix',solution:'gzip espera archivos .gz para descomprimir.'}],
  ['gzip por defecto elimina el original, usa -k para conservar','gzip -9 es más lento pero mejor compresión','El contenido de gzip se puede ver con zcat'],
  ['linux-gunzip','linux-zcat','linux-tar'],
  [{q:'¿gzip o xz?',a:'gzip es más rápido. xz ofrece mejor compresión pero es más lento.'}]);

add('linux-gunzip','gunzip','Descomprime archivos gzip.',
  'El comando <code>gunzip</code> descomprime archivos comprimidos con gzip. Equivalente a gzip -d.',
  'gunzip [opciones] archivo.gz...',
  [{flag:'-k',description:'Conserva el archivo .gz'},{flag:'-f',description:'Fuerza la descompresión'},{flag:'-v',description:'Verbose'}],
  [{desc:'Descomprimir archivo',cmd:'gunzip archivo.gz'},{desc:'Conservar el .gz',cmd:'gunzip -k archivo.gz'},{desc:'Descomprimir todos los .gz',cmd:'gunzip *.gz'}],
  [{desc:'Descomprimir y ver contenido',cmd:'zcat archivo.gz | less'}],
  [{error:'gunzip: archivo.gz: not in gzip format',solution:'El archivo no está comprimido con gzip.'}],
  ['gunzip es equivalente a gzip -d','zcat muestra contenido sin descomprimir','zgrep busca dentro de archivos gzip'],
  ['linux-gzip','linux-zcat','linux-zgrep'],
  [{q:'¿gunzip o gzip -d?',a:'Son exactamente equivalentes. gunzip es simplemente un alias.'}]);

add('linux-zip','zip','Empaqueta y comprime archivos en formato zip.',
  'El comando <code>zip</code> crea archivos zip, el formato más compatible entre sistemas operativos.',
  'zip [opciones] archivo.zip archivos...',
  [{flag:'-r',description:'Recursivo (directorios)'},{flag:'-e',description:'Pide contraseña'},{flag:'-q',description:'Modo silencioso'},{flag:'-9',description:'Máxima compresión'},{flag:'-u',description:'Actualiza el zip (solo archivos nuevos/modificados)'}],
  [{desc:'Crear zip',cmd:'zip archivos.zip file1.txt file2.txt'},{desc:'Crear zip recursivo',cmd:'zip -r backup.zip directorio/'},{desc:'Agregar archivos a zip existente',cmd:'zip agregar.zip nuevos_archivos.txt'}],
  [{desc:'Crear zip con contraseña',cmd:'zip -e secreto.zip archivos.txt'},{desc:'Actualizar zip',cmd:'zip -u backup.zip archivo_modificado.txt'}],
  [{error:'zip: command not found',solution:'Instala con: sudo apt install zip (Ubuntu) o sudo yum install zip (CentOS)'}],
  ['zip es el formato más compatible entre SO','Usa -e para proteger con contraseña','zip -u actualiza sin recrear el archivo'],
  ['linux-unzip','linux-7z','linux-tar'],
  [{q:'¿zip o tar.gz?',a:'zip es más compatible (Windows/Mac/Linux). tar.gz es más eficiente en Linux.'}]);

add('linux-unzip','unzip','Extrae archivos de un zip.',
  'El comando <code>unzip</code> extrae archivos de un archivo zip comprimido.',
  'unzip [opciones] archivo.zip',
  [{flag:'-l',description:'Lista el contenido sin extraer'},{flag:'-o',description:'Sobrescribe sin preguntar'},{flag:'-d DIR',description:'Extrae en directorio específico'},{flag:'-q',description:'Modo silencioso'},{flag:'-P PASS',description:'Contraseña'}],
  [{desc:'Extraer zip',cmd:'unzip archivo.zip'},{desc:'Listar contenido',cmd:'unzip -l archivo.zip'},{desc:'Extraer en directorio',cmd:'unzip -o archivo.zip -C /destino/'}],
  [{desc:'Extraer con contraseña',cmd:'unzip -P mi_password archivo.zip'},{desc:'Extraer y sobrescribir',cmd:'unzip -o -q archivo.zip'}],
  [{error:'unzip: command not found',solution:'Instala con: sudo apt install unzip'},{error:'End-of-central-directory signature not found',solution:'El archivo zip está corrupto o no es un zip válido.'}],
  ['unzip -l es útil para inspeccionar antes de extraer','Usa -o para evitar prompts de sobrescritura','unzip -d permite extraer en otro directorio'],
  ['linux-zip','linux-7z','linux-tar'],
  [{q:'¿Cómo extraer sin sobrescribir?',a:'Por defecto unzip pregunta. Usa -o para sobrescribir siempre o responde n a cada prompt.'}]);

add('linux-xz','xz','Comprime/descomprime archivos xz.',
  'El comando <code>xz</code> usa LZMA2 para lograr la mejor compresión. Es el estándar en kernels Linux modernos.',
  'xz [opciones] archivo...',
  [{flag:'-d',description:'Descomprime'},{flag:'-k',description:'Conserva el original'},{flag:'-9',description:'Máxima compresión'},{flag:'-T N',description:'Usa N hilos de compresión'},{flag:'-e',description:'Optimiza aún más la compresión'}],
  [{desc:'Comprimir archivo',cmd:'xz archivo.txt'},{desc:'Descomprimir',cmd:'xz -d archivo.xz'},{desc:'Máxima compresión',cmd:'xz -9e archivo.txt'},{desc:'Compresión multihilo',cmd:'xz -T 0 archivo.txt  # usa todos los cores'}],
  [{desc:'Comprimir y conservar original',cmd:'xz -k archivo.txt'},{desc:'Descomprimir todos los .xz',cmd:'xz -d *.xz'}],
  [{error:'xz: Unknown file format',solution:'El archivo no está comprimido con xz.'}],
  ['xz ofrece la mejor compresión entre las herramientas CLI','xz -9e es la máxima compresión pero más lenta','La mayoría de paquetes Linux usan xz para compresión'],
  ['linux-gzip','linux-bzip2','linux-lzma'],
  [{q:'¿xz o gzip?',a:'xz logra mejor compresión pero es más lento. gzip es más rápido. Para distribuir: xz. Para uso diario: gzip.'}]);

add('linux-bzip2','bzip2','Comprime archivos con bzip2.',
  'El comando <code>bzip2</code> ofrece buena compresión con el algoritmo Burrows-Wheeler.',
  'bzip2 [opciones] archivo...',
  [{flag:'-d',description:'Descomprime'},{flag:'-k',description:'Conserva el original'},{flag:'-9',description:'Máxima compresión'},{flag:'-f',description:'Fuerza'}],
  [{desc:'Comprimir',cmd:'bzip2 archivo.txt'},{desc:'Descomprimir',cmd:'bunzip2 archivo.bz2'},{desc:'Comprimir y conservar',cmd:'bzip2 -k archivo.txt'}],
  [{desc:'Máxima compresión',cmd:'bzip2 -9 archivo.txt'}],
  [{error:'bzip2: command not found',solution:'Instala con: sudo apt install bzip2'}],
  ['bzip2 es más lento que gzip pero mejor compresión','xz supera a bzip2 en ambos aspectos','bzip2 es menos común hoy en día'],
  ['linux-gzip','linux-xz','linux-tar'],
  [{q:'¿bzip2 o xz?',a:'xz supera a bzip2 en velocidad y compresión. bzip2 es legacy.'}]);

add('linux-7z','7z','Archivador 7-Zip con múltiples formatos.',
  'El comando <code>7z</code> soporta múltiples formatos de compresión incluyendo 7z, zip, tar, gzip y más.',
  '7z [comando] [opciones] archivo.7z [archivos...]',
  [{flag:'a',description:'Agregar al archivo'},{flag:'x',description:'Extraer'},{flag:'l',description:'Listar contenido'},{flag:'t',description:'Test de integridad'},{flag:'-pPASS',description:'Contraseña'},{flag:'-mhe=on',description:'Encripta nombres de archivo'}],
  [{desc:'Crear archivo 7z',cmd:'7z a archivos.7z file1.txt file2.txt'},{desc:'Extraer',cmd:'7z x archivos.7z'},{desc:'Listar contenido',cmd:'7z l archivos.7z'},{desc:'Crear zip',cmd:'7z a archivos.zip directorio/ -tzip'}],
  [{desc:'Crear 7z con contraseña',cmd:'7z a -p"mi_password" -mhe=on secreto.7z archivos/'},{desc:'Extraer en directorio',cmd:'7z x archivos.7z -o/destino/'}],
  [{error:'7z: command not found',solution:'Instala con: sudo apt install p7zip-full (Ubuntu) o sudo yum install p7zip (CentOS)'}],
  ['7z ofrece la mejor compresión actualmente','-mhe=on encripta también los nombres de archivo','7z soporta muchos formatos de entrada'],
  ['linux-zip','linux-unzip','linux-rar'],
  [{q:'¿7z o zip?',a:'7z ofrece mejor compresión pero zip es más compatible. Para distribuir: zip. Para almacenar: 7z.'}]);

add('linux-cpio','cpio','Copia archivos hacia y desde archivos archivados.',
  'El comando <code>cpio</code> (copy in/out) crea y extrae archivos archivados. Es usado internamente por el kernel para initramfs.',
  'cpio [opciones]',
  [{flag:'-o',description:'Crea un archivo archivado (output)'},{flag:'-i',description:'Extrae de un archivado (input)'},{flag:'-t',description:'Lista el contenido'},{flag:'-d',description:'Crea directorios según sea necesario'},{flag:'-v',description:'Verbose'}],
  [{desc:'Crear archivado desde find',cmd:'find . -name "*.txt" | cpio -ov > archivos.cpio'},{desc:'Extraer archivado',cmd:'cpio -idv < archivos.cpio'},{desc:'Listar contenido',cmd:'cpio -itv < archivos.cpio'}],
  [{desc:'Crear archivado de directorio',cmd:'find directorio/ -depth | cpio -o > backup.cpio'},{desc:'Extraer preservando permisos',cmd:'cpio -idpv < backup.cpio'}],
  [{error:'cpio: premature end of archive',solution:'El archivo cpio está corrupto o incompleto.'}],
  ['cpio es usado por el kernel para initramfs','cpio maneja mejor que tar los archivos con nombres raros','find | cpio es la forma típica de crear archivados'],
  ['linux-tar','linux-zip','linux-pax'],
  [{q:'¿cpio o tar?',a:'tar es más común y tiene mejor compresión integrada. cpio es usado internamente por el kernel.'}]);

add('linux-ar','ar','Crea y gestiona archivos archivados (libraries estáticas).',
  'El comando <code>ar</code> crea, modifica y extrae de archivos ar. Se usa principalmente para crear bibliotecas estáticas y paquetes .deb.',
  'ar [opciones] archivo.a [miembros...]',
  [{flag:'r',description:'Inserta archivos en el archivado'},{flag:'d',description:'Elimina archivos'},{flag:'t',description:'Lista el contenido'},{flag:'x',description:'Extrae archivos'},{flag:'v',description:'Verbose'}],
  [{desc:'Crear biblioteca estática',cmd:'ar rcs libmiapp.a obj1.o obj2.o obj3.o'},{desc:'Listar contenido',cmd:'ar t libmiapp.a'},{desc:'Extraer objetos',cmd:'ar x libmiapp.a'}],
  [{desc:'Actualizar miembro de la lib',cmd:'ar rcs libmiapp.a obj4.o'},{desc:'Eliminar miembro',cmd:'ar d libmiapp.a obj3.o'}],
  [{error:'ar: no archive name specified',solution:'Especifica el nombre del archivo archivado.'}],
  ['ar se usa para crear .a (bibliotecas estáticas) y .deb','ar rcs es el comando más común para crear libs','ar t lista el contenido sin extraer'],
  ['linux-nm','linux-gcc','linux-dpkg-deb'],
  [{q:'¿Para qué sirve ar?',a:'Crea y gestiona archivos archivados. En desarrollo se usa para bibliotecas estáticas (.a).'}]);

// ==========================================
// 71-80: Networking
// ==========================================
add('linux-curl','curl','Transfiere datos desde o hacia un servidor con múltiples protocolos.',
  'El comando <code>curl</code> (Client URL) es la herramienta estándar para transferir datos vía HTTP, FTP, SCP, y muchos más protocolos. Es esencial para APIs, descargas y testing.',
  'curl [opciones] URL',
  [{flag:'-o FILE',description:'Guarda la salida en un archivo'},{flag:'-O',description:'Guarda con el nombre remoto'},{flag:'-L',description:'Sigue redirecciones'},{flag:'-I',description:'Solo muestra cabeceras (HEAD)'},{flag:'-X METHOD',description:'Método HTTP (GET, POST, PUT, DELETE)'},{flag:'-d DATA',description:'Envía datos POST'},{flag:'-H "Header: value"',description:'Agrega cabecera HTTP'},{flag:'-u user:pass',description:'Autenticación básica'},{flag:'-s',description:'Modo silencioso'},{flag:'-S',description:'Muestra errores en modo silencioso'}],
  [{desc:'Descargar archivo',cmd:'curl -O https://ejemplo.com/archivo.zip'},{desc:'Ver cabeceras',cmd:'curl -I https://ejemplo.com'},{desc:'POST con JSON',cmd:'curl -X POST -H "Content-Type: application/json" -d \'{"key":"val"}\' https://api.ejemplo.com'},{desc:'Seguir redirecciones',cmd:'curl -L -o archivo.zip https://ejemplo.com/descarga'}],
  [{desc:'Autenticación básica',cmd:'curl -u usuario:contraseña https://api.ejemplo.com/datos'},{desc:'Subir archivo',cmd:'curl -F "file=@archivo.txt" https://ejemplo.com/upload'},{desc:'Descargar con progreso',cmd:'curl -# -O https://ejemplo.com/archivo-grande.iso'}],
  [{error:'curl: (60) SSL certificate problem',solution:'Usa -k para ignorar certificados (no recomendado en producción) o instala certificados CA.'},{error:'curl: (7) Failed to connect',solution:'Verifica la URL, el puerto y tu conexión a internet.'}],
  ['Usa -L siempre que haya redirecciones','Combina -sS para scripts (silencioso pero muestra errores)','curl -I es rápido para verificar si un sitio está online'],
  ['linux-wget','linux-ssh','linux-httpie'],
  [{q:'¿curl o wget?',a:'curl es más versátil (más protocolos, mejor para APIs). wget es mejor para descargas recursivas.'}]);

add('linux-wget','wget','Descarga archivos desde la web de forma no interactiva.',
  'El comando <code>wget</code> descarga archivos vía HTTP, HTTPS y FTP. Soporta descargas recursivas, reconexión automática y background.',
  'wget [opciones] URL',
  [{flag:'-O FILE',description:'Guarda con nombre específico'},{flag:'-c',description:'Continúa descarga interrumpida'},{flag:'-r',description:'Descarga recursiva'},{flag:'-np',description:'No sube al directorio padre (recursivo)'},{flag:'-b',description:'Ejecuta en background'},{flag:'-q',description:'Modo silencioso'},{flag:'--limit-rate',description:'Limita velocidad de descarga'}],
  [{desc:'Descargar archivo',cmd:'wget https://ejemplo.com/archivo.zip'},{desc:'Guardar con nombre',cmd:'wget -O copia.zip https://ejemplo.com/archivo.zip'},{desc:'Continuar descarga',cmd:'wget -c https://ejemplo.com/archivo-grande.iso'},{desc:'Descargar en background',cmd:'wget -b https://ejemplo.com/archivo.zip'}],
  [{desc:'Descarga recursiva del sitio',cmd:'wget -r -np -l 2 https://docs.ejemplo.com'},{desc:'Limitar velocidad',cmd:'wget --limit-rate=200k https://ejemplo.com/archivo.zip'}],
  [{error:'wget: unable to resolve host',solution:'Verifica conexión DNS e internet.'},{error:'wget: (20) Range not satisfiable',solution:'La descarga ya está completa o el servidor no soporta rangos.'}],
  ['wget -c es útil para descargas grandes interrumpidas','wget -r para mirrors locales de documentación','wget -b para no bloquear la terminal'],
  ['linux-curl','linux-aria2','linux-rsync'],
  [{q:'¿wget o curl para descargas?',a:'wget es más simple para descargas directas y soporta reconexión automática. curl es más flexible para APIs.'}]);

add('linux-ssh','ssh','Conexión segura remota a través de Shell Seguro.',
  'El comando <code>ssh</code> (Secure Shell) permite ejecutar comandos o acceder a un shell en un host remoto de forma encriptada.',
  'ssh [opciones] usuario@host [comando]',
  [{flag:'-p PORT',description:'Puerto personalizado'},{flag:'-i KEY',description:'Archivo de clave privada'},{flag:'-L',description:'Túnel local (port forwarding)'},{flag:'-R',description:'Túnel remoto'},{flag:'-X',description:'Habilita X11 forwarding'},{flag:'-N',description:'No ejecuta comandos remotos'},{flag:'-f',description:'Pasa a background después de autenticar'}],
  [{desc:'Conectar a host remoto',cmd:'ssh usuario@192.168.1.100'},{desc:'Ejecutar comando remoto',cmd:'ssh usuario@host "ls -la /var/log"'},
   {desc:'Conectar con clave',cmd:'ssh -i ~/.ssh/mi_clave.pem usuario@host'},{desc:'Conectar por puerto',cmd:'ssh -p 2222 usuario@host'}],
  [{desc:'Túnel local (acceder a servicio remoto vía localhost)',cmd:'ssh -L 8080:localhost:80 usuario@servidor'},{desc:'Ejecutar en background',cmd:'ssh -f -N -L 3306:localhost:3306 usuario@db-server'},{desc:'Copiar con scp después',cmd:'ssh usuario@host "tar czf - /data" > backup.tar.gz'}],
  [{error:'ssh: connect to host: Connection refused',solution:'El servicio SSH no está corriendo o el puerto es incorrecto.'},{error:'Permission denied (publickey)',solution:'Verifica permisos de la clave SSH (~/.ssh/ debe ser 700, clave 600).'},{error:'Host key verification failed',solution:'Elimina la clave vieja en ~/.ssh/known_hosts o usa ssh-keyscan.'}],
  ['Usa claves SSH en vez de contraseñas','Configura ~/.ssh/config para hosts frecuentes','ssh -L es esencial para acceder a bases de datos remotas'],
  ['linux-scp','linux-sftp','linux-ssh-keygen'],
  [{q:'¿Cómo configurar login sin contraseña?',a:'ssh-keygen -t ed25519, luego ssh-copy-id usuario@host para copiar la clave pública.'}]);

add('linux-ssh-keygen','ssh-keygen','Genera y gestiona claves de autenticación SSH.',
  'El comando <code>ssh-keygen</code> crea, gestiona y convierte claves de autenticación SSH. Es el primer paso para configurar acceso sin contraseña.',
  'ssh-keygen [opciones]',
  [{flag:'-t TYPE',description:'Tipo de clave: ed25519, rsa, ecdsa'},{flag:'-b BITS',description:'Tamaño de la clave (RSA: 4096)'},{flag:'-f FILE',description:'Archivo de salida'},{flag:'-N PASSPHRASE',description:'Frase de paso (vacía = sin passphrase)'},{flag:'-C "comment"',description:'Comentario (usualmente el email)'}],
  [{desc:'Generar clave Ed25519',cmd:'ssh-keygen -t ed25519 -C "tu@email.com"'},{desc:'Generar clave RSA 4096',cmd:'ssh-keygen -t rsa -b 4096 -C "tu@email.com"'},{desc:'Generar sin passphrase',cmd:'ssh-keygen -t ed25519 -N "" -f ~/.ssh/id_ed25519'},{desc:'Ver clave pública',cmd:'cat ~/.ssh/id_ed25519.pub'}],
  [{desc:'Cambiar passphrase',cmd:'ssh-keygen -p -f ~/.ssh/id_ed25519'},{desc:'Convertir formato',cmd:'ssh-keygen -i -f ~/.ssh/id_ed25519.pub'}],
  [{error:'ssh-keygen: already exists',solution:'Usa -f para especificar otra ruta o elimina la clave existente.'}],
  ['Ed25519 es recomendado sobre RSA por seguridad y rendimiento','Siempre usa passphrase para claves personales','Nunca compartas la clave privada (~/.ssh/id_*)'],
  ['linux-ssh','linux-ssh-copy-id','linux-gpg'],
  [{q:'¿Qué clave generar?',a:'Ed25519 es la más segura y rápida actualmente. RSA 4096 es alternativa si necesitas compatibilidad.'}]);

add('linux-ssh-copy-id','ssh-copy-id','Copia la clave pública SSH al host remoto.',
  'El comando <code>ssh-copy-id</code> instala tu clave pública en el servidor remoto, permitiendo login sin contraseña.',
  'ssh-copy-id [opciones] usuario@host',
  [{flag:'-i KEY',description:'Especifica la clave a copiar'},{flag:'-p PORT',description:'Puerto SSH personalizado'}],
  [{desc:'Copiar clave al servidor',cmd:'ssh-copy-id usuario@192.168.1.100'},{desc:'Copiar clave específica',cmd:'ssh-copy-id -i ~/.ssh/id_ed25519.pub usuario@host'},{desc:'Copiar por puerto',cmd:'ssh-copy-id -p 2222 usuario@host'}],
  [{desc:'Verificar funcionando',cmd:'ssh usuario@host "echo OK"'}],
  [{error:'ssh-copy-id: key not found',solution:'Genera una clave primero con ssh-keygen.'},{error:'Permission denied',solution:'Puede que necesites usar la contraseña la primera vez.'}],
  ['Es el paso obligatorio después de ssh-keygen','Verifica con ssh después de copiar','Funciona tanto con usuarios normales como con root'],
  ['linux-ssh','linux-ssh-keygen','linux-scp'],
  [{q:'¿Cómo funciona sin contraseña?',a:'El servidor compara la clave pública con tu privada. Si coinciden, te autentica sin pedir contraseña.'}]);

add('linux-scp','scp','Copia archivos entre host local y remoto de forma segura.',
  'El comando <code>scp</code> (Secure Copy Protocol) copia archivos entre máquinas usando el protocolo SSH.',
  'scp [opciones] origen destino',
  [{flag:'-r',description:'Copia recursiva (directorios)'},{flag:'-P PORT',description:'Puerto personalizado (mayúscula)'},{flag:'-i KEY',description:'Archivo de clave SSH'},{flag:'-C',description:'Compresión durante la transferencia'}],
  [{desc:'Copiar archivo al servidor',cmd:'scp archivo.txt usuario@host:/remoto/'},{desc:'Copiar del servidor',cmd:'scp usuario@host:/remoto/archivo.txt ./local/'},{desc:'Copiar directorio recursivo',cmd:'scp -r ./proyecto/ usuario@host:/var/www/'},{desc:'Por puerto personalizado',cmd:'scp -P 2222 archivo.txt usuario@host:/remoto/'}],
  [{desc:'Copiar entre dos servidores remotos',cmd:'scp -3 usuario1@host1:/file.txt usuario2@host2:/'},{desc:'Copiar con clave y compresión',cmd:'scp -i ~/.ssh/key.pem -C backup.tar.gz usuario@host:/backups/'}],
  [{error:'scp: No such file or directory',solution:'Verifica la ruta exacta en el host remoto.'},{error:'Permission denied',solution:'Verifica permisos y clave SSH.'}],
  ['scp está siendo reemplazado por rsync y sftp para usos avanzados','scp -r es esencial para copiar directorios completos','scp no muestra progreso por defecto, usa -v para ver progreso'],
  ['linux-sftp','linux-rsync','linux-ssh'],
  [{q:'¿scp o rsync?',a:'rsync es más eficiente (solo transfieren diferencias) y muestra progreso. scp es más simple para copias únicas.'}]);

add('linux-sftp','sftp','Protocolo de transferencia de archivos seguro sobre SSH.',
  'El comando <code>sftp</code> permite transferir archivos interactivamente vía SSH. Es una alternativa segura a FTP clásico.',
  'sftp [opciones] usuario@host',
  [{flag:'-P PORT',description:'Puerto personalizado'},{flag:'-i KEY',description:'Archivo de clave SSH'},{flag:'-b BATCHFILE',description:'Ejecuta comandos desde archivo batch'}],
  [{desc:'Conectar al servidor',cmd:'sftp usuario@192.168.1.100'},{desc:'Subir archivo',cmd:'sftp> put archivo.txt'},{desc:'Descargar archivo',cmd:'sftp> get archivo.txt'},{desc:'Descargar directorio',cmd:'sftp> get -r directorio/'}],
  [{desc:'Comando batch para subir varios',cmd:'sftp -b comandos.txt usuario@host  # donde comandos.txt tiene put/get'},{desc:'Ver contenido del servidor',cmd:'sftp> ls -la /var/www/'}],
  [{error:'sftp: Connection refused',solution:'El servidor SSH no acepta conexiones sftp. Verifica la configuración del servidor.'}],
  ['Comandos interactivos: put, get, ls, cd, lcd, pwd','lcd cambia directorio local, cd cambia remoto','sftp -b es útil para automatización'],
  ['linux-scp','linux-ftp','linux-ssh'],
  [{q:'¿sftp o scp?',a:'sftp permite navegación interactiva. scp es mejor para copias directas de un solo comando.'}]);

add('linux-ftp','ftp','Cliente FTP clásico para transferencia de archivos.',
  'El comando <code>ftp</code> es el cliente FTP estándar. Permite transferir archivos a servidores FTP anónimos o autenticados. Nota: el tráfico NO está encriptado.',
  'ftp [opciones] host',
  [{flag:'-i',description:'No pide confirmación para múltiples archivos'},{flag:'-n',description:'No auto-conecta al inicio'},{flag:'-v',description:'Modo verbose'}],
  [{desc:'Conectar a servidor FTP',cmd:'ftp ftp.ejemplo.com'},{desc:'Descargar archivo',cmd:'ftp> get archivo.txt'},{desc:'Subir archivo',cmd:'ftp> put archivo.txt'},{desc:'Modo pasivo',cmd:'ftp> passive'}],
  [{desc:'Descargar todos los .csv',cmd:'ftp> mget *.csv'},{desc:'Cambiar a modo binario',cmd:'ftp> binary'}],
  [{error:'ftp: connect: Connection refused',solution:'El servidor FTP no está corriendo o el puerto es incorrecto.'},{error:'530 Login incorrect',solution:'Credenciales incorrectas. Verifica usuario y contraseña.'}],
  ['ftp envía todo en texto plano (incluyendo contraseñas), usa sftp o scp en su lugar','Usa passive mode si estás detrás de un firewall','ftp es útil solo para descargas públicas anónimas'],
  ['linux-sftp','linux-curl','linux-lftp'],
  [{q:'¿ftp o sftp?',a:'sftp encripta todo el tráfico. ftp envía en texto plano. Usa sftp siempre que sea posible.'}]);

add('linux-ncftp','ncftp','Cliente FTP mejorado con más funcionalidades.',
  'El comando <code>ncftp</code> es un cliente FTP mejorado con soporte para bookmarks, autenticación automática, compresión y más.',
  'ncftp [opciones] [host]',
  [{flag:'-u USER',description:'Usuario FTP'},{flag:'-p PASS',description:'Contraseña FTP'},{flag:'-P PORT',description:'Puerto FTP'},{flag:'-R',description:'Modo recursivo'}],
  [{desc:'Conectar a servidor',cmd:'ncftp ftp.ejemplo.com'},{desc:'Conectar con credenciales',cmd:'ncftp -u usuario -p pass ftp.ejemplo.com'},{desc:'Descargar archivo',cmd:'ncftp> get archivo.txt'},{desc:'Subir archivo',cmd:'ncftp> put archivo.txt'}],
  [{desc:'Guardar bookmark',cmd:'ncftp> bookmark mi servidor'},{desc:'Conectar a bookmark',cmd:'ncftp -L mi'}],
  [{error:'ncftp: command not found',solution:'Instala con: sudo apt install ncftp (Ubuntu) o brew install ncftp (macOS)'}],
  ['ncftp es más user-friendly que ftp estándar','Soporta bookmarks para servidores frecuentes','ncftp -R para descargas recursivas'],
  ['linux-ftp','linux-lftp','linux-sftp'],
  [{q:'¿ncftp o ftp?',a:'ncftp tiene bookmarks, autocompletado, mejor manejo de errores y es más moderno.'}]);

add('linux-rsync','rsync','Sincronización eficiente de archivos locales y remotos.',
  'El comando <code>rsync</code> sincroniza archivos y directorios transfiriendo solo las diferencias (delta transfer). Es la herramienta preferida para backups.',
  'rsync [opciones] origen destino',
  [{flag:'-a',description:'Modo archivo (preserva todo, incluyendo permisos)'},{flag:'-v',description:'Verbose'},{flag:'-z',description:'Comprime durante transferencia'},{flag:'--delete',description:'Elimina archivos que no existen en origen'},{flag:'-P',description:'Progreso + permite reanudar'},{flag:'--exclude',description:'Excluye patrón'},{flag:'-e ssh',description:'Usa SSH como transporte'}],
  [{desc:'Sincronizar directorio local',cmd:'rsync -av origen/ destino/'},{desc:'Backup por SSH',cmd:'rsync -avzP -e ssh ./proyecto/ usuario@host:/backup/'},{desc:'Sync con eliminación',cmd:'rsync -av --delete origen/ destino/'},{desc:'Excluir archivos',cmd:'rsync -av --exclude="node_modules" src/ dest/'}],
  [{desc:'Dry run (simulación)',cmd:'rsync -avn origen/ destino/  # no cambia nada'},{desc:'Múltiples exclusiones',cmd:'rsync -av --exclude={"*.log",".git","tmp"} src/ dest/'}],
  [{error:'rsync: failed to connect: No route to host',solution:'Verifica la conexión SSH al host remoto.'},{error:'rsync: link_stat failed: No such file',solution:'La ruta origen no existe. Verifica la ruta (la / al final importa).' }],
  ['Usa rsync -avP para ver progreso y poder reanudar','rsync -av (sin /) copia la carpeta, rsync -av/ (con /) copia contenido','La barra / al final del origen cambia el comportamiento'],
  ['linux-scp','linux-cp','linux-unison'],
  [{q:'¿rsync o scp?',a:'rsync es más eficiente (delta transfer), muestra progreso, permite excluir archivos y reanudar. scp es más simple.'}]);

add('linux-ssh-copy-id','ssh-copy-id','Copia la clave pública SSH al host remoto.',
  'El comando <code>ssh-copy-id</code> instala tu clave pública SSH en el host remoto, habilitando autenticación por claves.',
  'ssh-copy-id [opciones] [usuario@host]',
  [{flag:'-i KEYFILE',description:'Clave pública a instalar'},{flag:'-p PORT',description:'Puerto SSH'}],
  [{desc:'Copiar clave al servidor',cmd:'ssh-copy-id usuario@servidor'},{desc:'Copiar clave específica',cmd:'ssh-copy-id -i ~/.ssh/id_ed25519.pub usuario@servidor'},{desc:'Por puerto personalizado',cmd:'ssh-copy-id -p 2222 usuario@servidor'}],
  [{desc:'Verificar conexión sin contraseña',cmd:'ssh usuario@servidor "echo OK"'}],
  [{error:'ssh-copy-id: key not found',solution:'Genera una clave con ssh-keygen primero.'},{error:'Permission denied',solution:'Puede que tengas que escribir la contraseña una última vez.'}],
  ['Es el paso obligatorio después de ssh-keygen','Verifica que el host acepta conexiones SSH antes de usarlo','Funciona tanto con usuarios normales como con root'],
  ['linux-ssh','linux-ssh-keygen','linux-scp'],
  [{q:'¿Cómo funciona sin contraseña?',a:'El servidor compara tu clave pública con tu privada. Si coinciden, se autentica automáticamente.'}]);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/linux.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Linux cheatsheet entries');
