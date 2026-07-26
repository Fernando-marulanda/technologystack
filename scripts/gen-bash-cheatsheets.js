const fs = require('fs');
const data = {};

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, resources) {
  data[id] = {
    id, title, description: desc, category: 'Bash',
    icon: svg('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related, resources, faq
  };
}

// 1. bash-variables
add('bash-variables','Variables','Declara y usa variables en Bash.',
  'Las variables en Bash se asignan sin espacio alrededor del <code>=</code>. Se acceden con <code>$variable</code> o <code>${variable}</code>. Las variables locales no necesitan declaración previa; las exportadas se propagan a procesos hijos.',
  'VARIABLE="valor"\necho $VARIABLE\n${VARIABLE:-"default"}',
  [{flag:'VARIABLE="valor"',description:'Asigna una variable (sin espacio alrededor del =)'},{flag:'export',description:'Exporta la variable a procesos hijos'},{flag:'readonly',description:'Hace la variable de solo lectura'},{flag:'${var:-default}',description:'Usa default si la variable es vacía o unset'},{flag:'${var:=default}',description:'Asigna default si es vacía o unset'}],
  [{desc:'Asignación y acceso',cmd:'NOMBRE="Ana"\necho "Hola, $NOMBRE"          # Hola, Ana\necho "Hola, ${NOMBRE}!"        # Hola, Ana!'},
   {desc:'Variable solo lectura',cmd:'readonly PI=3.14159\nPI=3  # bash: PI: readonly variable'}],
  [{desc:'Valores por defecto',cmd:'echo "${DIR:-/tmp}"        # /tmp si DIR no está\necho "${DIR:=/tmp}"        # Asigna /tmp y lo muestra\necho "${DIR:+definido}"    # "definido" si DIR tiene valor'}],
  [{error:'espacio alrededor del =',solution:'VARIABLE = "valor" es un error. Usa VARIABLE="valor" sin espacios.'},{error:'Variable no definida',solution:'Usa ${var:-default} para evitar errores con variables no definidas.'}],
  ['Siempre cita las variables: "$var" para evitar word splitting','Usa ${var} cuando necesites concatenar con texto','export para que las variables estén disponibles en scripts hijos'],
  ['js-variables','bash-conditionals','bash-functions'],
  [{q:'¿$var o ${var}?',a:'$var funciona solo. ${var} es necesario cuando concatenas: ${var}_suffix. Usa ${var} siempre para consistencia.'}],
  [{title:'GNU Bash Manual - Variables',href:'https://www.gnu.org/software/bash/manual/html_node/Variables.html'}]);

// 2. bash-conditionals
add('bash-conditionals','if/else','Estructuras condicionales en Bash.',
  'Las condicionales en Bash usan <code>if/elif/else/fi</code>. La condición se evalúa con <code>[ ]</code> (test) o <code>[[ ]]</code> (mejorado). <code>[[ ]]</code> soporta regex y globbing.',
  'if [ condición ]; then\n    ...\nelif [ condición ]; then\n    ...\nelse\n    ...\nfi',
  [{flag:'[ ]',description:'Test básico POSIX'},{flag:'[[ ]]',description:'Test mejorado Bash (soporta regex, globbing)'},{flag:'-f',description:'El archivo existe y es un archivo regular'},{flag:'-d',description:'El directorio existe'},{flag:'-z',description:'String vacío'},{flag:'-n',description:'String no vacío'},{flag:'-eq / -ne / -lt / -gt',description:'Comparaciones numéricas'}],
  [{desc:'Comparación de strings',cmd:'NOMBRE="Ana"\nif [ "$NOMBRE" = "Ana" ]; then\n    echo "Hola Ana"\nfi'},
   {desc:'Comparación numérica',cmd:'EDAD=20\nif [ "$EDAD" -ge 18 ]; then\n    echo "Mayor de edad"\nfi'}],
  [{desc:'[[ ]] con regex',cmd:'EMAIL="ana@mail.com"\nif [[ "$EMAIL" =~ ^[a-zA-Z0-9]+@[a-zA-Z]+\\.[a-z]+$ ]]; then\n    echo "Email válido"\nfi'}],
  [{error:'[: missing ]',solution:'Falta el ] de cierre o hay espacios incorrectos en la condición.'},{error:'Variable no citada',solution:'Siempre cita variables: [ "$var" = "valor" ] para evitar errores con espacios.'}],
  ['Usa [[ ]] en Bash moderno para más seguridad','Siempre cita variables en condicionales','test -f, test -d son más legibles que -f, -d solos'],
  ['js-if-else','bash-case','bash-test'],
  [{q:'¿[ ] o [[ ]]?',a:'[[ ]] es mejor: no necesitas citar variables, soporta regex (=~), y tiene globbing. [ ] es POSIX.'}],
  [{title:'GNU Bash Manual - Conditionals',href:'https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html'}]);

// 3. bash-for
add('bash-for','for loop','Bucle for en Bash.',
  'El bucle <code>for</code> en Bash itera sobre una lista de elementos o un rango. Es fundamental para automatizar tareas repetitivas.',
  'for var in lista; do\n    ...\ndone\n\nfor ((i=0; i<10; i++)); do\n    ...\ndone',
  [{flag:'for...in',description:'Itera sobre una lista de palabras'},{flag:'for (( ; ; ))',description:'Bucle C-style con contador (Bash)'},{flag:'seq',description:'Genera secuencias numéricas'}],
  [{desc:'Iterar lista',cmd:'for fruta in manzana plátano naranja; do\n    echo "$fruta"\ndone'},
   {desc:'Iterar archivos',cmd:'for archivo in *.txt; do\n    echo "$archivo"\ndone'}],
  [{desc:'Rango numérico',cmd:'for i in {1..10}; do\n    echo "$i"\ndone\n\nfor i in $(seq 1 2 20); do\n    echo "$i"  # 1, 3, 5, ..., 19\ndone'}],
  [{desc:'C-style for',cmd:'for ((i=0; i<10; i++)); do\n    echo "$i"\ndone'}],
  [{error:'Glob no coincide',solution:'Si no hay archivos que coincidan, el patrón queda como literal. Verifica con shopt -s nullglob.'}],
  ['Usa for...in para iterar sobre listas y archivos','{1..100} genera rangos sin seq','C-style for es útil para contadores'],
  ['bash-while','bash-functions','bash-arrays'],
  [{q:'¿for o while?',a:'for cuando conoces los elementos a iterar. while cuando la condición depende de la lógica interna.'}],
  [{title:'GNU Bash Manual - Looping',href:'https://www.gnu.org/software/bash/manual/html_node/Looping-Constructs.html'}]);

// 4. bash-while
add('bash-while','while loop','Bucle while en Bash.',
  'El bucle <code>while</code> ejecuta mientras la condición sea exitosa (código de retorno 0). <code>until</code> ejecuta hasta que la condición sea exitosa.',
  'while condición; do\n    ...\ndone\n\nuntil condición; do\n    ...\ndone',
  [{flag:'while',description:'Ejecuta mientras la condición sea exitosa (0)'},{flag:'until',description:'Ejecuta hasta que la condición sea exitosa'}],
  [{desc:'Contador',cmd:'i=1\nwhile [ "$i" -le 5 ]; do\n    echo "$i"\n    ((i++))\ndone'}],
  [{desc:'Leer archivo línea por línea',cmd:'while IFS= read -r linea; do\n    echo "$linea"\ndone < archivo.txt'}],
  [{desc:'Leer pipe',cmd:'comando | while read -r linea; do\n    echo "Procesando: $linea"\ndone'}],
  [{error:'Bucle infinito',solution:'Verifica que la condición eventualmente falle. ((i++)) incrementa la variable.'}],
  ['until es el inverso de while','while read -r lee de stdin línea por línea','IFS= preserva espacios al inicio/final'],
  ['bash-for','bash-read','bash-functions'],
  [{q:'¿while o until?',a:'while ejecuta mientras sea cierto. until ejecuta hasta que sea cierto. Usa el que haga el código más legible.'}],
  [{title:'GNU Bash Manual - Looping',href:'https://www.gnu.org/software/bash/manual/html_node/Looping-Constructs.html'}]);

// 5. bash-functions
add('bash-functions','functions','Define y usa funciones en Bash.',
  'Las funciones en Bash encapsulan código reutilizable. Se definen con <code>function nombre { }</code> o <code>nombre() { }</code>. Retornan valores con <code>return</code> (número) o <code>echo</code> (cadena).',
  'nombre() {\n    ...\n    return 0\n}\n\nfunction nombre {\n    ...\n}',
  [{flag:'return',description:'Retorna un código de salida (0-255)'},{flag:'echo',description:'Retorna un valor como string (capturar con $())'},{flag:'local',description:'Declara una variable local a la función'}],
  [{desc:'Función básica',cmd:'saludar() {\n    echo "Hola, $1!"\n}\nsaludar "Ana"  # Hola, Ana!'},
   {desc:'Retornar valor',cmd:'sumar() {\n    echo $(( $1 + $2 ))\n}\nresultado=$(sumar 3 5)\necho "$resultado"  # 8'}],
  [{desc:'Variables locales',cmd:'mi_funcion() {\n    local var_local="soy local"\n    echo "$var_local"\n}\nmi_funcion\n# var_local no existe fuera'}],
  [{error:'Variable global vs local',solution:'Usa local para variables dentro de funciones para evitar contaminar el scope global.'}],
  ['Usa local para todas las variables dentro de funciones','Los argumentos se acceden con $1, $2, ... $@','return retorna código de salida, echo retorna valor'],
  ['bash-variables','bash-conditionals','bash-args-kwargs'],
  [{q:'¿return o echo?',a:'return solo acepta números (0-255). echo retorna strings: resultado=$(funcion) captura la salida.'}],
  [{title:'GNU Bash Manual - Functions',href:'https://www.gnu.org/software/bash/manual/html_node/Functions.html'}]);

// 6. bash-arrays
add('bash-arrays','Arrays','Arrays indexados y asociativos en Bash.',
  'Bash soporta arrays indexados (numéricos) y asociativos (con claves). Los arrays son cero-based. No se soportan arrays multidimensionales nativamente.',
  'arr=(a b c)\necho ${arr[0]}\necho ${arr[@]}',
  [{flag:'declare -A',description:'Crea un array asociativo'},{flag:'${arr[@]}',description:'Todos los elementos del array'},{flag:'${#arr[@]}',description:'Longitud del array'},{flag:'${arr[@]:0:2}',description:'Slice: desde posición 0, 2 elementos'}],
  [{desc:'Array indexado',cmd:'frutas=(manzana plátano naranja)\necho "${frutas[0]}"    # manzana\necho "${frutas[@]}"    # manzana plátano naranja\necho "${#frutas[@]}"   # 3'},
   {desc:'Agregar elementos',cmd:'frutas+=(uva fresa)\necho "${frutas[@]}"  # manzana plátano naranja uva fresa'}],
  [{desc:'Array asociativo',cmd:'declare -A persona\npersona[nombre]="Ana"\npersona[edad]="25"\necho "${persona[nombre]}"  # Ana'}],
  [{error:'Array sin declare -A',solution:'Los arrays asociativos requieren declare -A antes de usar.'}],
  ['Arrays indexados: arr=(a b c). Asociativos: declare -A arr','${arr[@]} expande todos los elementos','Cuidado con arrays vacíos en word splitting'],
  ['bash-variables','bash-for','bash-functions'],
  [{q:'¿Cómo verificar si un array está vacío?',a:'if [ ${#arr[@]} -eq 0 ]; then echo "vacío"; fi.'}],
  [{title:'GNU Bash Manual - Arrays',href:'https://www.gnu.org/software/bash/manual/html_node/Arrays.html'}]);

// 7. bash-strings
add('bash-strings','String Operations','Manipulación de cadenas en Bash.',
  'Bash ofrece operaciones de strings con parámetros de expansión: extraer subcadenas, reemplazar, obtener longitud, y transformar caso.',
  '${#string}           # Longitud\n${string:0:5}        # Subcadena\n${string/pattern/r}  # Reemplazo',
  [{flag:'${#var}',description:'Longitud del string'},{flag:'${var:offset:length}',description:'Subcadena'},{flag:'${var/pattern/replacement}',description:'Reemplazo (primera ocurrencia)'},{flag:'${var//pattern/replacement}',description:'Reemplazo global'},{flag:'${var,,}',description:'Convertir a minúsculas (Bash 4+)'},{flag:'${var^^}',description:'Convertir a mayúsculas (Bash 4+)'}],
  [{desc:'Longitud y subcadena',cmd:'TEXTO="Hola Mundo"\necho "${#TEXTO}"         # 10\necho "${TEXTO:0:4}"      # Hola\necho "${TEXTO:5}"        # Mundo'}],
  [{desc:'Reemplazo',cmd:'RUTA="/usr/local/bin/script.sh"\necho "${RUTA//\//_}"     # _usr_local_bin_script.sh\necho "${RUTA%.sh}"       # /usr/local/bin/script (quita .sh)\necho "${RUTA##*/}"       # script.sh (solo nombre)'}],
  [{desc:'Caso',cmd:'NOMBRE="hola"\necho "${NOMBRE^^}"       # HOLA\necho "${NOMBRE,,}"       # hola'}],
  [{error:'Syntax error near unexpected token',solution:'Verifica la sintaxis de las llaves: ${var:0:5} sin espacios extra.'}],
  ['Las operaciones de strings son nativas (sin externos)','${var//pattern/rep} es más rápido que sed para reemplazos simples','${var##*/} extrae el nombre de archivo de una ruta'],
  ['bash-variables','bash-cut-tr','bash-case'],
  [{q:'¿Bash strings o sed?',a:'Bash nativo es más rápido para operaciones simples. sed es mejor para patrones complejos y procesamiento de archivos.'}],
  [{title:'GNU Bash Manual - Shell Parameter Expansion',href:'https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html'}]);

// 8. bash-case
add('bash-case','case Statement','Sentencia case para selección múltiple.',
  'La sentencia <code>case</code> compara un valor contra múltiples patrones usando <code>|</code> para OR y <code>;;</code> para terminar cada caso. Más flexible que if/elif para matching de patrones.',
  'case "$variable" in\n    patrón1)\n        ...\n        ;;\n    patrón2)\n        ...\n        ;;\nesac',
  [{flag:'patrón)',description:'Define un caso a evaluar'},{flag:';;',description:'Termina un caso (como break en switch)'},{flag:'|',description:'Separador de patrones alternativos'},{flag:'*',description:'Caso por defecto (cualquier otra cosa)'}],
  [{desc:'Uso básico',cmd:'FRUTA="manzana"\ncase "$FRUTA" in\n    manzana) echo "Roja" ;;\n    plátano) echo "Amarilla" ;;\n    naranja) echo "Naranja" ;;\n    *) echo "Desconocida" ;;\nesac'}],
  [{desc:'Múltiples patrones',cmd:'DIA=$(date +%u)\ncase "$DIA" in\n    1|2|3|4|5) echo "Laborable" ;;\n    6|7) echo "Fin de semana" ;;\nesac'}],
  [{desc:'Wildcard patterns',cmd:'ARCHIVO="documento.pdf"\ncase "$ARCHIVO" in\n    *.txt) echo "Texto" ;;\n    *.pdf) echo "PDF" ;;\n    *.jpg|*.png) echo "Imagen" ;;\n    *) echo "Otro" ;;\nesac'}],
  [{error:'Olvidar ;;',solution:'Sin ;; el caso cae al siguiente. Útil para fall-through, pero cuidado con ello.'}],
  ['case es más legible que múltiples if/elif para patrones','* es el caso por defecto (al final)','case no necesita comillas en los patrones de globbing'],
  ['bash-conditionals','bash-functions','bash-getopts'],
  [{q:'¿case o if?',a:'case es mejor para comparar una variable contra múltiples valores/patrones. if es mejor para condiciones complejas.'}],
  [{title:'GNU Bash Manual - Case',href:'https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html'}]);

// 9. bash-read
add('bash-read','read Input','Lee entrada del usuario.',
  'El comando <code>read</code> lee una línea de entrada estándar. Soporta prompt, timeout, password (sin eco), y separación en múltiples variables.',
  'read [-options] variable\nread -p "Prompt: " var\nread -s var',
  [{flag:'-p',description:'Muestra un prompt antes de leer'},{flag:'-s',description:'Modo silencioso (sin eco, para contraseñas)'},{flag:'-n',description:'Lee solo N caracteres'},{flag:'-t',description:'Timeout en segundos'},{flag:'-r',description:'No interpreta backslashes'}],
  [{desc:'Básico',cmd:'read -p "Nombre: " NOMBRE\necho "Hola, $NOMBRE"'}],
  [{desc:'Contraseña',cmd:'read -s -p "Contraseña: " PASS\necho ""  # nueva línea después del input'}],
  [{desc:'Múltiples variables',cmd:'read -p "Nombre y edad: " NOMBRE EDAD\necho "$NOMBRE tiene $EDAD años"'}],
  [{error:'read sin -r interpreta backslashes',solution:'Usa read -r para leer paths de archivos y texto libre.'}],
  ['Siempre usa -r para leer paths','read -s para contraseñas','read con IFS separa por campos'],
  ['bash-conditionals','bash-heredoc','bash-functions'],
  [{q:'¿Cómo leer líneas de un archivo?',a:'while IFS= read -r linea; do ... done < archivo.txt es la forma estándar.'}],
  [{title:'GNU Bash Manual - Read',href:'https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html'}]);

// 10. bash-heredoc
add('bash-heredoc','Heredoc','Multilínea y entrada de texto en Bash.',
  'Un heredoc (here document) permite pasar múltiples líneas de texto como stdin a un comando. Es ideal para crear archivos, SQL, y configuración.',
  'comando << EOF\ncontenido multilínea\nEOF',
  [{flag:'<<',description:'Heredoc estándar (variable expansion)'},{flag:'<<-',description:'Heredoc con tabs ignorados al inicio'},{flag:"<<'",description:'Heredoc sin variable expansion (literal)'}],
  [{desc:'Crear archivo',cmd:'cat > archivo.txt << EOF\nLínea 1\nLínea 2\nLínea 3\nEOF'}],
  [{desc:'Sin expandir variables',cmd:'cat << \'EOF\'\nLa variable $HOME no se expande\nEOF'}],
  [{desc:'Con indentation',cmd:'funcion() {\n    cat <<- EOF\n    Este texto está indentado con tabs\n    EOF\n}'}],
  [{error:'EOF no encontrado',solution:'El delimitador de cierre debe estar en una línea sola, sin espacios antes.'}],
  ['<<\'EOF\' evita la expansión de variables','<<- permite indentar con tabs el delimitador de cierre','Heredoc es ideal para configuraciones y archivos multilinea'],
  ['bash-strings','bash-functions','bash-read'],
  [{q:'¿<< o <<<?',a:'<<< (here string) pasa un string como stdin de una línea. <<EOF pasa múltiples líneas.'}],
  [{title:'GNU Bash Manual - Here Documents',href:'https://www.gnu.org/software/bash/manual/node/Here-Documents.html'}]);

// 11. bash-pipes
add('bash-pipes','Pipes','Conecta la salida de un comando con la entrada de otro.',
  'Los pipes (<code>|</code>) conectan la salida estándar de un comando con la entrada estándar del siguiente. Son la base de la filosofía Unix: herramientas pequeñas encadenadas.',
  'comando1 | comando2 | comando3',
  [{flag:'|',description:'Pipe: conecta stdout de un comando con stdin del siguiente'},{flag:'|&',description:'Pipe también stderr (Bash 4+)'}],
  [{desc:'Básico',cmd:'ls -la | less\ncat archivo.txt | wc -l\nps aux | grep nginx | grep -v grep'}],
  [{desc:'Múltiples pipes',cmd:'cat access.log | grep "404" | awk "{print \$7}" | sort | uniq -c | sort -rn | head'}],
  [{desc:'Pipe a variable',cmd:'CONTENIDO=$(cat archivo.txt | head -5)'}],
  [{error:'Variables en pipes',solution:'Los pipes crean subshell. Las variables modificadas dentro del pipe se pierden fuera.'}],
  ['Los pipes crean subshell, las variables se pierden','tee permite ver y guardar la salida simultáneamente','|& pipea stdout y stderr'],
  ['bash-redirections','bash-sort-uniq','bash-cut-tr'],
  [{q:'¿Cómo guardar salida y verla a la vez?',a:'comando | tee archivo.txt muestra en pantalla y guarda en archivo simultáneamente.'}],
  [{title:'GNU Bash Manual - Pipelines',href:'https://www.gnu.org/software/bash/manual/html_node/Pipelines.html'}]);

// 12. bash-redirections
add('bash-redirections','Redirections','Redirige entrada y salida estándar.',
  'Las redirecciones controlan de dónde sale la información y hacia dónde va. <code>&gt;</code> redirige stdout, <code>&gt;&gt;</code> agrega, <code>&lt;</code> redirige stdin, <code>2&gt;</code> redirige stderr.',
  'comando > archivo\ncomando >> archivo\ncomando 2> error.log\ncomando > /dev/null 2>&1',
  [{flag:'>',description:'Redirige stdout (sobrescribe)'},{flag:'>>',description:'Redirige stdout (agrega)'},{flag:'<',description:'Redirige stdin'},{flag:'2>',description:'Redirige stderr'},{flag:'&>',description:'Redirige stdout y stderr'},{flag:'/dev/null',description:'Dispositivo nulo (descarta salida)'}],
  [{desc:'Redirigir salida',cmd:'ls > archivos.txt\necho "agregando" >> archivo.txt'}],
  [{desc:'Redirigir errores',cmd:'comando 2> error.log\ncomando > salida.txt 2> error.txt\ncomando &> todo.log'}],
  [{desc:'Suprimir salida',cmd:'comando > /dev/null 2>&1\n# O más corto:\ncomando &> /dev/null'}],
  [{error:'Redirección en orden equivocado',solution:'El orden importa: 2>&1 redirige stderr a stdout actual. 1>file 2>stderr no es igual a 2>&1 1>file.'}],
  ['> sobrescribe, >> agrega. Úsalo con cuidado.','/dev/null descarta la salida (útil para scripts silenciosos)','2>&1 redirige stderr al mismo lugar que stdout'],
  ['bash-pipes','bash-exit-codes','bash-io-redirection'],
  [{q:'¿2>&1 o &>?',a:'&> es Bash-specific y más limpio. 2>&1 es POSIX y más portable.'}],
  [{title:'GNU Bash Manual - Redirecting',href:'https://www.gnu.org/software/bash/manual/html_node/Redirecting-Output.html'}]);

// 13. bash-exit-codes
add('bash-exit-codes','Exit Codes','Códigos de retorno de comandos.',
  'Todo comando retorna un código de salida: 0 = éxito, no-0 = error. <code>$?</code> contiene el último código de retorno. <code>exit N</code> establece el código al terminar.',
  'comando\nret=$?\n\nif [ $ret -eq 0 ]; then\n    echo "Éxito"\nfi',
  [{flag:'0',description:'Éxito (código estándar)'},{flag:'1-255',description:'Error (valores reservados por convención)'},{flag:'$?',description:'Código de retorno del último comando'},{flag:'exit N',description:'Termina con código N'}],
  [{desc:'Verificar último comando',cmd:'grep "pattern" archivo.txt\nif [ $? -eq 0 ]; then\n    echo "Encontrado"\nelse\n    echo "No encontrado"\nfi'}],
  [{desc:'Forma más corta',cmd:'if grep -q "pattern" archivo.txt; then\n    echo "Encontrado"\nfi'}],
  [{desc:'Exit en scripts',cmd:'#!/bin/bash\nset -e  # Sale con error si cualquier comando falla\n\ncommand1 || { echo "Error"; exit 1; }\ncommand2'}],
  [{error:'Código fuera de rango',solution:'Los códigos de salida son 0-255. Valores mayores se envuelven (N % 256).'}],
  ['0 = éxito, cualquier otro = error','set -e hace que el script salga al primer error','|| ejecuta el siguiente comando si el primero falla'],
  ['bash-conditionals','bash-scripting-basics','bash-debugging'],
  [{q:'¿Cómo usar exit codes?',a:'if comando; then ... else ... fi verifica implícitamente el exit code 0.'}],
  [{title:'GNU Bash Manual - Exit Status',href:'https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html'}]);

// 14. bash-test
add('bash-test','test / []','Evalúa expresiones condicionales.',
  '<code>test</code>, <code>[ ]</code>, y <code>[[ ]]</code> evalúan expresiones y retornan código de éxito/error. Compara strings, números, y verifica atributos de archivos.',
  'test expression\n[ expression ]\n[[ expression ]]',
  [{flag:'-f',description:'El archivo existe y es regular'},{flag:'-d',description:'El directorio existe'},{flag:'-e',description:'El path existe'},{flag:'-r',description:'El archivo es legible'},{flag:'-w',description:'El archivo es escribible'},{flag:'-x',description:'El archivo es ejecutable'},{flag:'-z',description:'String vacío'},{flag:'-n',description:'String no vacío'},{flag:'-eq / -ne / -lt / -gt / -le / -ge',description:'Comparaciones numéricas'}],
  [{desc:'Verificar archivo',cmd:'if [ -f "/etc/passwd" ]; then\n    echo "Archivo existe"\nfi'}],
  [{desc:'Verificar directorio',cmd:'if [ -d "$HOME/bin" ]; then\n    export PATH="$HOME/bin:$PATH"\nfi'}],
  [{desc:'Comparaciones',cmd:'[ "$a" = "$b" ]     # Strings iguales\n[ "$a" != "$b" ]    # Strings diferentes\n[ "$a" -eq "$b" ]   # Números iguales\n[ "$a" -gt "$b" ]   # a mayor que b'}],
  [{error:'[ : missing ]',solution:'Falta el ] de cierre. Verifica espacios: [ "$var" = "val" ].'}],
  ['[ ] es POSIX, [[ ]] es Bash (más seguro)','Siempre cita variables en [ ]','test es equivalente a [ ]'],
  ['bash-conditionals','bash-if-else','bash-case'],
  [{q:'¿test o [ ]?',a:'Son exactamente equivalentes. [ ] es más común en scripts. [[ ]] es preferido en Bash moderno.'}],
  [{title:'GNU Bash Manual - Conditional Constructs',href:'https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html'}]);

// 15. bash-xargs
add('bash-xargs','xargs','Construye comandos desde la entrada estándar.',
  '<code>xargs</code> lee líneas de stdin y las convierte en argumentos de un comando. Esencial para encadenar comandos que no aceptan stdin directamente.',
  'comando | xargs [opciones] otro_comando',
  [{flag:'-I {}',description:'Reemplaza {} con cada entrada'},{flag:'-n N',description:'Pasa N argumentos por invocación'},{flag:'-0',description:'Usa null byte como delimitador'},{flag:'-P N',description:'Ejecuta N procesos en paralelo'},{flag:'-t',description:'Muestra cada comando antes de ejecutar'}],
  [{desc:'Básico',cmd:'ls *.txt | xargs rm\nfind . -name "*.log" | xargs rm -f'}],
  [{desc:'Con placeholder',cmd:'ls *.jpg | xargs -I {} cp {} /backup/\n\nfind . -name "*.bak" | xargs -I {} mv {} /tmp/'}],
  [{desc:'Paralelo',cmd:'find . -name "*.gz" | xargs -P 4 -I {} gunzip {}'}],
  [{error:'Nombres con espacios',solution:'Usa -print0 con find y xargs -0 para manejar nombres con espacios y caracteres especiales.'}],
  ['Usa find -print0 | xargs -0 para nombres con espacios','-I {} es más explícito que la substitución implícita','xargs -P N ejecuta en paralelo'],
  ['bash-find-exec','bash-pipes','bash-cut-tr'],
  [{q:'¿xargs o while read?',a:'xargs es más rápido (un solo proceso). while read es más flexible pero crea subshell por cada iteración.'}],
  [{title:'GNU Bash Manual - xargs',href:'https://www.gnu.org/software/bash/manual/html_node/xargs-invocation.html'}]);

// 16. bash-find-exec
add('bash-find-exec','find -exec','Busca archivos y ejecuta comandos en ellos.',
  '<code>find -exec</code> ejecuta un comando en cada archivo encontrado. Es una alternativa a pipes con xargs. Soporta <code>{}</code> como placeholder y <code>\\;</code> como terminador.',
  'find ruta -name "patrón" -exec comando {} \\;',
  [{flag:'-exec cmd {} \\;',description:'Ejecuta cmd en cada resultado'},{flag:'-exec cmd {} +',description:'Agrupa varios archivos en una invocación (más eficiente)'},{flag:'-name',description:'Busca por nombre (case-sensitive)'},{flag:'-type',description:'Busca por tipo (f=archivo, d=directorio)'}],
  [{desc:'Básico',cmd:'find . -name "*.txt" -exec grep "ERROR" {} \\;'}],
  [{desc:'Más eficiente con +',cmd:'find . -name "*.log" -exec cat {} +\n# Equivalente a: find . -name "*.log" | xargs cat'}],
  [{desc:'Combinar con -print0',cmd:'find . -name "*.tmp" -print0 | xargs -0 rm -f'}],
  [{error:'find vs xargs',solution:'-exec ejecuta un proceso por archivo (lento). find -print0 | xargs -0 agrupa (más rápido).'}],
  ['{} es el placeholder para cada archivo encontrado','\\; termina la ejecución, + agrupa en una sola invocación','find -print0 | xargs -0 es más eficiente que -exec'],
  ['bash-xargs','bash-sort-uniq','bash-cut-tr'],
  [{q:'¿find -exec o xargs?',a:'find -exec es más seguro para nombres raros. xargs es más rápido para muchos archivos.'}],
  [{title:'GNU find manual',href:'https://www.gnu.org/software/findmanual/find.html'}]);

// 17. bash-sort-uniq
add('bash-sort-uniq','sort / uniq','Ordena y filtra duplicados.',
  '<code>sort</code> ordena líneas de texto. <code>uniq</code> elimina duplicados consecutivos (usualmente después de sort). Combinados son poderosos para análisis de datos.',
  'sort [opciones] archivo\nuniq [opciones] archivo',
  [{flag:'sort -n',description:'Orden numérico'},{flag:'sort -r',description:'Orden inverso'},{flag:'sort -k',description:'Ordena por columna'},{flag:'sort -u',description:'Elimina duplicados (como sort | uniq)'},{flag:'uniq -c',description:'Cuenta ocurrencias'},{flag:'uniq -d',description:'Solo muestra duplicados'}],
  [{desc:'Ordenar archivo',cmd:'sort archivo.txt\nsort -r archivo.txt  # Inverso\nsort -n numeros.txt  # Numérico'}],
  [{desc:'Contar frecuencias',cmd:'sort archivo.txt | uniq -c | sort -rn'}],
  [{desc:'Ordenar por columna',cmd:'sort -t: -k2 -n /etc/passwd  # Ordena por UID'}],
  [{error:'uniq sin sort',solution:'uniq solo elimina duplicados consecutivos. Usa sort primero para agrupar todos los duplicados.'}],
  ['uniq solo funciona con duplicados consecutivos: sort | uniq primero','sort -u es equivalente a sort | uniq','sort -k especifica la columna para ordenar'],
  ['bash-cut-tr','bash-awk','bash-pipes'],
  [{q:'¿sort -u o sort | uniq?',a:'sort -u es equivalente y más rápido que sort | uniq. uniq tiene más opciones: -c, -d, -i.'}],
  [{title:'GNU sort manual',href:'https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html'}]);

// 18. bash-cut-tr
add('bash-cut-tr','cut / tr','Extrae y transforma campos/caracteres.',
  '<code>cut</code> extrae campos o caracteres de cada línea. <code>tr</code> traduce, elimina o comprime caracteres. Ambos son herramientas fundamentales de procesamiento de texto.',
  'cut -d DELIMITADOR -f CAMPO archivo\ntr SET1 SET2',
  [{flag:'cut -d',description:'Delimitador de campo'},{flag:'cut -f',description:'Número de campo (1-indexed)'},{flag:'cut -c',description:'Extrae caracteres por posición'},{flag:'tr SET1 SET2',description:'Traduce caracteres de SET1 a SET2'},{flag:'tr -d SET',description:'Elimina caracteres del SET'}],
  [{desc:'Extraer campo',cmd:'echo "a:b:c" | cut -d: -f2    # b\ncut -d, -f1,3 data.csv  # Campos 1 y 3'}],
  [{desc:'Transformar',cmd:'echo "Hola" | tr a-z A-Z    # HOLA\necho "hola mundo" | tr " " "\\n"  # Una palabra por línea'}],
  [{desc:'Eliminar caracteres',cmd:'echo "h3ll0" | tr -d "0-9"  # hll0\necho "  Hola  " | tr -s " "  # " Hola "'}],
  [{error:'cut -d no acepta múltiples delimitadores',solution:'Usa awk para delimitadores múltiples o patrones complejos.'}],
  ['cut es rápido para campos delimitados','tr convierte mayúsculas/minúsculas y elimina caracteres','tr -s comprime caracteres repetidos'],
  ['bash-sort-uniq','bash-awk','bash-pipes'],
  [{q:'¿cut o awk?',a:'cut es más rápido para campos simples con un delimitador. awk es más potente para procesamiento condicional.'}],
  [{title:'GNU cut manual',href:'https://www.gnu.org/software/coreutils/manual/html_node/cut-invocation.html'}]);

// 19. bash-tee
add('bash-tee','tee','Lee stdin y escribe en stdout y archivos simultáneamente.',
  '<code>tee</code> es como una T: lee de stdin y escribe tanto a stdout como a un archivo. Útil para ver resultados mientras se guardan.',
  'comando | tee archivo\ncomando | tee -a archivo',
  [{flag:'-a',description:'Agrega al archivo en vez de sobrescribir'},{flag:'-i',description:'Ignora señales (interrupts)'}],
  [{desc:'Ver y guardar',cmd:'ls -la | tee contenido.txt\necho "log" | tee -a logfile.txt'}],
  [{desc:'Múltiples archivos',cmd:'comando | tee archivo1.txt archivo2.txt'}],
  [{desc:'En scripts',cmd:'echo "Iniciando..." | tee -a script.log\ncommand1 2>&1 | tee -a script.log\ncommand2 2>&1 | tee -a script.log'}],
  [{error:'tee no reemplaza pipe',solution:'tee lee de stdin. Úsalo después de un pipe, no solo.'}],
  ['tee es como cat + redirect en un solo paso','tee -a agrega sin sobrescribir','Útil para logging en scripts'],
  ['bash-pipes','bash-redirections','bash-tee'],
  [{q:'¿tee o redirect?',a:'Redirect (>) solo envía a archivo. tee envía a archivo Y stdout. Usa tee cuando necesitas ver la salida.'}],
  [{title:'GNU tee manual',href:'https://www.gnu.org/software/coreutils/manual/html_node/tee-invocation.html'}]);

// 20. bash-process-substitution
add('bash-process-substitution','Process Substitution','Trata la salida de un comando como un archivo.',
  'La sustitución de procesos (<code>&lt;()</code> y <code>&gt;()</code>) trata la salida/entrada de un comando como un archivo temporal. Ideal para comparar salidas de dos comandos.',
  'comando1 <(comando2)\ncomando >(archivo)',
  [{flag:'<()',description:'Proceso como archivo de entrada (lee la salida)'},{flag:'>()',description:'Proceso como archivo de salida (escribe al proceso)'}],
  [{desc:'Comparar salidas',cmd:'diff <(ls /dir1) <(ls /dir2)'}],
  [{desc:'Múltiples entradas',cmd:'sort <(cat archivo1.txt) <(cat archivo2.txt)'}],
  [{desc:'Redirigir a múltiples archivos',cmd:'echo "hola" | tee >(cat > archivo1.txt) >(cat > archivo2.txt)'}],
  [{error:'No funciona en POSIX sh',solution:'Process substitution es Bash-specific. No funciona en sh o dash.'}],
  ['<(cmd) crea un FIFO/pipe temporal','Ideal para diff, sort, y otros comandos que aceptan múltiples archivos','No funciona en todos los shells, solo Bash/Zsh'],
  ['bash-pipes','bash-redirections','bash-command-substitution'],
  [{q:'¿<(cmd) o |?',a:'<(cmd) crea un "archivo" virtual que puedes pasar como argumento. | solo conecta stdin/stdout.'}],
  [{title:'Bash Hackers - Process Substitution',href:'https://wiki.bash-hackers.org/syntax/expansion/procsubst'}]);

// 21. bash-command-substitution
add('bash-command-substitution','Command Substitution','Captura la salida de un comando en una variable.',
  'La sustitución de comandos captura la salida de un comando y la coloca en el contexto actual. Dos sintaxis: <code>$(comando)</code> (moderna) y <code>`comando`</code> (legacy).',
  'variable=$(comando)\necho "Resultado: $(comando)"',
  [{flag:'$(comando)',description:'Sintaxis moderna y recomendada'},{flag:'`comando`',description:'Sintaxis legacy (backticks)'},{flag:'$(<archivo)',description:'Lee el contenido de un archivo'}],
  [{desc:'Básico',cmd:'FECHA=$(date +%Y-%m-%d)\nARCHIVOS=$(ls | wc -l)\necho "Fecha: $FECHA, Archivos: $ARCHIVOS"'}],
  [{desc:'En línea',cmd:'echo "Hoy es $(date +%A)"\necho "Hay $(wc -l < archivo.txt) líneas"'}],
  [{desc:'Con heredoc',cmd:'read -r -d \'\' MSG << EOF\n$(date)\n$(whoami)\nEOF'}],
  [{error:'Olvidar $()',solution:'Sin $(), el comando se ejecuta pero su salida se descarta.'}],
  ['$(cmd) es preferido sobre `cmd` por legibilidad y anidamiento','$(cmd) permite anidar fácilmente: $(cmd1 $(cmd2))','$(<archivo) lee archivo sin usar cat'],
  ['bash-variables','bash-heredoc','bash-pipes'],
  [{q:'¿$(cmd) o `cmd`?',a:'$(cmd) es la forma moderna. Permite anidamiento y es más legible. `cmd` es legacy.'}],
  [{title:'GNU Bash Manual - Command Substitution',href:'https://www.gnu.org/software/bash/manual/html_node/Command-Substitution.html'}]);

// 22. bash-trap
add('bash-trap','trap (Signals)','Captura señales del sistema en scripts.',
  'El comando <code>trap</code> captura señales del sistema (SIGINT, SIGTERM, EXIT, etc.) y ejecuta código de limpieza. Esencial para scripts robustos que deben liberar recursos.',
  'trap \'comando\' SEÑAL\ntrap cleanup EXIT',
  [{flag:'EXIT',description:'Se ejecuta al terminar el script'},{flag:'INT',description:'Ctrl+C (SIGINT)'},{flag:'TERM',description:'Señal de terminación (kill)'},{flag:'ERR',description:'Se ejecuta cuando un comando falla (con set -e)'}],
  [{desc:'Cleanup al salir',cmd:'cleanup() {\n    rm -f "$TEMP_FILE"\n    echo "Limpieza completada"\n}\ntrap cleanup EXIT\n\nTEMP_FILE=$(mktemp)'}],
  [{desc:'Ignorar Ctrl+C',cmd:'trap \'\' INT  # Ignora Ctrl+C\n# ... código crítico ...\ntrap - INT    # Restaura comportamiento normal'}],
  [{desc:'Manejar errores',cmd:'set -e\ntrap \'echo "Error en línea $LINENO"; exit 1\' ERR'}],
  [{error:'Trap en subshells no hereda',solution:'Los traps no se propagan a subshells. Usa export BASH_ENV para scripts.'}],
  ['trap EXIT se ejecuta siempre (incluso con exit)','trap - SEÑAL restaura el comportamiento por defecto','cleanup() con trap EXIT es patrón estándar'],
  ['bash-scripting-basics','bash-exit-codes','bash-background'],
  [{q:'¿trap EXIT o trap ERR?',a:'EXIT se ejecuta al terminar. ERR se ejecuta cuando falla un comando con set -e. Usa EXIT para limpieza.'}],
  [{title:'GNU Bash Manual - Signals',href:'https://www.gnu.org/software/bash/manual/html_node/Signals.html'}]);

// 23. bash-background
add('bash-background','Background Jobs','Ejecuta procesos en segundo plano.',
  'Bash permite ejecutar procesos en segundo plano con <code>&</code>, pausar con <code>Ctrl+Z</code>, y gestionar con <code>jobs</code>, <code>fg</code>, <code>bg</code>, y <code>nohup</code>.',
  'comando &\nfg %N\nbg %N\nnohup comando &',
  [{flag:'&',description:'Ejecuta en segundo plano'},{flag:'fg %N',description:'Trae al primer plano el job N'},{flag:'bg %N',description:'Continúa en segundo plano el job N'},{flag:'jobs',description:'Lista trabajos de fondo'},{flag:'nohup',description:'Ejecuta ignorando SIGHUP (sobrevive al cerrar terminal)'}],
  [{desc:'Background básico',cmd:'long_process &\necho "PID: $!"'}],
  [{desc:'nohup para persistir',cmd:'nohup ./script.sh > output.log 2>&1 &'}],
  [{desc:'Gestionar jobs',cmd:'jobs -l    # Lista con PID\nfg %1      # Trae job 1 al frente\nbg %1      # Job 1 en background'}],
  [{error:'Job terminado al cerrar terminal',solution:'Usa nohup o disown para que el proceso sobreviva al cierre de la terminal.'}],
  ['nohup + & es la combinación estándar para procesos persistentes','disown quita un job de la tabla de jobs','Ctrl+Z pausa, luego bg para continuar en background'],
  ['bash-trap','bash-exit-codes','bash-scripting-basics'],
  [{q:'¿nohup o disown?',a:'nohup se usa antes de iniciar. disown se usa después de iniciar (agrega a jobs -l y lo desvincula).'}],
  [{title:'GNU Bash Manual - Job Control',href:'https://www.gnu.org/software/bash/manual/html_node/Job-Control.html'}]);

// 24. bash-alias
add('bash-alias','Aliases','Atajos de comandos.',
  'Los aliases crean atajos para comandos frecuentes. Se definen con <code>alias</code> y se guardan en <code>.bashrc</code> o <code>.bash_aliases</code>.',
  'alias nombre="comando"\nalias\nunalias nombre',
  [{flag:'alias',description:'Crea o lista aliases'},{flag:'unalias',description:'Elimina un alias'}],
  [{desc:'Crear alias',cmd:'alias ll="ls -lah"\nalias update="sudo apt update && sudo apt upgrade"\nalias gs="git status"'}],
  [{desc:'Alias con funciones',cmd:'mkcd() {\n    mkdir -p "$1" && cd "$1"\n}\n# Guardar en .bashrc para persistencia'}],
  [{desc:'Listar aliases',cmd:'alias  # Lista todos los aliases'}],
  [{error:'Alias no persisten',solution:'Guarda los aliases en ~/.bashrc o ~/.bash_aliases para que persistan entre sesiones.'}],
  ['Los aliases no funcionan en scripts (solo en interactive shell)','Las funciones son más potentes que los aliases','alias ...="..." requiere comillas'],
  ['bash-history','bash-functions','bash-completion'],
  [{q:'¿alias o función?',a:'Alias es para comandos simples. Función para lógica compleja: argumentos, condicionales, loops.'}],
  [{title:'GNU Bash Manual - Aliases',href:'https://www.gnu.org/software/bash/manual/html_node/Aliases.html'}]);

// 25. bash-history
add('bash-history','History','Gestiona el historial de comandos.',
  'Bash almacena el historial de comandos en <code>~/.bash_history</code>. Puedes buscar, repetir y manipular comandos anteriores.',
  'history\nctrl+r\n!!\n!n',
  [{flag:'history',description:'Muestra el historial'},{flag:'!!',description:'Repite el último comando'},{flag:'!n',description:'Repite el comando N'},{flag:'!string',description:'Repite el último comando que empieza con string'},{flag:'ctrl+r',description:'Búsqueda inversa en el historial'}],
  [{desc:'Ver historial',cmd:'history\nhistory | tail -20\nhistory | grep "git"'}],
  [{desc:'Repetir comandos',cmd:'sudo !!          # Repite último con sudo\n!git             # Repite último comando que empieza con git\n!grep:p          # Repite último grep'}],
  [{desc:'Búsqueda',cmd:'# Ctrl+R y escribe para buscar\n# Ctrl+R de nuevo para siguiente resultado\n# Ctrl+G para cancelar'}],
  [{error:'Historial no persiste',solution:'Verifica HISTSIZE y HISTFILESIZE están configurados, y que ~/.bash_history sea escribible.'}],
  ['HISTSIZE controla cuántos comandos guardar en memoria','HISTCONTROL=ignoreboth ignora duplicados y espacios','ctrl+r es la forma más rápida de buscar en historial'],
  ['bash-alias','bash-scripting-basics','bash-completion'],
  [{q:'¿Cómo buscar en historial?',a:'Ctrl+R para búsqueda inversa interactiva, o history | grep "patrón" para búsqueda de texto.'}],
  [{title:'GNU Bash Manual - History',href:'https://www.gnu.org/software/bash/manual/html_node/Bash-History-Facilities.html'}]);

// 26. bash-completion
add('bash-completion','Tab Completion','Autocompletado de comandos y rutas.',
  'El autocompletado con Tab completa comandos, rutas, y nombres de archivos automáticamente. Es una de las características más productivas de Bash.',
  '# Presiona Tab para autocompletar\n# Presiona Tab dos veces para ver opciones',
  [{flag:'Tab',description:'Autocompleta comandos, rutas, y argumentos'},{flag:'Tab Tab',description:'Muestra todas las opciones disponibles'}],
  [{desc:'Autocompletado básico',cmd:'# Escribe: ls /et<TAB>\n# Se completa a: ls /etc/\n\n# Escribe: cd Doc<TAB>\n# Se completa a: cd Documents/'}],
  [{desc:'Autocompletado de comandos',cmd:'# Escribe: gi<TAB>\n# Se completa a: git (si hay un solo match)\n# Presiona Tab dos veces para ver: gimp git gnuplot'}],
  [{desc:'Programable completion',cmd:'complete -W "start stop restart" myservice\n# myservice <TAB> muestra: start stop restart'}],
  [{error:'Tab no funciona',solution:'Verifica que bash-completion esté instalado y cargado en .bashrc.'}],
  ['Doble Tab muestra todas las opciones','bash-completion agrega completado para comandos específicos','Puedes crear completado personalizado con complete -F'],
  ['bash-alias','bash-history','bash-variables'],
  [{q:'¿Cómo agregar completado personalizado?',a:'complete -F _funcion mi_comando, donde _funcion genera las opciones.'}],
  [{title:'GNU Bash Manual - Programmable Completion',href:'https://www.gnu.org/software/bash/manual/html_node/Programmable-Completion.html'}]);

// 27. bash-debugging
add('bash-debugging','Debugging (set -x)','Depura scripts con traza de ejecución.',
  'Bash ofrece herramientas para depurar: <code>set -x</code> muestra cada comando antes de ejecutarlo, <code>set -e</code> sale al primer error, y <code>set -u</code> error en variables no definidas.',
  'set -x  # Activa traza\nset -e  # Sale al primer error\nset -u  # Error en variables undefinidas\nset -o pipefail',
  [{flag:'set -x',description:'Imprime cada comando antes de ejecutarlo (traza)'},{flag:'set -e',description:'Sale del script si cualquier comando falla'},{flag:'set -u',description:'Error si se usa una variable no definida'},{flag:'set -o pipefail',description:'Fall pipe si algún comando falla'}],
  [{desc:'Trazas',cmd:'#!/bin/bash\nset -x\necho "Inicio"\nls /noexiste 2>/dev/null\necho "Fin"'}],
  [{desc:'Modo estricto',cmd:'#!/bin/bash\nset -euo pipefail\n\n# El script sale si:\n# - Un comando falla (-e)\n# - Se usa variable no definida (-u)\n# - Un pipe falla (pipefail)'}],
  [{desc:'Debugging condicional',cmd:'DEBUG=1\n[ "$DEBUG" -eq 1 ] && set -x\n# O: DEBUG=${DEBUG:-0}\n[ "$DEBUG" -eq 1 ] && echo "Debug mode"'}],
  [{error:'set -e y comandos condicionales',solution:'comando || true evita que set -e salga por un comando esperado a fallar.'}],
  ['set -euo pipefail es el estándar para scripts robustos','PS4="+ " hace el tracing más legible','set -x antes de un problema, set +x después'],
  ['bash-exit-codes','bash-trap','bash-scripting-basics'],
  [{q:'¿set -e o trap?',a:'set -e sale al primer error. trap ERR ejecuta código. Combínalos para máxima robustez.'}],
  [{title:'GNU Bash Manual - The Set Builtin',href:'https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html'}]);

// 28. bash-scripting-basics
add('bash-scripting-basics','Scripting Basics','Fundamentos de scripts Bash.',
  'Un script Bash es una secuencia de comandos guardada en un archivo ejecutable. La línea <code>#!/bin/bash</code> (shebang) indica que se ejecuta con Bash.',
  '#!/bin/bash\nset -euo pipefail\n\n# Tu script aquí',
  [{flag:'#!/bin/bash',description:'Shebang: indica el intérprete'},{flag:'set -euo pipefail',description:'Modo estricto para scripts robustos'},{flag:'chmod +x',description:'Hace el archivo ejecutable'}],
  [{desc:'Script básico',cmd:'#!/bin/bash\necho "Hola, $1!"\n# Ejecutar: ./script.sh Ana'}],
  [{desc:'Con verificación de argumentos',cmd:'#!/bin/bash\nif [ $# -eq 0 ]; then\n    echo "Uso: $0 <nombre>"\n    exit 1\nfi\necho "Hola, $1!"'}],
  [{desc:'Con manejo de errores',cmd:'#!/bin/bash\nset -euo pipefail\n\nlog() { echo "[$(date +\'%Y-%m-%d %H:%M:%S\')] $*"; }\n\nlog "Iniciando..."\n# ... código ...\nlog "Completado"'}],
  [{error:'Script no ejecutable',solution:'chmod +x script.sh y verifica que el shebang sea correcto.'}],
  ['Siempre empieza con #!/bin/bash y set -euo pipefail','Usa "$@" para pasar todos los argumentos','Guarda funciones comunes en un archivo fuente'],
  ['bash-exit-codes','bash-debugging','bash-functions'],
  [{q:'¿Cómo recibir argumentos?',a:'$1 primer argumento, $@ todos, $# cantidad, $0 nombre del script.'}],
  [{title:'Bash Scripting Tutorial',href:'https://www.shellscript.sh/'}]);

// 29. bash-getopts
add('bash-getopts','getopts','Parsea argumentos de línea de comandos.',
  '<code>getopts</code> procesa argumentos de línea de comandos estilo Unix (con <code>-</code>). Es la forma estándar de Bash para parsing de opciones.',
  'while getopts "o:vh" opt; do\n    case $opt in\n        o) OUTPUT="$OPTARG" ;;\n        v) VERBOSE=1 ;;\n        h) usage ;;\n    esac\ndone',
  [{flag:'getopts string',description:'Define las opciones válidas (ej: "o:vh" = o con valor, v, h)'},{flag:'OPTARG',description:'Contiene el argumento de la opción actual'},{flag:'OPTIND',description:'Índice de la siguiente opción a procesar'}],
  [{desc:'Parseo básico',cmd:'#!/bin/bash\nOUTPUT=""\nVERBOSE=0\n\nwhile getopts "o:vh" opt; do\n    case $opt in\n        o) OUTPUT="$OPTARG" ;;\n        v) VERBOSE=1 ;;\n        h) echo "Uso: $0 [-o archivo] [-v] [-h]"; exit 0 ;;\n        ?) exit 1 ;;\n    esac\ndone\n\necho "Output: $OUTPUT, Verbose: $VERBOSE"'}],
  [{desc:'Opciones obligatorias',cmd:'# : al inicio suprime mensajes de error\ncase "$opt" in\n    o) [ -z "$OPTARG" ] && { echo "Falta argumento -o"; exit 1; } ;;\nesac'}],
  [{error:'getopts vs getopt',solution:'getopts es builtin de Bash (recomendado). getopt es externo y más potente pero menos portátil.'}],
  ['getopts es POSIX, getopt es más potente pero externo','OPTARG contiene el argumento de las opciones con :','Las opciones que empiezan con : no generan mensajes de error'],
  ['bash-case','bash-variables','bash-functions'],
  [{q:'¿getopts o manual?',a:'getopts para opciones -x estándar. Manual ($1, $2, shift) para argumentos posicionales complejos.'}],
  [{title:'GNU Bash Manual - getopts',href:'https://www.gnu.org/software/bash/manual/html_node/Parameter-Expansion.html'}]);

// 30. bash-cron
add('bash-cron','Cron Jobs','Programa tareas recurrentes con cron.',
  '<code>cron</code> es el demonio de planificación de tareas de Unix. Las tareas se definen en <code>crontab</code> con expresiones de tiempo: minuto, hora, día, mes, día de semana.',
  '# Editar crontab:\ncrontab -e\n\n# Formato:\n# min hora dia mes dia_semana comando\n\n* * * * * /ruta/comando',
  [{flag:'* * * * *',description:'Cada minuto'},{flag:'0 * * * *',description:'Cada hora (minuto 0)'},{flag:'0 0 * * *',description:'Una vez al día (medianoche)'},{flag:'0 0 * * 0',description:'Una vez por semana (domingo)'},{flag:'@reboot',description:'Al iniciar el sistema'},{flag:'crontab -e',description:'Edita el crontab del usuario'},{flag:'crontab -l',description:'Lista las tareas programadas'}],
  [{desc:'Básico',cmd:'# Editar crontab\ncrontab -e\n\n# Ejemplo: backup diario a las 3am\n0 3 * * * /home/user/backup.sh\n\n# Cada 5 minutos\n*/5 * * * * /usr/bin/check-health.sh'}],
  [{desc:'Variables de entorno',cmd:'# En crontab\nMAILTO=user@email.com\nPATH=/usr/local/bin:/usr/bin:/bin\n\n0 3 * * * /scripts/backup.sh'}],
  [{desc:'Redirección de salida',cmd:'0 3 * * * /scripts/backup.sh >> /var/log/backup.log 2>&1'}],
  [{error:'Cron no ejecuta',solution:'Verifica permisos del script, rutas absolutas, y variables de entorno.'},{error:'No hay variables de entorno',solution:'cron tiene un entorno mínimo. Define PATH y variables al inicio del crontab.'}],
  ['Usa rutas absolutas en crontab','Redirige stdout y stderr a un archivo de log','cron no tiene variable de entorno completa: define PATH manualmente'],
  ['bash-background','bash-scripting-basics','bash-exit-codes'],
  [{q:'¿Cron o systemd timers?',a:'cron es más simple y tradicional. systemd timers ofrecen más control, logging con journalctl, y dependencias.'}],
  [{title:'Crontab Guru',href:'https://crontab.guru/'},{title:'GNU cron manual',href:'https://man7.org/linux/man-pages/man5/crontab.5.html'}]);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/bash.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Bash cheatsheet entries');
