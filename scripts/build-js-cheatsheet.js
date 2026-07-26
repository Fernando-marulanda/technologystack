const fs = require('fs');

let c = '';
const L = (s) => { c += s + '\n'; };

L("const fs = require('fs');");
L("const data = {};");
L("");
L("const JS_ICON = '<path d=\"M4 3l1.5 16L12 21l6.5-2L20 3H4z\"/><path d=\"M9 9h3v6H9z\"/>';");
L("");
L("function svg(icon) {");
L("  return '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">' + icon + '</svg>';");
L("}");
L("");
L("function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, resources) {");
L("  data[id] = {");
L("    id: id, title: title, description: desc, category: 'JavaScript',");
L("    icon: svg(JS_ICON),");
L("    introduction: intro, syntax: syntax, options: opts,");
L("    basicExamples: basic, advancedExamples: adv,");
L("    commonErrors: errors, bestPractices: practices,");
L("    relatedCommands: related,");
L("    resources: resources || [{title: 'MDN Web Docs - ' + title, href: 'https://developer.mozilla.org/es/docs/Web/JavaScript'}],");
L("    faq: faq");
L("  };");
L("}");
L("");

// Helper to build add() calls
function addEntry(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, resources) {
  function jsonArr(arr) { return JSON.stringify(arr); }
  const resStr = resources ? jsonArr(resources) : 'undefined';
  L(`add(${JSON.stringify(id)},${JSON.stringify(title)},${JSON.stringify(desc)},`);
  L(`  ${JSON.stringify(intro)},`);
  L(`  ${JSON.stringify(syntax)},`);
  L(`  ${jsonArr(opts)},`);
  L(`  ${jsonArr(basic)},`);
  L(`  ${jsonArr(adv)},`);
  L(`  ${jsonArr(errors)},`);
  L(`  ${jsonArr(practices)},`);
  L(`  ${jsonArr(related)},`);
  L(`  ${jsonArr(faq)}${resources ? ',' + jsonArr(resources) : ''});`);
  L("");
}

// ==========================================
// 1. Variables
// ==========================================
addEntry('js-variables','Variables','Declara y gestiona variables con let, const y var.',
  'Las variables en JavaScript son contenedores para almacenar valores. <code>let</code> declara variables con alcance de bloque reasignables. <code>const</code> declara constantes no reasignables. <code>var</code> es la forma legacy con alcance de funcion y elevacion (hoisting). Entender las diferencias es fundamental para escribir codigo moderno.',
  'let variable = valor;\nconst constante = valor;\nvar antigua = valor;',
  [{flag:'let',description:'Variable con alcance de bloque, reasignable'},{flag:'const',description:'Constante con alcance de bloque, no reasignable'},{flag:'var',description:'Variable con alcance de funcion, legacy'}],
  [{desc:'Declarar variable con let',cmd:'let nombre = "Ana";'},{desc:'Declarar constante',cmd:'const PI = 3.14159;'},{desc:'Reasignar variable let',cmd:'let x = 1; x = 2; console.log(x);'},{desc:'Declarar sin valor inicial',cmd:'let edad; console.log(edad);'}],
  [{desc:'Const no es reasignable',cmd:'const MAX = 100; MAX = 200; // TypeError'},{desc:'Alcance de bloque con let',cmd:'if (true) { let a = 1; } console.log(a); // ReferenceError'}],
  [{error:'TypeError: Assignment to constant variable',solution:'No puedes reasignar una constante. Usa let si necesitas cambiar el valor.'},{error:'undefined al usar variable sin inicializar',solution:'Las variables let/const estan en el temporal dead zone hasta su declaracion.'}],
  ['Prefiere const por defecto','Usa let solo cuando necesites reasignar','Nunca uses var en codigo moderno'],
  ['js-data-types','js-operators','js-destructuring'],
  [{q:'\u00bflet o const?',a:'Usa const por defecto. Cambia a let solo cuando necesites reasignar.'},{q:'\u00bfPor que no usar var?',a:'var tiene alcance de funcion, causa errores con hoisting y no es recomendado.'}]);

// ==========================================
// 2. Data Types
// ==========================================
addEntry('js-data-types','Data Types','Los tipos de datos primitivos y compuestos de JavaScript.',
  'JavaScript es de tipado dinamico. Tipos primitivos: <code>string</code>, <code>number</code>, <code>bigint</code>, <code>boolean</code>, <code>undefined</code>, <code>null</code>, <code>symbol</code>. Tipo compuesto: <code>object</code> (arrays, funciones, fechas). Usa <code>typeof</code> para verificar tipos.',
  'typeof valor;\nNumber(valor);\nString(valor);',
  [{flag:'string',description:'Cadena de texto'},{flag:'number',description:'Numeros, Infinity, NaN'},{flag:'boolean',description:'true o false'},{flag:'object',description:'Objetos, arrays, funciones'},{flag:'symbol',description:'Identificador unico'}],
  [{desc:'Verificar tipo con typeof',cmd:'typeof "hola"; // "string"'},{desc:'Number y conversion',cmd:'Number("42"); // 42'},{desc:'String y conversion',cmd:'String(100); // "100"'},{desc:'Verificar NaN',cmd:'Number.isNaN(NaN); // true'}],
  [{desc:'Igualdad estricta vs abstracta',cmd:'"5" == 5; // true\n"5" === 5; // false'},{desc:'Verificar tipo con toString',cmd:'Object.prototype.toString.call([]); // "[object Array]"'}],
  [{error:'NaN unexpected',solution:'NaN resulta de operaciones invalidas. Usa Number.isNaN().'},{error:'undefined is not a function',solution:'Verifica que la funcion exista y que el tipo sea correcto.'}],
  ['Usa typeof para verificar tipos','Prefiere === sobre ==','Number.isFinite() es mejor que isFinite() global'],
  ['js-variables','js-operators'],
  [{q:'\u00bfnull vs undefined?',a:'null: ausencia intencional. undefined: ausencia por defecto.'}]);

// ==========================================
// 3. Operators
// ==========================================
addEntry('js-operators','Operators','Operadores aritmeticos, comparacion, logicos y asignacion.',
  'Los operadores <strong>aritmeticos</strong> (+, -, *, /, %, **) calculan. Los de <strong>comparacion</strong> (===, !==, >, <) comparan. Los <strong>logicos</strong> (&&, ||, !) combinan booleanos. El <strong>ternario</strong> (c ? v : f) es una condicion inline.',
  'a + b;\na === b;\na && b;\na ? b : c;',
  [{flag:'+',description:'Suma o concatenacion'},{flag:'===',description:'Igualdad estricta'},{flag:'&&',description:'Logico AND'},{flag:'||',description:'Logico OR'},{flag:'??',description:'Nullish coalescing'}],
  [{desc:'Aritmeticos',cmd:'console.log(10 + 3); // 13\nconsole.log(2 ** 5); // 32'},{desc:'Estricta vs abstracta',cmd:'console.log(5 === "5"); // false\nconsole.log(5 == "5"); // true'},{desc:'Ternario',cmd:'let tipo = edad >= 18 ? "adulto" : "menor";'},{desc:'|| y ??',cmd:'let n = usuario || "Anonimo";\nlet n2 = usuario ?? "Anonimo";'}],
  [{desc:'Optional chaining',cmd:'let y = a?.b?.c;'},{desc:'Spread en comparaciones',cmd:'let arr2 = [...arr1];\nconsole.log(arr1 === arr2); // false'}],
  [{error:'Cannot read property of undefined',solution:'Usa optional chaining (?.) o verifica existencia.'}],
  ['Siempre usa === en vez de ==','Conoce la diferencia entre || y ??','Usa optional chaining'],
  ['js-pattern-matching','js-nullish','js-data-types'],
  [{q:'\u00bf== o ===?',a:'=== compara valor Y tipo. == convierte tipos primero.'}]);

// ==========================================
// 4. if/else
// ==========================================
addEntry('js-if-else','if/else','Estructuras condicionales para tomar decisiones.',
  '<code>if/else</code> ejecuta codigo segun una condicion. JavaScript evalua truthy/falsy. Falsy: false, 0, "", null, undefined, NaN. <code>else if</code> agrega condiciones. El ternario (? :) es inline para condiciones simples.',
  'if (cond) {\n  // verdadero\n} else if (otra) {\n  // otra\n} else {\n  // defecto\n}',
  [{flag:'if',description:'Ejecuta si truthy'},{flag:'else if',description:'Otra condicion'},{desc:'else',description:'Por defecto'}],
  [{desc:'Condicion simple',cmd:'let e = 20;\nif (e >= 18) console.log("Mayor");\nelse console.log("Menor");'},{desc:'Multiples',cmd:'let n = 85;\nif (n >= 90) console.log("A");\nelse if (n >= 80) console.log("B");\nelse console.log("C");'},{desc:'Ternario',cmd:'let r = x > 5 ? "grande" : "pequeno";'},{desc:'Falsy values',cmd:'if ("") console.log("v");\nelse console.log("falsy");'}],
  [{desc:'Encadenar ternarios',cmd:'let g = n >= 90 ? "A" : n >= 80 ? "B" : "C";'},{desc:'Verificar existencia',cmd:'if (usuario) console.log(usuario.nombre);'}],
  [{error:'Comparaciones confusas',solution:'Evita anidar mas de 3 niveles. Refactoriza en funciones.'}],
  ['Prefiere ternario para expresiones simples','Evita anidar mas de 3 niveles','Verifica valores falsy'],
  ['js-switch','js-operators','js-try-catch'],
  [{q:'\u00bfTernario vs if?',a:'Ternario para expresiones simples. if/else para bloques multiples.'}]);

// ==========================================
// 5. switch
// ==========================================
addEntry('js-switch','switch','Seleccion multi-branch para multiples condiciones.',
  '<code>switch</code> evalua una expresion y ejecuta el caso coincidente. Usa <code>case</code> para valores, <code>break</code> para salir, <code>default</code> por defecto. Sin break hace fall-through.',
  'switch (exp) {\n  case v1:\n    break;\n  default:\n}',
  [{flag:'case',description:'Compara con la expresion'},{flag:'break',description:'Termina el switch'},{flag:'default',description:'Por defecto'}],
  [{desc:'Switch basico',cmd:'let d = 2;\nswitch (d) {\n  case 1: console.log("L"); break;\n  case 2: console.log("M"); break;\n  default: console.log("Otro");\n}'},{desc:'Fall-through',cmd:'switch (mes) {\n  case 12: case 1: case 2:\n    console.log("Invierno"); break;\n}'},{desc:'Con expressions',cmd:'switch (true) {\n  case x > 0: console.log("+"); break;\n  case x < 0: console.log("-"); break;\n  default: console.log("0");\n}'},{desc:'Con strings',cmd:'switch (color) {\n  case "rojo": console.log("#f00"); break;\n}'}],
  [{desc:'Agrupar casos',cmd:'switch (Math.floor(Math.random()*3)) {\n  case 0: console.log("A"); break;\n  case 1: console.log("B"); break;\n}'}],
  [{error:'Olvidar break',solution:'Siempre agrega break o comenta fall-through.'},{error:'Comparacion estricta',solution:'switch usa ===. No confundas 0 con "0".'}],
  ['Siempre usa break','Considera objeto de mapa para cases simples','Ideal para comparar el mismo valor'],
  ['js-if-else','js-operators','js-objects'],
  [{q:'\u00bfswitch o if/else?',a:'switch para comparar el mismo valor. if/else mas flexible.'}]);

// ==========================================
// 6. for loop
// ==========================================
addEntry('js-for','for loop','Bucle clasico para repetir codigo.',
  'El bucle <code>for</code> tiene inicializacion, condicion e incremento. <code>for...in</code> itera propiedades de objetos. <code>break</code> y <code>continue</code> controlan el flujo.',
  'for (let i = 0; i < 10; i++) {\n  // codigo\n}',
  [{flag:'for',description:'Bucle clasico con contador'},{flag:'for...in',description:'Itera propiedades de objeto'},{flag:'break',description:'Termina el bucle'},{flag:'continue',description:'Salta a siguiente iteracion'}],
  [{desc:'Contar 0-9',cmd:'for (let i = 0; i < 10; i++) {\n  console.log(i);\n}'},{desc:'Iterar array',cmd:'let arr = ["a","b","c"];\nfor (let i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}'},{desc:'Bucle descendente',cmd:'for (let i = 10; i >= 0; i--) {\n  console.log(i);\n}'},{desc:'for...in',cmd:'let obj = {a:1, b:2};\nfor (let k in obj) console.log(k, obj[k]);'}],
  [{desc:'Multiples variables',cmd:'for (let i=0, j=10; i<j; i++, j--) {\n  console.log(i, j);\n}'},{desc:'Break y continue',cmd:'for (let i=0; i<100; i++) {\n  if (i % 2 !== 0) continue;\n  if (i > 10) break;\n  console.log(i);\n}'}],
  [{error:'Infinite loop',solution:'Verifica que la condicion se vuelva falsa y la variable se actualice.'},{error:'for...in con propiedades heredadas',solution:'Usa hasOwnProperty() o for...of con Object.keys().'}],
  ['Prefiere for...of para arrays','Usa break y continue para controlar flujo','Evita for...in en arrays'],
  ['js-while','js-for-of','js-arrays'],
  [{q:'\u00bfor vs for...of?',a:'for: mas flexible (controlas indice). for...of: mas limpio para valores.'}]);

// ==========================================
// 7. while loop
// ==========================================
addEntry('js-while','while loop','Bucle que ejecuta mientras una condicion sea verdadera.',
  '<code>while</code> verifica la condicion antes de cada iteracion. <code>do...while</code> ejecuta al menos una vez. Ideales cuando no conoces el numero de iteraciones.',
  'while (cond) {\n  // codigo\n}\n\ndo {\n  // codigo\n} while (cond);',
  [{flag:'while',description:'Ejecuta mientras condicion sea truthy'},{flag:'do...while',description:'Ejecuta al menos una vez'}],
  [{desc:'While basico',cmd:'let i = 0;\nwhile (i < 5) {\n  console.log(i);\n  i++;\n}'},{desc:'Do-while',cmd:'let intento = 0;\ndo {\n  intento++;\n  console.log("Intento:", intento);\n} while (intento < 3);'},{desc:'Leer input',cmd:'let input;\nwhile (input !== "salir") {\n  input = prompt("Escribe algo:");\n}'},{desc:'While con break',cmd:'let num = 0;\nwhile (true) {\n  if (num > 100) break;\n  num += 17;\n}'}],
  [{desc:'Buscar en lista',cmd:'let items = [1,3,7,15,30];\nlet i = 0;\nwhile (i < items.length && items[i] < 10) {\n  console.log(items[i]);\n  i++;\n}'}],
  [{error:'Bucle infinito',solution:'Asegurate de que la condicion se vuelva falsa.'},{error:'do-while ejecuta una vez',solution:'Si no necesitas ejecutar al menos una vez, usa while.'}],
  ['Verifica siempre que el bucle tiene salida','Usa while(true) con break para condiciones complejas','Prefiere for cuando conoces las iteraciones'],
  ['js-for','js-try-catch','js-functions'],
  [{q:'\u00bfwhile o for?',a:'for cuando conoces las iteraciones. while cuando depende de datos cambiantes.'}]);

// ==========================================
// 8. Functions
// ==========================================
addEntry('js-functions','Functions','Define y utiliza funciones para reutilizar codigo.',
  'Las funciones son bloques reutilizables. <code>declaracion</code> (hoisted), <code>expresion</code> (no hoisted), <code>arrow</code> (concisa, lexical this). Las funciones son ciudadanos de primera clase: se asignan, pasan y retornan.',
  'function nombre(params) {\n  return valor;\n}\nconst fn = function(p) { return p; };',
  [{flag:'function',description:'Declaracion con hoisting'},{flag:'expression',description:'Asignada a variable'},{flag:'IIFE',description:'Ejecutada inmediatamente'}],
  [{desc:'Declaracion basica',cmd:'function saludar(n) {\n  return "Hola, " + n;\n}\nconsole.log(saludar("Ana"));'},{desc:'Valores por defecto',cmd:'function greet(n = "Mundo") {\n  return `Hola, ${n}`;\n}'},{desc:'Funcion expresion',cmd:'const sumar = function(a, b) {\n  return a + b;\n};'},{desc:'Parametros rest',cmd:'function sumar(...nums) {\n  return nums.reduce((a,b) => a+b, 0);\n}'}],
  [{desc:'IIFE',cmd:'(function() {\n  console.log("Ejecutado inmediatamente");\n})();'},{desc:'Funcion como valor',cmd:'const ops = {\n  sum: (a,b) => a+b,\n  sub: (a,b) => a-b\n};\nconsole.log(ops.sum(5,3));'}],
  [{error:'is not a function',solution:'Verifica que la variable contenga una funcion.'},{error:'undefined parameters',solution:'Usa valores por defecto para evitar undefined.'}],
  ['Usa valores por defecto en parametros','Funciones de un solo return se simplifican con arrow','Nombra funciones de forma descriptiva'],
  ['js-arrow','js-closures','js-classes'],
  [{q:'\u00bfDeclaracion vs expresion?',a:'Declaraciones se elevan (puedes llamarlas antes). Expresiones no.'}]);

// ==========================================
// 9. Arrow Functions
// ==========================================
addEntry('js-arrow','Arrow Functions','Funciones compactas con sintaxis concisa y lexical this.',
  'Las <code>arrow functions</code> ofrecen sintaxis corta y no tienen su propio <code>this</code> (heredan del padre). Ideales para callbacks. No pueden usarse como constructores ni tienen <code>arguments</code>.',
  'const fn = (params) => expr;\nconst fn = (params) => {\n  return valor;\n};',
  [{flag:'=>',description:'Sintaxis arrow'},{flag:'Concise body',description:'Una expresion sin llaves'},{flag:'Lexical this',description:'Hereda this del padre'}],
  [{desc:'Basica',cmd:'const cuadrado = x => x * x;\nconsole.log(cuadrado(5));'},{desc:'Multiples params',cmd:'const sumar = (a, b) => a + b;\nconsole.log(sumar(3, 4));'},{desc:'Sin parametros',cmd:'const saludar = () => "Hola mundo";'},{desc:'Cuerpo con bloque',cmd:'const calc = (a, b) => {\n  const s = a + b;\n  const m = a * b;\n  return { s, m };\n};'}],
  [{desc:'Como callback',cmd:'let nums = [1,2,3,4];\nlet cuad = nums.map(x => x ** 2);'},{desc:'Lexical this',cmd:'const p = {\n  nombre: "Ana",\n  hablar: function() {\n    setTimeout(() => {\n      console.log(this.nombre);\n    }, 1000);\n  }\n};'}],
  [{error:'Cannot use as constructor',solution:'Las arrow functions no se usan con new.'},{error:'No tiene arguments',solution:'Usa rest parameters (...args).'}],
  ['Usa para callbacks y expresiones compactas','No las uses como metodos de objeto ni constructores','Hereda this del ambito padre'],
  ['js-functions','js-async-await','js-closures'],
  [{q:'\u00bfCuando NO usar arrow functions?',a:'Como metodos de objeto, constructores, o cuando necesites this propio.'}]);

// ==========================================
// 10. Spread / Rest
// ==========================================
addEntry('js-spread-rest','Spread / Rest','Operador de propagacion y parametros rest (...).',
  '<code>...</code> como <strong>spread</strong> expande iterables en elementos individuales. Como <strong>rest</strong> recoge multiples elementos en un array. Fundamental en JavaScript moderno.',
  'const copia = [...array];\nfunction fn(...args) {}\nconst [a, ...rest] = array;',
  [{flag:'spread',description:'Expande un iterable'},{flag:'rest',description:'Recoge en un array'}],
  [{desc:'Copiar array',cmd:'let orig = [1,2,3];\nlet copia = [...orig];'},{desc:'Combinar arrays',cmd:'let c = [...a, ...b];'},{desc:'Spread en llamadas',cmd:'Math.max(...[3,1,2]);'},{desc:'Rest en params',cmd:'function sum(...nums) {\n  return nums.reduce((a,b) => a+b, 0);\n}'}],
  [{desc:'Spread en objetos',cmd:'let c = {...defaults, color: "azul"};'},{desc:'Rest en destructuring',cmd:'let [p, ...r] = [1,2,3,4];\nconsole.log(r); // [2,3,4]'}],
  [{error:'Cannot spread non-iterable',solution:'Asegurate de que sea iterable (array, string, Map, Set).'}],
  ['Usa spread para copiar arrays/objetos inmutables','Rest reemplaza arguments','Funciona con arrays, objetos, strings, iterables'],
  ['js-destructuring','js-arrays','js-objects'],
  [{q:'\u00bfSpread vs Rest?',a:'Spread: de uno a muchos. Rest: de muchos a uno. Misma sintaxis, contexto diferente.'}]);

// ==========================================
// 11. Destructuring
// ==========================================
addEntry('js-destructuring','Destructuring','Extrae valores de arrays y objetos en variables.',
  'La desestructuracion permite extraer valores en variables individuales. Soporta valores por defecto, renombrado, anidamiento y parametros rest. Muy utilizada en JavaScript moderno.',
  'const { a, b } = obj;\nconst [x, y] = arr;\nconst { a: renamed } = obj;',
  [{flag:'{}',description:'Destructuring de objetos'},{flag:'[]',description:'Destructuring de arrays'},{flag:':',description:'Renombrar variables'},{flag:'=',description:'Valores por defecto'}],
  [{desc:'Objetos',cmd:'const {nombre, edad} = {nombre:"Ana", edad:25};'},{desc:'Arrays',cmd:'const [primero, segundo] = [10, 20, 30];'},{desc:'Renombrar',cmd:'const {nombre: fullName} = persona;'},{desc:'Defaults',cmd:'const {nombre, email = "N/A"} = persona;'}],
  [{desc:'Anidado',cmd:'const {address: {city}} = user;'},{desc:'Params destructurados',cmd:'function greet({nombre, edad = 0}) {\n  return `${nombre} tiene ${edad}`;\n}'}],
  [{error:'Cannot destructure property of undefined',solution:'La variable no existe. Usa defaults o verifica existencia.'}],
  ['Usa para extraer propiedades en una sola linea','Combina con defaults para opcionales','Destructuring anidado es muy legible'],
  ['js-spread-rest','js-objects','js-functions'],
  [{q:'\u00bfDestructuring vs acceso directo?',a:'Destructuring para multiples propiedades. Acceso directo para una sola o cuando puede ser undefined.'}]);

// ==========================================
// 12. Template Literals
// ==========================================
addEntry('js-template-literals','Template Literals','Cadenas con expresiones incrustadas y multiples lineas.',
  'Los <code>template literals</code> usan backticks y permiten <code>${expresion}</code>, multiples lineas, y plantillas marcadas (tagged templates) para procesamiento personalizado.',
  'const t = `Hola, ${nombre}!`;\nconst m = `linea1\nlinea2`;',
  [{flag:'``',description:'Backticks para template literals'},{flag:'${}',description:'Expresion incrustada'},{flag:'Tagged',description:'Funcion que procesa la plantilla'}],
  [{desc:'Interpolacion',cmd:'let n = "Ana";\nlet s = `Hola, ${n}!`;'},
   {desc:'Expresiones',cmd:'let a = 5, b = 10;\nconsole.log(`Suma: ${a + b}`);'},
   {desc:'Multiples lineas',cmd:'let h = `<div>\n  <h1>Titulo</h1>\n</div>`;'},
   {desc:'En map',cmd:'let items = ["a","b","c"];\nlet l = `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;'}],
  [{desc:'Tagged template',cmd:'function highlight(strings, ...vals) {\n  return strings.reduce((r, s, i) => {\n    return r + s + (vals[i] ? `<b>${vals[i]}</b>` : "");\n  }, "");\n}'},{desc:'Sanitizar HTML',cmd:'function safe(strings, ...vals) {\n  return strings.reduce((r, s, i) => {\n    let v = vals[i] ? String(vals[i]).replace(/</g, "&lt;") : "";\n    return r + s + v;\n  }, "");\n}'}],
  [{error:'Unexpected template string',solution:'Usa backticks, no comillas simples o dobles.'}],
  ['Usa en lugar de concatenacion con +','Tagged templates para sanitizacion','Soportan expresiones completas dentro de ${}'],
  ['js-string-methods','js-objects','js-arrays'],
  [{q:'\u00bfTemplate literals vs concatenacion?',a:'Template literals son mas legibles, soportan multiples lineas y expresiones.'}]);

// ==========================================
// 13. Arrays
// ==========================================
addEntry('js-arrays','Arrays','Colecciones ordenadas de elementos.',
  'Los arrays almacenan colecciones ordenadas. Son dinamicos, pueden contener tipos mixtos, y tienen metodos como push, pop, shift, unshift, splice, slice.',
  'const arr = [1, 2, 3];\narr.push(4);\narr.pop();\narr[0];',
  [{flag:'push/pop',description:'Agregar/quitar al final'},{flag:'unshift/shift',description:'Agregar/quitar al inicio'},{flag:'splice',description:'Agregar/eliminar/reeemplazar'},{flag:'slice',description:'Extraer porcion'}],
  [{desc:'Crear y acceder',cmd:'let f = ["manzana","naranja"];\nconsole.log(f[0]);'},
   {desc:'Push y pop',cmd:'f.push("fresa");\nf.pop();'},
   {desc:'Splice',cmd:'let n = [1,2,3,4,5];\nn.splice(2, 1);'},
   {desc:'Slice',cmd:'let c = [1,2,3,4].slice(1,3); // [2,3]'}],
  [{desc:'isArray e includes',cmd:'Array.isArray([1,2]); // true\n[1,2,3].includes(2); // true'},{desc:'indexOf y find',cmd:'[1,2,3].indexOf(2); // 1\n[1,2,3].find(x => x > 1); // 2'}],
  [{error:'Cannot read property of undefined',solution:'Verifica que el indice exista (0 a length-1).'},{error:'Mutating vs non-mutating',solution:'push/pop/splice modifican. slice/map/filter retornan nuevo.'}],
  ['Usa const para arrays','map/filter/reduce sobre for','includes() para verificar existencia'],
  ['js-array-methods','js-for-of','js-spread-rest'],
  [{q:'\u00bfsplice vs slice?',a:'splice MODIFICA el original. slice CREA nuevo array.'}]);

// ==========================================
// 14. Array Methods
// ==========================================
addEntry('js-array-methods','Array Methods','Metodos funcionales: map, filter, reduce, find.',
  '<code>map</code> transforma. <code>filter</code> selecciona. <code>reduce</code> agrega. <code>find</code> busca primero. <code>some/every</code> verifican. No modifican el original.',
  'arr.map(x => x * 2);\narr.filter(x => x > 5);\narr.reduce((a, x) => a + x, 0);',
  [{flag:'map',description:'Transforma cada elemento'},{flag:'filter',description:'Filtra por condicion'},{flag:'reduce',description:'Reduce a un valor'},{flag:'find',description:'Primer elemento que cumple'}],
  [{desc:'Map',cmd:'[1,2,3,4].map(x => x * 2); // [2,4,6,8]'},
   {desc:'Filter',cmd:'[15,22,17,30].filter(e => e >= 18); // [22,30]'},
   {desc:'Reduce',cmd:'[10,20,30].reduce((a,p) => a+p, 0); // 60'},
   {desc:'Find',cmd:'[{id:1,n:"A"},{id:2,n:"L"}].find(u => u.id===2);'}],
  [{desc:'Encadenar',cmd:'nums.filter(x=>x>2).map(x=>x*10).reduce((a,b)=>a+b,0);'},
   {desc:'some y every',cmd:'[2,4,6,8].every(x => x%2===0); // true\n[2,4,6,8].some(x => x>5); // true'}],
  [{error:'reduce sin valor inicial',solution:'Siempre proporciona valor inicial en reduce.'}],
  ['Encadena map/filter/reduce para pipelines','Siempre valor inicial en reduce','findIndex cuando necesitas indice'],
  ['js-arrays','js-objects','js-for-of'],
  [{q:'\u00bfmap vs forEach?',a:'map retorna nuevo array. forEach solo ejecuta efecto secundario.'}]);

// ==========================================
// 15. for...of / for...in
// ==========================================
addEntry('js-for-of','for...of / for...in','Itera valores (of) y propiedades (in).',
  '<code>for...of</code> itera valores de iterables (arrays, strings, Map, Set). <code>for...in</code> itera claves enumerables de objetos.',
  'for (let v of iterable) {}\nfor (let k in obj) {}',
  [{flag:'for...of',description:'Itera valores de iterables'},{flag:'for...in',description:'Itera claves de objetos'}],
  [{desc:'for...of array',cmd:'for (let v of [10,20,30]) console.log(v);'},
   {desc:'for...of string',cmd:'for (let c of "Hola") console.log(c);'},
   {desc:'for...in objeto',cmd:'for (let k in {a:1,b:2}) console.log(k);'},
   {desc:'with entries',cmd:'for (let [i,v] of ["a","b","c"].entries()) console.log(i,v);'}],
  [{desc:'break en for...of',cmd:'for (let n of [1,2,3,4,5]) {\n  if (n > 3) break;\n  console.log(n);\n}'},{desc:'hasOwnProperty',cmd:'for (let k in obj) {\n  if (obj.hasOwnProperty(k)) console.log(k);\n}'}],
  [{error:'for...of is not iterable',solution:'Usa Object.keys/entries para objetos.'},{error:'for...in incluye heredadas',solution:'Filtra con hasOwnProperty o usa Object.keys().'}],
  ['Usa for...of para arrays/strings','for...in solo para objetos','Object.keys/entries/values para objetos'],
  ['js-for','js-iterators','js-arrays'],
  [{q:'\u00bfor...of en arrays vs for clasico?',a:'for...of mas limpio cuando no necesitas indice.'}]);


// ==========================================
// 16. Objects
// ==========================================
addEntry('js-objects','Objects','Crea y manipula objetos para estructurar datos.',
  'Los objetos almacenan pares clave-valor. Soportan propiedades computed, metodos, getters/setters, y campos privados (#). Se pasan por referencia.',
  'const obj = { clave: valor };',
  [{flag:'literal {}',description:'Sintaxis comun'},{flag:'computed keys',description:'Claves con []'},{flag:'shorthand',description:'Propiedad concisa'}],
  [{desc:'Literal',cmd:'let p = {\n  nombre: "Ana",\n  saludar() { return `Hola ${this.nombre}`; }\n};'},
   {desc:'Computed keys',cmd:'let c = "nombre";\nlet o = {[c]: "Ana"};'},
   {desc:'Shorthand',cmd:'let nombre = "Ana", edad = 25;\nlet p = {nombre, edad};'},
   {desc:'Acceso',cmd:'obj.a;    // punto\nobj["b"]; // corchetes'}],
  [{desc:'Anidadas',cmd:'user.address.city;'},
   {desc:'Destructuring',cmd:'let {nombre, ...resto} = {nombre:"A",edad:25,email:"a@b.com"};'}],
  [{error:'Cannot read property of undefined',solution:'Usa optional chaining (?.) o verifica con "in".'}],
  ['Usa Object.keys/values/entries','Pasados por referencia','Object.freeze() para inmutabilidad'],
  ['js-object-methods','js-json','js-destructuring'],
  [{q:'\u00bfComo verificar propiedad?',a:'"prop" in obj, hasOwnProperty("prop"), o obj.prop !== undefined.'}]);

// ==========================================
// 17. Object Methods
// ==========================================
addEntry('js-object-methods','Object Methods','Metodos estaticos: Object.keys, values, entries.',
  '<code>Object.keys()</code> retorna claves, <code>Object.values()</code> valores, <code>Object.entries()</code> pares [k,v]. <code>Object.assign()</code> combina, <code>Object.freeze()</code> inmuta, <code>Object.fromEntries()</code> crea desde arrays.',
  'Object.keys(obj);\nObject.values(obj);\nObject.entries(obj);',
  [{flag:'keys',description:'Array de claves'},{flag:'values',description:'Array de valores'},{flag:'entries',description:'Array de pares'},{flag:'assign',description:'Combina objetos'},{flag:'freeze',description:'Inmuta objeto'}],
  [{desc:'keys',cmd:'Object.keys({a:1,b:2}); // ["a","b"]'},
   {desc:'values',cmd:'Object.values({a:1,b:2}); // [1,2]'},
   {desc:'entries',cmd:'Object.entries({a:1,b:2}); // [["a",1],["b",2]]'},
   {desc:'assign',cmd:'Object.assign({}, {a:1}, {b:2});'}],
  [{desc:'freeze',cmd:'Object.freeze({port:3000});\nobj.port = 5000; // falla en strict'},{desc:'fromEntries',cmd:'Object.fromEntries([["a",1],["b",2]]);'}],
  [{error:'Cannot assign to read only',solution:'freeze no permite modificaciones en strict mode.'}],
  ['Object.entries ideal para iterar','fromEntries es inverso de entries','freeze es shallow'],
  ['js-objects','js-json','js-destructuring'],
  [{q:'\u00bffreeze vs seal?',a:'freeze: nada cambia. seal: modificar si, agregar/eliminar no.'}]);

// ==========================================
// 18. JSON
// ==========================================
addEntry('js-json','JSON','Parsea y serializa datos en formato JSON.',
  '<code>JSON.parse()</code> convierte string a objeto. <code>JSON.stringify()</code> convierte objeto a string. JSON maneja strings, numeros, booleans, null, arrays y objetos.',
  'JSON.parse(string);\nJSON.stringify(obj, null, 2);',
  [{flag:'parse',description:'String a objeto'},{flag:'stringify',description:'Objeto a string'},{flag:'replacer',description:'Funcion para filtrar'},{flag:'space',description:'Indentacion'}],
  [{desc:'Parsear',cmd:'let o = JSON.parse(\'{"n":"Ana","e":25}\');'},
   {desc:'Serializar',cmd:'let s = JSON.stringify({a:1,b:2});'},
   {desc:'Formateado',cmd:'JSON.stringify({a:1}, null, 2);'},
   {desc:'Clonar',cmd:'JSON.parse(JSON.stringify(orig));'}],
  [{desc:'Replacer',cmd:'JSON.stringify(obj, (k,v) => k==="b" ? undefined : v);'},
   {desc:'Reviver fechas',cmd:'JSON.parse(json, (k,v) => k==="f" ? new Date(v) : v);'}],
  [{error:'Unexpected token in JSON',solution:'Verifica formato, comillas dobles, sin trailing commas.'},{error:'Circular structure',solution:'Elimina referencias circulares antes de serializar.'}],
  ['JSON solo maneja tipos primitivos','Claves deben ser strings entre comillas dobles','JSON.parse con reviver para tipos custom'],
  ['js-objects','js-fetch','js-local-storage'],
  [{q:'\u00bfClonar profundamente?',a:'JSON.parse(JSON.stringify(obj)) para datos serializables. structuredClone() para complejos.'}]);

// ==========================================
// 19. Promises
// ==========================================
addEntry('js-promises','Promises','Maneja operaciones asincronas con Promise.',
  'Una <code>Promise</code> representa un resultado asincrono. Estados: pending, fulfilled, rejected. Metodos: <code>.then()</code>, <code>.catch()</code>, <code>.finally()</code>. <code>Promise.all()</code> resuelve multiples en paralelo.',
  'new Promise((resolve, reject) => {\n  resolve(valor);\n});\n.then(v => {}).catch(e => {});',
  [{flag:'resolve',description:'Resuelve la promesa'},{flag:'reject',description:'Rechaza la promesa'},{flag:'then',description:'Maneja exito'},{flag:'catch',description:'Maneja errores'},{flag:'Promise.all',description:'Paralelo'}],
  [{desc:'Crear Promise',cmd:'let p = new Promise((res, rej) => {\n  setTimeout(() => res("Listo!"), 1000);\n});\np.then(console.log);'},
   {desc:'Then y catch',cmd:'fetch(url)\n  .then(r => r.json())\n  .then(d => console.log(d))\n  .catch(e => console.error(e));'},
   {desc:'Promise.all',cmd:'Promise.all([fetch(u1), fetch(u2)])\n  .then(([r1,r2]) => console.log("Listas"));'},
   {desc:'Promise.race',cmd:'Promise.race([\n  fetch(url),\n  new Promise((_,r) => setTimeout(() => r("Timeout"), 5000))\n])'}],
  [{desc:'allSettled',cmd:'Promise.allSettled([Promise.resolve(1), Promise.reject("e")])\n  .then(r => r.forEach(x => console.log(x.status)));'},
   {desc:'Encadenar',cmd:'obtenerUsuario()\n  .then(u => obtenerPedidos(u.id))\n  .then(p => console.log(p));'}],
  [{error:'Unhandled Promise rejection',solution:'Siempre maneja errores con .catch() o try/catch.'}],
  ['Siempre maneja errores','Promise.all falla si una falla','Prefiere async/await sobre .then()'],
  ['js-async-await','js-fetch','js-error-handling'],
  [{q:'\u00bfall vs allSettled?',a:'all: falla si una falla. allSettled: retorna resultado de todas, sin importar fallos.'}]);

// ==========================================
// 20. async/await
// ==========================================
addEntry('js-async-await','async/await','Codigo asincrono que parece sincrono.',
  '<code>async</code> declara funcion asincrona que retorna Promise. <code>await</code> pausa hasta que una Promise se resuelva. Errores con <code>try/catch</code>. Mas legible que .then().',
  'async function fn() {\n  const r = await promesa;\n  return r;\n}',
  [{flag:'async',description:'Funcion asincrona'},{flag:'await',description:'Espera Promise'},{flag:'try/catch',description:'Maneja errores'}],
  [{desc:'Basica',cmd:'async function saludar() {\n  return "Hola mundo";\n}\nsaludar().then(console.log);'},
   {desc:'Con fetch',cmd:'async function datos() {\n  const r = await fetch("https://api.ejemplo.com");\n  const d = await r.json();\n  console.log(d);\n}'},
   {desc:'Errores',cmd:'async function cargar() {\n  try {\n    const r = await fetch(url);\n    return await r.json();\n  } catch(e) {\n    console.error("Error:", e);\n  }\n}'},
   {desc:'Paralelo',cmd:'const [u, p] = await Promise.all([\n  fetch("/api/users").then(r=>r.json()),\n  fetch("/api/posts").then(r=>r.json())\n]);'}],
  [{desc:'forEach NO espera',cmd:'// NO funciona:\n[1,2,3].forEach(async n => await proc(n));\n// Usa for...of:'},{desc:'for...of con await',cmd:'async function proc(items) {\n  for (const i of items) {\n    await procesar(i);\n  }\n}'}],
  [{error:'Await outside async',solution:'await solo dentro de funciones async.'},{error:'forEach no espera',solution:'Usa for...of o Promise.all.'}],
  ['Usa async/await sobre .then()','Siempre try/catch con await','Promise.all para paralelo'],
  ['js-promises','js-fetch','js-try-catch'],
  [{q:'\u00bfEs sincrono?',a:'No. Es azucar sintactico para promesas. Sigue siendo asincrono.'}]);

// ==========================================
// 21. try/catch
// ==========================================
addEntry('js-try-catch','try/catch','Maneja errores con try, catch y finally.',
  '<code>try</code> contiene codigo que puede fallar. <code>catch</code> maneja errores. <code>finally</code> siempre se ejecuta. <code>throw</code> lanza errores. Tipos: TypeError, ReferenceError, SyntaxError, RangeError.',
  'try {\n  // puede fallar\n} catch(e) {\n  // manejar error\n} finally {\n  // siempre\n}',
  [{flag:'try',description:'Codigo que puede fallar'},{flag:'catch',description:'Captura errores'},{flag:'finally',description:'Siempre se ejecuta'},{flag:'throw',description:'Lanza error'}],
  [{desc:'Basico',cmd:'try {\n  JSON.parse("invalido");\n} catch(e) {\n  console.error(e.message);\n}'},
   {desc:'Finally',cmd:'function proc() {\n  let r = abrir();\n  try { usar(r); }\n  finally { r.cerrar(); }\n}'},
   {desc:'Throw personalizado',cmd:'function div(a,b) {\n  if (b===0) throw new Error("Division por cero");\n  return a/b;\n}'},
   {desc:'Tipos',cmd:'try {\n  undeclaredVar;\n} catch(e) {\n  console.log(e instanceof ReferenceError);\n}'}],
  [{desc:'Error custom',cmd:'class ValidationError extends Error {\n  constructor(msg, field) {\n    super(msg);\n    this.field = field;\n  }\n}'},
   {desc:'Async errors',cmd:'async function safe() {\n  try {\n    let r = await fetch(url);\n    return await r.json();\n  } catch(e) {\n    return null;\n  }\n}'}],
  [{error:'Uncaught ReferenceError',solution:'Envuelve en try/catch.'}],
  ['Maneja errores en async','finally para liberar recursos','Crea errores personalizados'],
  ['js-error-handling','js-async-await','js-classes'],
  [{q:'\u00bfCuando throw?',a:'Cuando encuentres condiciones invalidas. No para control de flujo normal.'}]);

// ==========================================
// 22. Classes
// ==========================================
addEntry('js-classes','Classes','Programacion orientada a objetos con clases ES6.',
  'Las <code>clases</code> ofrecen sintaxis POO limpia. Incluyen constructores, metodos, estaticos, getters/setters y campos privados (#). Detras usan prototipos.',
  'class Persona {\n  constructor(nombre) {\n    this.nombre = nombre;\n  }\n  saludar() {\n    return `Hola ${this.nombre}`;\n  }\n}',
  [{flag:'class',description:'Declara clase'},{flag:'constructor',description:'Inicializa objetos'},{flag:'static',description:'Metodo de la clase'},{flag:'#',description:'Campos privados'}],
  [{desc:'Basica',cmd:'class Animal {\n  constructor(n) { this.n = n; }\n  hablar() { return `${this.n} hace ruido`; }\n}\nlet g = new Animal("Michi");'},
   {desc:'Estaticos',cmd:'class Calc {\n  static sum(a,b) { return a+b; }\n}\nCalc.sum(5,3);'},
   {desc:'Getters/Setters',cmd:'class P {\n  #edad;\n  get edad() { return this.#edad; }\n  set edad(v) {\n    if(v<0) throw new Error("Invalida");\n    this.#edad = v;\n  }\n}'},
   {desc:'Privados',cmd:'class Counter {\n  #count = 0;\n  increment() { this.#count++; }\n  get value() { return this.#count; }\n}'}],
  [{desc:'Encadenables',cmd:'class Builder {\n  #d = {};\n  set(k,v) { this.#d[k]=v; return this; }\n  build() { return {...this.#d}; }\n}\nnew Builder().set("a",1).set("b",2).build();'}],
  [{error:'Must call super first',solution:'En herencia, llama super() antes de this.'},{error:'new is required',solution:'Siempre usa new ClassName().'}],
  ['Usa # para privados','Estaticos para utilidades','Clases son azucar sobre prototipos'],
  ['js-inheritance','js-objects','js-functions'],
  [{q:'\u00bfClases vs prototipos?',a:'Clases mas legibles. Prototipos mas control pero verbosos.'}]);

// ==========================================
// 23. Inheritance
// ==========================================
addEntry('js-inheritance','Inheritance (extends)','Hereda propiedades y metodos con extends y super.',
  '<code>extends</code> hereda de otra clase. <code>super()</code> llama al constructor padre. Las clases hijas sobreescriben metodos y agregan nuevos.',
  'class Hijo extends Padre {\n  constructor(args) {\n    super(args);\n  }\n  metodo() {\n    super.metodo();\n  }\n}',
  [{flag:'extends',description:'Hereda de otra clase'},{flag:'super()',description:'Constructor del padre'},{flag:'super.metodo()',description:'Metodo del padre'}],
  [{desc:'Basica',cmd:'class Animal {\n  constructor(n) { this.n = n; }\n  hablar() { return `${this.n} ruido`; }\n}\nclass Perro extends Animal {\n  hablar() { return `${this.n} ladra`; }\n}\nlet r = new Perro("Rex");'},
   {desc:'Super constructor',cmd:'class Persona {\n  constructor(n, e) { this.n = n; this.e = e; }\n}\nclass Emp extends Persona {\n  constructor(n, e, emp) {\n    super(n, e);\n    this.emp = emp;\n  }\n}'},
   {desc:'Sobreescribir',cmd:'class List {\n  add(i) { this.items.push(i); }\n}\nclass Sorted extends List {\n  add(i) { super.add(i); this.items.sort(); }\n}'},
   {desc:'instanceof',cmd:'let r = new Perro("Rex");\nr instanceof Perro; // true\nr instanceof Animal; // true'}],
  [{desc:'Multi-nivel',cmd:'class Vehiculo {}\nclass Auto extends Vehiculo {}\nclass Tesla extends Auto {}'}],
  [{error:'Must call super before this',solution:'Siempre super() primero en constructor.'}],
  ['Siempre super() antes de this','extends para relacion es-un','Prefiere composicion cuando sea posible'],
  ['js-classes','js-objects'],
  [{q:'\u00bfHerencia o composicion?',a:'Herencia: acoplamiento fuerte. Composicion: mas flexible, construye combinando partes.'}]);

// ==========================================
// 24. ES Modules
// ==========================================
addEntry('js-modules','ES Modules (import/export)','Organiza y reutiliza codigo con import/export.',
  'Los <code>ES Modules</code> son el sistema oficial de modulos. <code>export</code> disponibiliza valores. <code>import</code> los trae. Existen nombradas y <code>default</code>. Modulos tienen scope propio.',
  'export const n = v;\nexport default fn;\nimport n from "mod";\nimport { n } from "mod";',
  [{flag:'export',description:'Exporta valor'},{flag:'export default',description:'Exporta por defecto'},{flag:'import',description:'Importa valores'},{flag:'import *',description:'Namespace completo'}],
  [{desc:'Export nombrada',cmd:'// math.js\nexport const PI = 3.14159;\nexport function sum(a,b) { return a+b; }'},
   {desc:'Default',cmd:'// logger.js\nexport default function log(m) {\n  console.log(m);\n}'},
   {desc:'Import',cmd:'import { PI, sum } from "./math.js";'},
   {desc:'Import default',cmd:'import log from "./logger.js";'}],
  [{desc:'Dinamico',cmd:'async function cargar() {\n  const m = await import("./mod.js");\n  m.funcion();\n}'},{desc:'Renombrar',cmd:'import { sum as add } from "./math.js";'}],
  [{error:'Cannot use import outside module',solution:'Agrega type="module" al script tag.'}],
  ['Usa named export por defecto','Modulos son auto-ejecutables','import() para carga dinamica'],
  ['js-classes','js-objects'],
  [{q:'\u00bfNamed vs default?',a:'Named: explicito, IDE sugiere. Default: flexible. Usa named por defecto.'}]);

// ==========================================
// 25. Closures
// ==========================================
addEntry('js-closures','Closures','Funciones que recuerdan su ambito exterior.',
  'Un <code>closure</code> es cuando una funcion accede a variables de su ambito exterior incluso despues de terminar. Base de data privacy, function factories y callbacks con estado.',
  'function crearContador() {\n  let count = 0;\n  return function() {\n    return ++count;\n  };\n}',
  [{flag:'Closure',description:'Captura variables del ambito'},{flag:'Scope lexico',description:'Variables se resuelven donde se define'},{flag:'Data privacy',description:'Variables inaccesibles'}],
  [{desc:'Basico',cmd:'function crearSaludo(s) {\n  return function(n) {\n    return `${s}, ${n}!`;\n  };\n}\nlet hola = crearSaludo("Hola");\nhola("Ana");'},
   {desc:'Contador',cmd:'function crearCont() {\n  let c = 0;\n  return {\n    inc: () => ++c,\n    get: () => c\n  };\n}'},
   {desc:'Loop problem',cmd:'for (var i=0; i<3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n// Imprime 3,3,3. Solucion: usa let'},
   {desc:'IIFE',cmd:'let cont = (function() {\n  let c = 0;\n  return function() { return ++c; };\n})();'}],
  [{desc:'Module pattern',cmd:'let mod = (function() {\n  let priv = 0;\n  return {\n    inc: () => ++priv,\n    val: () => priv\n  };\n})();'}],
  [{error:'Variables inesperadas',solution:'Usa let en loops para scope por iteracion.'}],
  ['Closures = data privacy sin clases','let en loops para evitar bug clasico','Module pattern usa closures'],
  ['js-functions','js-classes','js-variables'],
  [{q:'\u00bfPor que son importantes?',a:'Permiten encapsular estado, funciones con memoria, y son base de modules, callbacks y functional programming.'}]);

// ==========================================
// 26. this keyword
// ==========================================
addEntry('js-this','this keyword','El contexto this en diferentes situaciones.',
  '<code>this</code> referencia el objeto ejecutando el codigo. En metodos: el objeto. En funciones regulares: global/undefined. En arrow: ambito padre. <code>call/apply/bind</code> manipulan this.',
  'obj.metodo();   // this = obj\nfuncion();      // this = global\n() => {};       // this = padre\nfuncion.call(obj);',
  [{flag:'call/apply',description:'Ejecuta con this especifico'},{flag:'bind',description:'Retorna funcion con this fijo'},{flag:'Arrow',description:'Hereda this del padre'}],
  [{desc:'Metodo objeto',cmd:'let p = {\n  n: "Ana",\n  saludar() {\n    console.log(`Hola ${this.n}`);\n  }\n};\np.saludar();'},
   {desc:'Problema',cmd:'let p = {\n  n: "Ana",\n  hablar: function() {\n    setTimeout(function() {\n      console.log(this.n); // undefined\n    }, 100);\n  }\n};'},
   {desc:'Solucion arrow',cmd:'let p = {\n  n: "Ana",\n  hablar: function() {\n    setTimeout(() => console.log(this.n), 100);\n  }\n};'},
   {desc:'bind/call/apply',cmd:'function sal() { console.log(`Hola ${this.n}`); }\nlet o = {n:"Luis"};\nsal.call(o);\nsal.apply(o);\nsal.bind(o)();'}],
  [{desc:'En clase',cmd:'class P {\n  constructor(n) { this.n = n; }\n  saludar() { console.log(`Soy ${this.n}`); }\n}'},
   {desc:'En eventos',cmd:'btn.addEventListener("click", function() {\n  console.log(this); // boton\n});\nbtn.addEventListener("click", () => {\n  console.log(this); // ambito exterior\n});'}],
  [{error:'Cannot read property of undefined',solution:'Verifica contexto de this. Usa bind o arrow.'}],
  ['Arrow NO tiene propio this','bind crea copia con this fijo','En clases, this = instancia'],
  ['js-arrow','js-classes','js-event-listeners'],
  [{q:'\u00bfcall vs apply vs bind?',a:'call: args individuales. apply: array. bind: retorna nueva funcion.'}]);

// ==========================================
// 27. Event Listeners
// ==========================================
addEntry('js-event-listeners','Event Listeners','Escucha y responde a eventos del DOM.',
  '<code>addEventListener()</code> registra handlers. El objeto <code>Event</code> contiene info del evento. <strong>Event delegation</strong> optimiza escuchando en el padre.',
  'el.addEventListener("evento", handler, opts);\nel.removeEventListener("evento", handler);',
  [{flag:'addEventListener',description:'Registra listener'},{flag:'removeEventListener',description:'Elimina listener'},{flag:'Event object',description:'Info del evento'},{flag:'options',description:'{once, capture, passive}'}],
  [{desc:'Click',cmd:'btn.addEventListener("click", function(e) {\n  console.log("Clicked!", e.target);\n});'},
   {desc:'Teclado',cmd:'document.addEventListener("keydown", (e) => {\n  console.log("Tecla:", e.key);\n  if (e.key === "Escape") cerrar();\n});'},
   {desc:'Once',cmd:'btn.addEventListener("click", handler, { once: true });'},
   {desc:'Delegation',cmd:'document.querySelector("#lista").addEventListener("click", (e) => {\n  if (e.target.matches("li")) console.log(e.target.textContent);\n});'}],
  [{desc:'Prevent default',cmd:'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n});'},{desc:'Remover',cmd:'function h() { console.log("ok"); }\nbtn.addEventListener("click", h);\nbtn.removeEventListener("click", h);'}],
  [{error:'Handler never fires',solution:'Verifica que el exista en DOM al registrar.'}],
  ['Delegation para listas dinamicas','{once:true} para un solo uso','Arrow o bind para contexto'],
  ['js-dom','js-querySelector','js-this'],
  [{q:'\u00bfDelegacion de eventos?',a:'Listener en padre en lugar de cada hijo. Mas eficiente, funciona con elementos dinamicos.'}]);

// ==========================================
// 28. DOM Manipulation
// ==========================================
addEntry('js-dom','DOM Manipulation','Interactua con el Document Object Model.',
  'El DOM es un arbol representando HTML. JavaScript lo modifica con <code>getElementById</code>, <code>createElement</code>, <code>appendChild</code>, <code>textContent</code>.',
  'document.getElementById("id");\ndocument.createElement("div");\npadre.appendChild(hijo);',
  [{flag:'getElementById',description:'Selecciona por ID'},{flag:'createElement',description:'Crea elemento'},{flag:'appendChild',description:'Agrega hijo'},{flag:'textContent',description:'Contenido texto'}],
  [{desc:'Seleccionar y modificar',cmd:'let t = document.getElementById("t");\nt.textContent = "Nuevo";\nt.style.color = "blue";'},
   {desc:'Crear y agregar',cmd:'let d = document.createElement("div");\nd.textContent = "Hola";\ndocument.body.appendChild(d);'},
   {desc:'Atributos',cmd:'let a = document.querySelector("a");\na.setAttribute("href", "https://x.com");\na.classList.add("activo");'},
   {desc:'Eliminar',cmd:'document.getElementById("old").remove();'}],
  [{desc:'Insertar antes',cmd:'let n = document.createElement("li");\nn.textContent = "Nuevo";\nlet l = document.querySelector("ul");\nl.insertBefore(n, l.firstChild);'},
   {desc:'Clonar',cmd:'let c = document.querySelector(".card").cloneNode(true);\ndocument.body.appendChild(c);'}],
  [{error:'Cannot read property of null',solution:'Elemento no existe. Ejecuta script despues de DOMContentLoaded.'}],
  ['Prefiere querySelector','textContent sobre innerHTML para XSS','Modifica DOM lo minimo posible'],
  ['js-querySelector','js-event-listeners','js-fetch'],
  [{q:'\u00bftextContent vs innerHTML?',a:'textContent: texto seguro. innerHTML: puede ser vulnerable a XSS.'}]);

// ==========================================
// 29. querySelector
// ==========================================
addEntry('js-querySelector','querySelector','Selecciona elementos con selectores CSS.',
  '<code>querySelector()</code> retorna el primer elemento. <code>querySelectorAll()</code> retorna todos como NodeList. Mas flexibles que getElementsByTagName.',
  'document.querySelector(".clase");\ndocument.querySelectorAll("sel");',
  [{flag:'querySelector',description:'Primer elemento'},{flag:'querySelectorAll',description:'Todos los elementos'},{flag:'matches',description:'Verifica coincidencia'}],
  [{desc:'Basico',cmd:'let h = document.querySelector("h1");\nlet items = document.querySelectorAll(".item");'},
   {desc:'Complejos',cmd:'document.querySelector("#form button[type=submit]");\ndocument.querySelectorAll("li.activo");'},
   {desc:'Iterar NodeList',cmd:'document.querySelectorAll("p").forEach(p => {\n  p.style.color = "red";\n});'},
   {desc:'matches',cmd:'let e = document.querySelector("li");\ne.matches(".activo"); // true/false'}],
  [{desc:'Pseudo-clases',cmd:'document.querySelector("ul li:first-child");'},
   {desc:'closest',cmd:'let card = btn.closest(".card");'}],
  [{error:'querySelector returns null',solution:'No hay coincidencia. Verifica selector.'}],
  ['querySelectorAll retorna NodeList (no array)','closest para navegar hacia arriba','Selectores CSS son expresivos'],
  ['js-dom','js-event-listeners'],
  [{q:'\u00bfquerySelector vs getElementById?',a:'querySelector: mas flexible (CSS). getElementById: mas rapido por ID.'}]);

// ==========================================
// 30. Fetch API
// ==========================================
addEntry('js-fetch','Fetch API','Peticiones HTTP modernas con fetch.',
  'La <code>Fetch API</code> retorna una Promise con Response. Mas flexible que XMLHttpRequest. Combinada con async/await ofrece sintaxis limpia.',
  'fetch(url)\n  .then(r => r.json())\n  .then(d => console.log(d));',
  [{flag:'GET',description:'Obtiene datos'},{flag:'POST',description:'Envia datos'},{flag:'headers',description:'Cabeceras'},{flag:'body',description:'Cuerpo'}],
  [{desc:'GET',cmd:'fetch("/api/users")\n  .then(r => r.json())\n  .then(d => console.log(d));'},
   {desc:'POST JSON',cmd:'fetch("/api/users", {\n  method: "POST",\n  headers: {"Content-Type": "application/json"},\n  body: JSON.stringify({n: "Ana"})\n}).then(r => r.json());'},
   {desc:'Async/await',cmd:'async function getUsers() {\n  try {\n    const r = await fetch("/api/users");\n    if (!r.ok) throw new Error(r.statusText);\n    return await r.json();\n  } catch(e) {\n    console.error(e);\n  }\n}'},
   {desc:'Headers',cmd:'fetch(url, {\n  headers: {\n    "Authorization": "Bearer token",\n    "Accept": "application/json"\n  }\n});'}],
  [{desc:'AbortController',cmd:'const c = new AbortController();\nsetTimeout(() => c.abort(), 5000);\nfetch(url, {signal: c.signal});'},
   {desc:'Subir archivo',cmd:'const fd = new FormData();\nfd.append("file", archivo);\nfetch("/upload", {method:"POST", body:fd});'}],
  [{error:'Failed to fetch',solution:'Verifica URL, CORS, conexion.'},{error:'Status 4xx/5xx',solution:'fetch no rechaza en errores HTTP. Verifica res.ok.'}],
  ['Verifica res.ok antes de procesar','AbortController para timeouts','Body debe ser string o FormData'],
  ['js-async-await','js-json','js-error-handling'],
  [{q:'\u00bffetch vs XMLHttpRequest?',a:'fetch: moderno, Promises. XHR: legacy.'}]);

// ==========================================
// 31. Map and Set
// ==========================================
addEntry('js-map-set','Map and Set','Colecciones con Map (clave-valor) y Set (unicos).',
  '<code>Map</code>: pares clave-valor con claves de cualquier tipo. <code>Set</code>: valores unicos. Ambos mantienen orden e insertan eficientemente.',
  'const map = new Map();\nmap.set("k", "v");\nconst set = new Set([1,2,3]);',
  [{flag:'Map',description:'Clave-valor, claves任意'},{flag:'Set',description:'Valores unicos'}],
  [{desc:'Map',cmd:'let m = new Map();\nm.set("n", "Ana");\nm.get("n");'},
   {desc:'Set unicos',cmd:'let s = new Set([1,1,2,3,3]);\n[...s]; // [1,2,3]'},
   {desc:'Iterar Map',cmd:'for (let [k,v] of map) console.log(k,v);'},
   {desc:'Metodos',cmd:'m.has("n"); // true\nm.size; // 1\nm.delete("n");'}],
  [{desc:'Map a Object',cmd:'Object.fromEntries(map);'},
   {desc:'Set para filtrar',cmd:'[...new Set(tags)]; // elimina duplicados'}],
  [{error:'Map.get undefined',solution:'Clave no existe. Usa has() antes.'}],
  ['Map para claves no-string','Set para eliminar duplicados','Ambos iterables con for...of'],
  ['js-objects','js-arrays','js-weakmap'],
  [{q:'\u00bfMap vs Object?',a:'Map: claves任意 tipo, mejor rendimiento. Object: datos estructurados, soporta JSON.'}]);

// ==========================================
// 32. WeakMap and WeakSet
// ==========================================
addEntry('js-weakmap','WeakMap and WeakSet','Referencias debiles para gestion de memoria.',
  '<code>WeakMap</code> y <code>WeakSet</code> tienen referencias debiles: si no hay mas referencias, GC elimina la entrada. Ideales para metadata sin evitar liberacion. No son iterables.',
  'const wm = new WeakMap();\nwm.set(obj, "dato");\nconst ws = new WeakSet();\nws.add(obj);',
  [{flag:'WeakMap',description:'Clave-valor con claves objetos'},{flag:'WeakSet',description:'Valores unicos objetos'}],
  [{desc:'Metadata',cmd:'let p = new WeakMap();\nclass Persona {\n  constructor(n) { p.set(this, {n}); }\n  get n() { return p.get(this).n; }\n}'},
   {desc:'Tracking',cmd:'let v = new WeakSet();\nfunction proc(obj) {\n  if (v.has(obj)) return;\n  v.add(obj);\n}'},
   {desc:'DOM metadata',cmd:'let m = new WeakMap();\nlet btn = document.querySelector("button");\nm.set(btn, {clicks: 0});'},
   {desc:'Liberacion',cmd:'let obj = {d: "x"};\nlet wm = new WeakMap();\nw.set(obj, "m");\nobj = null; // GC elimina entrada'}],
  [{desc:'Cache',cmd:'let cache = new WeakMap();\nfunction proc(obj) {\n  if (cache.has(obj)) return cache.get(obj);\n  let r = compleja(obj);\n  cache.set(obj, r);\n  return r;\n}'}],
  [{error:'WeakMap not iterable',solution:'No soporta for...of, keys(), values(). Usa Object.entries() en su lugar.'}],
  ['WeakMap para metadata sin leak','WeakSet para tracking','No son iterables'],
  ['js-map-set','js-objects'],
  [{q:'\u00bfWeakMap vs Map?',a:'WeakMap: claves son objetos, referencias debiles, no iterable. Map: iterable, size, cualquier clave.'}]);

// ==========================================
// 33. Proxy
// ==========================================
addEntry('js-proxy','Proxy','Intercepta operaciones en objetos con traps personalizados.',
  'Un <code>Proxy</code> envuelve un objeto y permite interceptar operaciones como acceso a propiedades, asignacion y eliminacion. Util para validacion, logging, observabilidad y APIs reactivas.',
  'const proxy = new Proxy(target, handler);\nconst handler = {\n  get(obj, prop) { return Reflect.get(obj, prop); }\n};',
  [{flag:'get',description:'Intercepta lectura de propiedades'},{flag:'set',description:'Intercepta escritura'},{flag:'has',description:'Intercepta operador in'},{flag:'deleteProperty',description:'Intercepta delete'}],
  [{desc:'Basico',cmd:'let p = new Proxy({n: "Ana"}, {\n  get(t, prop) {\n    console.log(`Accediendo a ${prop}`);\n    return Reflect.get(t, prop);\n  }\n});\nconsole.log(p.n);'},
   {desc:'Validacion',cmd:'let v = new Proxy({}, {\n  set(t, prop, val) {\n    if (typeof val !== "number") throw new TypeError("Debe ser numero");\n    return Reflect.set(t, prop, val);\n  }\n});\nv.edad = 25; // ok\nv.edad = "x"; // TypeError'},
   {desc:'Observador',cmd:'function obs(obj) {\n  return new Proxy(obj, {\n    set(t, prop, val) {\n      console.log(`${prop} cambia de ${t[prop]} a ${val}`);\n      return Reflect.set(t, prop, val);\n    }\n  });\n}'},
   {desc:'has trap',cmd:'let p = new Proxy({a:1}, {\n  has(t, prop) {\n    return prop in t;\n  }\n});\n"a" in p; // true'}],
  [{desc:'Negacion de acceso',cmd:'let p = new Proxy({}, {\n  get() { return undefined; }\n});'},
   {desc:'Reactividad basica',cmd:'let data = new Proxy({}, {\n  set(t, prop, val) {\n    t[prop] = val;\n    actualizarUI(prop, val);\n    return true;\n  }\n});'}],
  [{error:'Invalid trap',solution:'Los traps deben retornar valores apropiados para cada operacion.'}],
  ['Proxy permite metaprogramacion','Reflect acompana cada trap','No usar en loops por rendimiento'],
  ['js-objects','js-proxy-reflect','js-iterators'],
  [{q:'\u00bfProxy vs Object.defineProperty?',a:'Proxy intercepta CUALQUIER operacion. defineProperty solo get/set de propiedades especificas.'}]);

// ==========================================
// 34. Generators
// ==========================================
addEntry('js-generators','Generators','Funciones que se pausan y reanudan con yield.',
  'Las <code>generators</code> son funciones con <code>function*</code> que usan <code>yield</code> para pausar la ejecucion. Retornan un iterador que se controla con <code>.next()</code>. Utiles para secuencias infinitas, lazy evaluation y flujos de datos.',
  'function* gen() {\n  yield 1;\n  yield 2;\n  return 3;\n}\nconst it = gen();\nit.next(); // {value:1, done:false}',
  [{flag:'function*',description:'Declara generator'},{flag:'yield',description:'Pausa y retorna valor'},{flag:'yield*',description:'Delega a otro generator'},{flag:'next()',description:'Reanuda ejecucion'}],
  [{desc:'Basico',cmd:'function* nums() {\n  yield 1;\n  yield 2;\n  yield 3;\n}\nlet it = nums();\nconsole.log(it.next()); // {value:1}\nconsole.log(it.next()); // {value:2}'},
   {desc:'Con return',cmd:'function* gen() {\n  yield 1;\n  return "fin";\n}\nlet it = gen();\nit.next(); // {value:1}\nit.next(); // {value:"fin", done:true}'},
   {desc:'Parametros',cmd:'function* greet(name) {\n  let n = yield "Cual es tu nombre?";\n  yield `Hola ${n}!`;\n}\nlet g = greet();\ng.next();\ng.next("Ana");'},
   {desc:'Fibonacci',cmd:'function* fib() {\n  let a = 0, b = 1;\n  while(true) {\n    yield a;\n    [a, b] = [b, a+b];\n  }\n}'}],
  [{desc:'Delegacion yield*',cmd:'function* all() {\n  yield* [1,2,3];\n  yield* gen();\n}'},
   {desc:'For...of con generators',cmd:'function* range(start, end) {\n  for (let i = start; i < end; i++) yield i;\n}\nfor (let n of range(0, 5)) console.log(n);'}],
  [{error:'Generator is already running',solution:'No llames next() mientras esta en ejecucion.'}],
  ['yield pausa la funcion','yield* delega a otro generator','for...of funciona con generators'],
  ['js-iterators','js-async-await','js-functions'],
  [{q:'\u00bfGenerators vs async/await?',a:'Generators: lazy evaluation, flujos. Async/await: operaciones asincronas. Pueden combinarse.'}]);

// ==========================================
// 35. Iterators
// ==========================================
addEntry('js-iterators','Iterators','Protocolo de iteracion: iterator y iterable.',
  'El protocolo <code>iterator</code> define <code>next()</code> retornando {value, done}. El protocolo <code>iterable</code> implementa <code>[Symbol.iterator]()</code>. Arrays, strings, Map, Set son iterables por defecto.',
  'const iterator = {\n  next() { return {value, done}; }\n};\n// Iterable:\nobj[Symbol.iterator]() { return iterator; }',
  [{flag:'next()',description:'Retorna siguiente valor'},{flag:'Symbol.iterator',description:'Define comportamiento iterable'},{flag:'done',description:'true cuando termina'}],
  [{desc:'Iterator personalizado',cmd:'let rango = {\n  [Symbol.iterator]() {\n    let n = 0;\n    return {\n      next() {\n        return n <= 5 ? {value: n++, done: false} : {done: true};\n      }\n    };\n  }\n};\nfor (let n of rango) console.log(n);'},
   {desc:'For...of usa iterators',cmd:'for (let v of [1,2,3]) {\n  // internamente llama [Symbol.iterator]().next()\n}'},
   {desc:'Generators son iterators',cmd:'function* gen() {\n  yield 1;\n  yield 2;\n}\nlet it = gen();\nit.next(); // {value:1, done:false}'},
   {desc:'String iterable',cmd:'for (let c of "Hola") {\n  console.log(c); // H, o, l, a\n}'}],
  [{desc:'Custom iterable class',cmd:'class Range {\n  constructor(s,e) { this.s=s; this.e=e; }\n  [Symbol.iterator]() {\n    let n = this.s;\n    const e = this.e;\n    return {\n      next() { return n<=e ? {value:n++, done:false} : {done:true}; }\n    };\n  }\n}\nfor (let n of new Range(1,5)) console.log(n);'}],
  [{error:'is not iterable',solution:'Implementa Symbol.iterator o usa un tipo iterable.'}],
  ['next() retorna {value, done}','for...of usa Symbol.iterator','Generators implementan el protocolo automaticamente'],
  ['js-generators','js-for-of','js-objects'],
  [{q:'\u00bfIterator vs iterable?',a:'Iterator: objeto con next(). Iterable: tiene Symbol.iterator que retorna un iterator.'}]);

// ==========================================
// 36. Symbol
// ==========================================
addEntry('js-symbol','Symbol','Identificadores unicos y simbolos bien conocidos.',
  'Los <code>Symbols</code> son primitivos unicos e inmutables. Se usan como claves de propiedades sin colisiones. Los <strong>well-known symbols</strong> (Symbol.iterator, Symbol.toPrimitive) modifican comportamiento de objetos.',
  'const sym = Symbol("descripcion");\nobj[sym] = "valor";',
  [{flag:'Symbol()',description:'Crea unico symbol'},{flag:'Symbol.for()',description:'Symbol global reutilizable'},{flag:'Symbol.iterator',description:'Protocolo de iteracion'},{flag:'Symbol.toPrimitive',description:'Conversion a primitivo'}],
  [{desc:'Symbol unico',cmd:'let s1 = Symbol("id");\nlet s2 = Symbol("id");\nconsole.log(s1 === s2); // false'},
   {desc:'Como clave',cmd:'let id = Symbol("id");\nlet user = {\n  [id]: 123,\n  nombre: "Ana"\n};\nconsole.log(user[id]);'},
   {desc:'Symbol.for global',cmd:'let s1 = Symbol.for("app.id");\nlet s2 = Symbol.for("app.id");\ns1 === s2; // true'},
   {desc:'Well-known: iterator',cmd:'class Rango {\n  [Symbol.iterator]() {\n    let n = 0;\n    return { next: () => n<=3 ? {value:n++, done:false} : {done:true} };\n  }\n}'}],
  [{desc:'toPrimitive',cmd:'let obj = {\n  [Symbol.toPrimitive](hint) {\n    return hint === "number" ? 42 : "obj";\n  }\n};\n+obj; // 42\n`${obj}`; // "obj"'},
   {desc:'Symbol.toStringTag',cmd:'class Coleccion {\n  get [Symbol.toStringTag]() { return "Coleccion"; }\n}\nObject.prototype.toString.call(new Coleccion());\n// "[object Coleccion]"'}],
  [{error:'Cannot convert Symbol to string',solution:'No concatentes symbols con strings. Usa String(sym) o .toString().'}],
  ['Symbol() crea unico, Symbol.for() comparte','Claves Symbol no aparecen en for...in/Object.keys','Well-known symbols modifican comportamiento nativo'],
  ['js-iterators','js-objects','js-proxy'],
  [{q:'\u00bfSymbol.for() vs Symbol?',a:'Symbol(): unico siempre. Symbol.for(): busca o crea globalmente, reutilizable.'}]);

// ==========================================
// 37. Regular Expressions
// ==========================================
addEntry('js-regex','Regular Expressions','Busqueda y manipulacion de patrones de texto.',
  'Las <code>expresiones regulares</code> buscan patrones en texto. Se crean con <code>/patron/flags</code> o <code>new RegExp()</code>. Metodos: test(), match(), replace(), split(). Flags: g (global), i (insensible), m (multilinea).',
  'const regex = /patron/flags;\nregex.test(string);\nstring.match(regex);\nstring.replace(regex, replacement);',
  [{flag:'g',description:'Global: todas las coincidencias'},{flag:'i',description:'Insensible a mayusculas'},{flag:'m',description:'Multilinea'},{flag:'test',description:'Retorna true/false'},{flag:'match',description:'Retorna coincidencias'}],
  [{desc:'test',cmd:'let r = /hello/i;\nr.test("Hello World"); // true'},
   {desc:'match',cmd:'"hola mundo".match(/\\w+/g); // ["hola","mundo"]'},
   {desc:'replace',cmd:'"Hello World".replace(/world/i, "JS"); // "Hello JS"'},
   {desc:'Grupos',cmd:'let m = "2025-01-15".match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nconsole.log(m[1], m[2], m[3]);'}],
  [{desc:'test multiples',cmd:'let emails = ["a@b.com", "no-email", "c@d.org"];\nlet r = /^[^@]+@[^@]+\\.[^@]+$/;\nemails.filter(e => r.test(e));'},
   {desc:'Capturas con nombres',cmd:'let r = /(?<year>\\d{4})-(?<month>\\d{2})/;\nlet m = "2025-01".match(r);\nconsole.log(m.groups.year);'}],
  [{error:'Invalid regular expression',solution:'Verifica la sintaxis del patron.'},{error:'Catastrophic backtracking',solution:'Evita patrones ambiguos como (a+)+ que pueden causar cuelgues.'}],
  ['Usa test() para verificar existencia','Grupos de captura para extraer partes','Flags g, i son las mas comunes'],
  ['js-string-methods','js-objects'],
  [{q:'\u00bftest vs match?',a:'test: booleano rapido. match: retorna array de coincidencias con grupos.'}]);

// ==========================================
// 38. String Methods
// ==========================================
addEntry('js-string-methods','String Methods','Metodos para manipular cadenas de texto.',
  'JavaScript ofrece numerosos metodos de string: <code>split()</code>, <code>includes()</code>, <code>startsWith()</code>, <code>endsWith()</code>, <code>replace()</code>, <code>slice()</code>, <code>substring()</code>, <code>trim()</code>, <code>padStart()</code>, <code>repeat()</code>, <code>at()</code>.',
  'str.includes("x");\nstr.split(",");\nstr.replace("a", "b");\nstr.trim();',
  [{flag:'includes',description:'Verifica si contiene'},{flag:'startsWith/endsWith',description:'Verifica inicio/fin'},{flag:'split',description:'Divide en array'},{flag:'replace',description:'Reemplaza coincidencia'},{flag:'trim',description:'Elimina espacios'}],
  [{desc:'Includes',cmd:'"hola mundo".includes("mundo"); // true'},
   {desc:'Split',cmd:'"a,b,c".split(","); // ["a","b","c"]'},
   {desc:'Replace',cmd:'"hello".replace("l", "L"); // "heLlo"'},
   {desc:'Trim',cmd:'  hola  .trim(); // "hola"'}],
  [{desc:'PadStart/End',cmd:'"5".padStart(3, "0"); // "005"\n"5".padEnd(3, "0"); // "500"'},
   {desc:'Repeat',cmd:'"ha".repeat(3); // "hahaha"'},
   {desc:'at (negativo)',cmd:'"hello".at(-1); // "o"'},
   {desc:'Slice',cmd:'"hello".slice(1, 3); // "el"'}],
  [{error:'Cannot read property of undefined',solution:'Verifica que el string no sea null/undefined.'}],
  ['includes() reemplaza indexOf','at() soporta indices negativos','trim(), padStart() para formateo'],
  ['js-regex','js-template-literals','js-arrays'],
  [{q:'\u00bfslice vs substring?',a:'slice soporta negativos. substring intercambia args si son negativos.'}]);

// ==========================================
// 39. Number Methods
// ==========================================
addEntry('js-number-methods','Number Methods','Convierte y formatea valores numericos.',
  'Los metodos de <code>Number</code> y <code>Math</code> permiten conversion, verificacion y calculos matematicos. <code>parseInt()</code>/<code>parseFloat()</code> extraen numeros de strings. <code>Math</code> ofrece propiedades y metodos matematicos.',
  'parseInt("42");\nparseFloat("3.14");\nNumber.isNaN(x);\nMath.floor(4.9);',
  [{flag:'parseInt',description:'Entero desde string'},{flag:'parseFloat',description:'Decimal desde string'},{flag:'Number.isNaN',description:'Verifica NaN estrictamente'},{flag:'Math.floor',description:'Redondeo hacia abajo'},{flag:'Math.ceil',description:'Redondeo hacia arriba'}],
  [{desc:'parseInt',cmd:'parseInt("42px"); // 42\nparseInt("0xff", 16); // 255'},
   {desc:'parseFloat',cmd:'parseFloat("3.14abc"); // 3.14'},
   {desc:'Number.isNaN',cmd:'Number.isNaN(NaN); // true\nNumber.isNaN("abc"); // false'},
   {desc:'Math',cmd:'Math.floor(4.9);  // 4\nMath.ceil(4.1);   // 5\nMath.round(4.5);  // 5\nMath.max(1,5,3);  // 5'}],
  [{desc:'Truncar decimales',cmd:'let n = 3.14159;\nMath.round(n * 100) / 100; // 3.14'},
   {desc:'Numero aleatorio',cmd:'Math.random(); // 0 a 1\nMath.floor(Math.random() * 10); // 0-9'},
   {desc:'Verificar entero',cmd:'Number.isInteger(42); // true\nNumber.isInteger(3.14); // false'}],
  [{error:'NaN propagation',solution:'NaN se propaga en operaciones. Usa Number.isNaN() para detectar.'}],
  ['Number.isNaN es mas estricto que isNaN global','Math.random() retorna [0, 1)','Number.isInteger() para verificar enteros'],
  ['js-data-types','js-string-methods','js-objects'],
  [{q:'\u00bfparseInt base?',a:'Siempre especifica la base: parseInt(str, 10) para decimal.'}]);

// ==========================================
// 40. Date
// ==========================================
addEntry('js-date','Date','Gestiona fechas y horas con el objeto Date.',
  'El objeto <code>Date</code> maneja fechas y horas. Los meses van de 0 (enero) a 11 (diciembre). Metodos para obtener, configurar, comparar y formatear fechas.',
  'new Date();\nnew Date("2025-01-15");\nnew Date(2025, 0, 15);\ndate.getFullYear();\ndate.toISOString();',
  [{flag:'new Date()',description:'Fecha actual'},{flag:'getFullYear',description:'Ano de 4 digitos'},{flag:'getMonth',description:'Mes (0-11)'},{flag:'toISOString',description:'Formato ISO 8601'}],
  [{desc:'Crear fechas',cmd:'let ahora = new Date();\nlet especial = new Date("2025-12-25");\nlet manual = new Date(2025, 0, 15, 10, 30);'},
   {desc:'Obtener componentes',cmd:'let d = new Date();\nd.getFullYear(); // 2025\nd.getMonth();    // 0-11\nd.getDate();     // dia del mes\nd.getDay();      // dia de la semana (0-6)'},
   {desc:'Timestamp',cmd:'Date.now(); // milisegundos desde epoch\nlet ts = new Date().getTime();'},
   {desc:'Formato',cmd:'let d = new Date();\nd.toISOString();  // "2025-01-15T10:30:00.000Z"\nd.toLocaleDateString("es-ES");'}],
  [{desc:'Comparar fechas',cmd:'let d1 = new Date("2025-01-15");\nlet d2 = new Date("2025-06-20");\nd1 < d2; // true (comparar timestamps)'},
   {desc:'Diferencia en dias',cmd:'function diasEntre(a, b) {\n  const ms = Math.abs(b - a);\n  return Math.floor(ms / (1000*60*60*24));\n}'}],
  [{error:'Invalid Date',solution:'new Date("string invalido") retorna Invalid Date. Verifica el formato.'}],
  ['Los meses van de 0 a 11','Usa ISO strings para intercambio','Date es mutable, ten cuidado'],
  ['js-number-methods','js-string-methods'],
  [{q:'\u00bfComparar fechas?',a:'Los comparadores <, > funcionan porque Date se convierte a timestamp numericamente.'}]);

// ==========================================
// 41. Error Handling
// ==========================================
addEntry('js-error-handling','Error Handling','Tipos de errores y manejo avanzado.',
  'JavaScript tiene tipos de error nativos: <code>TypeError</code>, <code>ReferenceError</code>, <code>SyntaxError</code>, <code>RangeError</code>, <code>URIError</code>, <code>EvalError</code>. Puedes crear errores personalizados extendiendo Error.',
  'throw new Error("mensaje");\ntry {\n  // ...\n} catch(e) {\n  e.name;\n  e.message;\n  e.stack;\n}',
  [{flag:'Error',description:'Error general'},{flag:'TypeError',description:'Tipo incorrecto'},{flag:'ReferenceError',description:'Referencia no definida'},{flag:'SyntaxError',description:'Sintaxis invalida'},{flag:'RangeError',description:'Fuera de rango'}],
  [{desc:'Tipos de error',cmd:'try { null.fn(); }\ncatch(e) { console.log(e instanceof TypeError); }\n\ntry { undeclared; }\ncatch(e) { console.log(e instanceof ReferenceError); }'},
   {desc:'Throw personalizado',cmd:'class AppError extends Error {\n  constructor(msg, code) {\n    super(msg);\n    this.code = code;\n    this.name = "AppError";\n  }\n}\nthrow new AppError("No autorizado", 401);'},
   {desc:'Propiedades de Error',cmd:'try {\n  JSON.parse("x");\n} catch(e) {\n  console.log(e.name);    // "SyntaxError"\n  console.log(e.message); // "Unexpected..."\n  console.log(e.stack);   // stack trace'},
   {desc:'Error cause',cmd:'try {\n  fetchData();\n} catch(e) {\n  throw new Error("Fallo al cargar", { cause: e });\n}'}],
  [{desc:'Aggregating errors',cmd:'class AggregateError extends Error {\n  constructor(errors, msg) {\n    super(msg);\n    this.errors = errors;\n  }\n}'},{desc:'Error cause chain',cmd:'try {\n  try {\n    riskyOp();\n  } catch(e) {\n    throw new Error("Wrap", { cause: e });\n  }\n} catch(e) {\n  console.log(e.cause); // Error original\n}'}],
  [{error:'Uncaught errors',solution:'Siempre maneja errores, especialmente en async.'}],
  ['Crea errores custom para tu dominio','Error.cause (ES2022) para encadenar','Usa name, message y code para identificar'],
  ['js-try-catch','js-classes'],
  [{q:'\u00bfCuando crear Error custom?',a:'Cuando necesitas errores semanticos que el consumidor pueda manejar de forma diferenciada.'}]);

// ==========================================
// 42. Debounce / Throttle
// ==========================================
addEntry('js-debounce-throttle','Debounce / Throttle','Limita la frecuencia de ejecucion de funciones.',
  '<code>Debounce</code> espera un periodo de inactividad antes de ejecutar. <code>Throttle</code> ejecuta como maximo una vez por intervalo. Ambos optimizan eventos como resize, scroll, keyup y busquedas.',
  'function debounce(fn, delay) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), delay);\n  };\n}',
  [{flag:'debounce',description:'Espera inactividad para ejecutar'},{flag:'throttle',description:'Maximo una ejecucion por intervalo'}],
  [{desc:'Debounce basico',cmd:'function debounce(fn, ms) {\n  let t;\n  return (...a) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...a), ms);\n  };\n}\ninput.addEventListener("keyup", debounce(buscar, 300));'},
   {desc:'Throttle basico',cmd:'function throttle(fn, ms) {\n  let ult = 0;\n  return (...a) => {\n    let now = Date.now();\n    if (now - ult >= ms) {\n      ult = now;\n      fn(...a);\n    }\n  };\n}\nwindow.addEventListener("scroll", throttle(mostrar, 200));'},
   {desc:'Debounce con cancel',cmd:'function debounce(fn, ms) {\n  let t;\n  const deb = (...a) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...a), ms);\n  };\n  deb.cancel = () => clearTimeout(t);\n  return deb;\n}'},
   {desc:'Uso practico',cmd:'let buscar = debounce(async (q) => {\n  let res = await fetch(`/api?q=${q}`);\n  mostrar(await res.json());\n}, 300);\ninput.addEventListener("input", e => buscar(e.target.value));'}],
  [{desc:'Throttle con trailing',cmd:'function throttle(fn, ms) {\n  let ult = 0, t;\n  return (...a) => {\n    let now = Date.now();\n    let rest = ms - (now - ult);\n    clearTimeout(t);\n    if (rest <= 0) {\n      ult = now;\n      fn(...a);\n    } else {\n      t = setTimeout(() => { ult = Date.now(); fn(...a); }, rest);\n    }\n  };\n}'}],
  [{error:'Debounce never fires',solution:'El delay puede ser muy largo o la funcion se re-inicia constantemente.'}],
  ['Debounce para busquedas, Throttle para scroll/resize','Debounce: ejecuta DESPUES de inactividad','Throttle: ejecuta DURANTE el intervalo'],
  ['js-event-listeners','js-async-await'],
  [{q:'\u00bfDebounce vs throttle?',a:'Debounce: ejecuta una vez despues de pausa. Throttle: ejecuta periodicamente durante la actividad.'}]);

// ==========================================
// 43. Local Storage
// ==========================================
addEntry('js-local-storage','Local Storage','Almacena datos persistentes en el navegador.',
  '<code>localStorage</code> persiste datos sin fecha de expiracion. <code>sessionStorage</code> persiste solo durante la sesion. Ambos almacenan strings. Usar <code>JSON.stringify/parse</code> para objetos.',
  'localStorage.setItem("key", "value");\nlocalStorage.getItem("key");\nlocalStorage.removeItem("key");\nlocalStorage.clear();',
  [{flag:'setItem',description:'Almacena un valor'},{flag:'getItem',description:'Obtiene un valor'},{flag:'removeItem',description:'Elimina una clave'},{flag:'clear',description:'Elimina todo'}],
  [{desc:'Basico',cmd:'localStorage.setItem("nombre", "Ana");\nconsole.log(localStorage.getItem("nombre"));'},
   {desc:'Objetos',cmd:'localStorage.setItem("user", JSON.stringify({n: "Ana", e: 25}));\nlet user = JSON.parse(localStorage.getItem("user"));'},
   {desc:'sessionStorage',cmd:'sessionStorage.setItem("temp", "dato123");\n// Se borra al cerrar pestana'},
   {desc:'Verificar existencia',cmd:'if (localStorage.getItem("key") !== null) {\n  console.log("Existe");\n}'}],
  [{desc:'Wrapper seguro',cmd:'const store = {\n  get(k) {\n    try { return JSON.parse(localStorage.getItem(k)); }\n    catch { return null; }\n  },\n  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },\n  remove(k) { localStorage.removeItem(k); }\n};'},
   {desc:'Escuchar cambios',cmd:'window.addEventListener("storage", (e) => {\n  console.log(`Cambio: ${e.key} de ${e.oldValue} a ${e.newValue}`);\n});'}],
  [{error:'QuotaExceededError',solution:'Limite ~5MB por dominio. Elimina datos innecesarios.'},{error:'SyntaxError JSON.parse',solution:'Verifica que el valor sea JSON valido.'}],
  ['Almacena solo strings, usa JSON para objetos','~5MB de limite por dominio','sessionStorage se borra al cerrar pestana'],
  ['js-json','js-fetch','js-history-api'],
  [{q:'\u00bflocalStorage vs cookies?',a:'localStorage: 5MB, no se envia al servidor. Cookies: 4KB, se envian en cada peticion HTTP.'}]);

// ==========================================
// 44. History API
// ==========================================
addEntry('js-history-api','History API','Navegacion sin recarga con pushState y replaceState.',
  'La <code>History API</code> permite modificar la URL y el historial del navegador sin recargar la pagina. Fundamental para aplicaciones de una sola pagina (SPA). <code>pushState()</code> agrega entrada, <code>replaceState()</code> reemplaza. El evento <code>popstate</code> detecta navegacion.',
  'history.pushState(state, title, url);\nhistory.replaceState(state, title, url);\nwindow.addEventListener("popstate", fn);',
  [{flag:'pushState',description:'Agrega entrada al historial'},{flag:'replaceState',description:'Reemplaza entrada actual'},{flag:'popstate',description:'Evento de navegacion atras/adelante'}],
  [{desc:'pushState',cmd:'history.pushState(\n  {page: 1}, "Pagina 1", "/pagina1"\n);'},
   {desc:'replaceState',cmd:'history.replaceState(\n  {page: 2}, "Pagina 2", "/pagina2"\n);'},
   {desc:'popstate',cmd:'window.addEventListener("popstate", (e) => {\n  console.log("Navegacion:", e.state);\n});'},
   {desc:'Estado actual',cmd:'console.log(history.state);\nconsole.log(window.location.pathname);'}],
  [{desc:'SPA Router basico',cmd:'function navigate(path, state) {\n  history.pushState(state, "", path);\n  renderPage(path);\n}\nwindow.addEventListener("popstate", (e) => {\n  renderPage(window.location.pathname);\n});'},
   {desc:'Boton atras',cmd:'window.addEventListener("popstate", (e) => {\n  if (e.state) loadContent(e.state.page);\n});'}],
  [{error:'SecurityError: pushState',solution:'La URL debe ser del mismo origen. No puedes cambiar a otro dominio.'}],
  ['pushState agrega, replaceState reemplaza','popstate detecta flechas del navegador','No recarga la pagina'],
  ['js-local-storage','js-dom','js-fetch'],
  [{q:'\u00bfpushState vs replaceState?',a:'pushState: puedes volver con atras. replaceState: reemplaza, no puedes volver a la estado anterior.'}]);

// ==========================================
// 45. Web Workers
// ==========================================
addEntry('js-web-workers','Web Workers','Ejecuta codigo en background sin bloquear la UI.',
  'Los <code>Web Workers</code> ejecutan JavaScript en un thread separado. Se comunican con <code>postMessage()</code> y <code>onmessage</code>. No tienen acceso al DOM. Ideales para calculos pesados.',
  'const worker = new Worker("worker.js");\nworker.postMessage(data);\nworker.onmessage = (e) => {};',
  [{flag:'new Worker',description:'Crea worker en thread separado'},{flag:'postMessage',description:'Envia datos al worker'},{flag:'onmessage',description:'Recibe datos del worker'},{flag:'terminate',description:'Detiene el worker'}],
  [{desc:'Worker basico',cmd:'// main.js\nconst w = new Worker("worker.js");\nw.postMessage({num: 1000000});\nw.onmessage = (e) => console.log("Resultado:", e.data);'},
   {desc:'worker.js',cmd:'// worker.js\nself.onmessage = (e) => {\n  let sum = 0;\n  for (let i = 0; i < e.data.num; i++) sum += i;\n  self.postMessage(sum);\n};'},
   {desc:'Con error',cmd:'w.onerror = (e) => {\n  console.error("Worker error:", e.message);\n};'},
   {desc:'Terminar',cmd:'w.terminate(); // detiene inmediatamente'}],
  [{desc:'Transferencia de datos',cmd:'const ab = new ArrayBuffer(1024);\nw.postMessage(ab, [ab]);\n// ab ya no es utilizable en main'},
   {desc:'Shared Worker',cmd:'const sw = new SharedWorker("shared.js");\nsw.port.postMessage("datos");'}],
  [{error:'DOM access denied',solution:'Workers no tienen acceso al DOM. Pasa datos via postMessage.'}],
  ['No acceden al DOM, usan postMessage','Ideales para calculos pesados','terminate() para detener'],
  ['js-async-await','js-fetch'],
  [{q:'\u00bfWorker vs async/await?',a:'async/await: no bloquea pero corre en el mismo thread. Worker: corre en thread separado, truly paralelo.'}]);

// ==========================================
// 46. WebSocket
// ==========================================
addEntry('js-websocket','WebSocket','Comunicacion bidireccional en tiempo real.',
  '<code>WebSocket</code> establece una conexion persistente y bidireccional con un servidor. Ideal para chat, juegos, actualizaciones en tiempo real. Mas eficiente que polling.',
  'const ws = new WebSocket("ws://server");\nws.onopen = () => {};\nws.onmessage = (e) => {};\nws.send(data);\nws.close();',
  [{flag:'onopen',description:'Conexion establecida'},{flag:'onmessage',description:'Mensaje recibido'},{flag:'onclose',description:'Conexion cerrada'},{flag:'onerror',description:'Error de conexion'}],
  [{desc:'Basico',cmd:'const ws = new WebSocket("ws://localhost:8080");\nws.onopen = () => ws.send("Hola!");\nws.onmessage = (e) => console.log("Recibido:", e.data);'},
   {desc:'Enviar JSON',cmd:'ws.onopen = () => {\n  ws.send(JSON.stringify({\n    type: "message",\n    text: "Hola servidor"\n  }));\n};'},
   {desc:'Cerrar',cmd:'ws.onclose = (e) => {\n  console.log("Conexion cerrada:", e.code, e.reason);\n};'},
   {desc:'Error',cmd:'ws.onerror = (e) => {\n  console.error("WebSocket error");\n};'}],
  [{desc:'Reconexion',cmd:'function connect() {\n  const ws = new WebSocket(url);\n  ws.onclose = () => setTimeout(connect, 3000);\n  ws.onmessage = handleMsg;\n}'},
   {desc:'Ping/pong',cmd:'setInterval(() => {\n  if (ws.readyState === WebSocket.OPEN) ws.send("ping");\n}, 30000);'}],
  [{error:'WebSocket connection failed',solution:'Verifica que el servidor WebSocket este activo y accesible.'}],
  ['Mas eficiente que HTTP polling','Conexion persistente y bidireccional','Usa JSON.stringify/parse para datos'],
  ['js-fetch','js-async-await','js-web-workers'],
  [{q:'\u00bfWebSocket vs SSE?',a:'WebSocket: bidireccional. SSE: solo servidor a cliente. SSE mas simple para actualizaciones unidireccionales.'}]);

// ==========================================
// 47. Service Workers
// ==========================================
addEntry('js-service-worker','Service Workers','Intercepta peticiones para caching offline.',
  'Un <code>Service Worker</code> es un script que se ejecuta en background, intercepta peticiones de red y puede cachear recursos. Base de Progressive Web Apps (PWA).',
  'navigator.serviceWorker.register("/sw.js");\n// En sw.js:\nself.addEventListener("install", fn);\nself.addEventListener("fetch", fn);',
  [{flag:'register',description:'Registra el service worker'},{flag:'install',description:'Se ejecuta al instalar'},{flag:'fetch',description:'Intercepta peticiones de red'},{flag:'activate',description:'Se ejecuta al activar'}],
  [{desc:'Registro',cmd:'if ("serviceWorker" in navigator) {\n  navigator.serviceWorker.register("/sw.js")\n    .then(r => console.log("SW registrado"))\n    .catch(e => console.error(e));\n}'},
   {desc:'Install',cmd:'// sw.js\nself.addEventListener("install", (e) => {\n  e.waitUntil(\n    caches.open("v1").then(cache => {\n      return cache.addAll(["/", "/index.html"]);\n    })\n  );\n});'},
   {desc:'Fetch (cache-first)',cmd:'self.addEventListener("fetch", (e) => {\n  e.respondWith(\n    caches.match(e.request).then(r => r || fetch(e.request))\n  );\n});'},
   {desc:'Activate',cmd:'self.addEventListener("activate", (e) => {\n  e.waitUntil(\n    caches.keys().then(keys => {\n      return Promise.all(\n        keys.filter(k => k !== "v1").map(k => caches.delete(k))\n      );\n    })\n  );\n});'}],
  [{desc:'Network first',cmd:'self.addEventListener("fetch", (e) => {\n  e.respondWith(\n    fetch(e.request).catch(() => caches.match(e.request))\n  );\n});'},
   {desc:'Actualizar SW',cmd:'navigator.serviceWorker.ready.then(reg => {\n  reg.update();\n});'}],
  [{error:'Service Worker not supported',solution:'Verifica soporte del navegador y usa HTTPS.'}],
  ['Necesita HTTPS (excepto localhost)','Solo una pagina por scope','Los archivos SW se cachean agresivamente'],
  ['js-local-storage','js-fetch'],
  [{q:'\u00bfSW vs Cache API?',a:'Cache API: almacena responses. Service Worker: intercepta peticiones y decide que hacer (usando Cache API).'}]);

// ==========================================
// 48. Reflect
// ==========================================
addEntry('js-proxy-reflect','Reflect API','API para operaciones meta-object reflectivas.',
  '<code>Reflect</code> proporciona metodos que corresponden a los traps de Proxy. Simplifica la implementacion de handlers de Proxy y permite manipular objetos de forma estandarizada.',
  'Reflect.get(obj, prop);\nReflect.set(obj, prop, value);\nReflect.has(obj, prop);\nReflect.deleteProperty(obj, prop);',
  [{flag:'get',description:'Obtiene una propiedad'},{flag:'set',description:'Establece una propiedad'},{flag:'has',description:'Verifica existencia (como in)'},{flag:'deleteProperty',description:'Elimina una propiedad'}],
  [{desc:'Basico',cmd:'let obj = {a: 1};\nconsole.log(Reflect.get(obj, "a")); // 1\nReflect.set(obj, "b", 2);'},
   {desc:'Con Proxy',cmd:'let p = new Proxy({a: 1}, {\n  get(t, prop) {\n    console.log(`Acceso a ${prop}`);\n    return Reflect.get(t, prop);\n  }\n});'},
   {desc:'has',cmd:'Reflect.has({a: 1}, "a"); // true\nReflect.has({a: 1}, "b"); // false'},
   {desc:'deleteProperty',cmd:'let obj = {a: 1, b: 2};\nReflect.deleteProperty(obj, "a");\nconsole.log(obj); // {b: 2}'}],
  [{desc:'Construct',cmd:'function Clase(x) { this.x = x; }\nlet obj = Reflect.construct(Clase, [42]);\nconsole.log(obj.x); // 42'},
   {desc:'Apply',cmd:'function sum(a,b) { return a+b; }\nReflect.apply(sum, null, [3, 4]); // 7'}],
  [{error:'Reflect requires object',solution:'El primer argumento debe ser un objeto (excepto apply/construct).'}],
  ['Reflect acompana Proxy: mismo metodo = mismo trap','Mas limpio que操纵ar Object directamente','Reflect.construct es como new'],
  ['js-proxy','js-objects','js-iterators'],
  [{q:'\u00bfReflect vs Object?',a:'Reflect: API moderna, un metodo por operacion, retorna booleanos. Object: metodos estaticos, mas antiguo.'}]);

// ==========================================
// 49. Optional Chaining
// ==========================================
addEntry('js-pattern-matching','Optional Chaining (?.)','Acceso seguro a propiedades anidadas.',
  'El <code>optional chaining</code> (?.) evita errores cuando accedes a propiedades de valores null/undefined. Funciona con propiedades, metodos, arrays y computacion.',
  'obj?.prop;\nobj?.metodo();\narr?.[0];\nobj?.[expr];',
  [{flag:'?.',description:'Acceso seguro a propiedades'},{flag:'?.()',description:'Llamada a metodo seguro'},{flag:'?.[]',description:'Acceso a array seguro'}],
  [{desc:'Propiedad',cmd:'let user = null;\nconsole.log(user?.nombre); // undefined (no error)'},
   {desc:'Metodo',cmd:'let obj = {saludar: () => "Hola"};\nconsole.log(obj?.saludar()); // "Hola"\nconsole.log(obj?.chau());    // undefined'},
   {desc:'Array',cmd:'let arr = null;\nconsole.log(arr?.[0]); // undefined'},
   {desc:'Anidado',cmd:'let user = {address: {city: "Madrid"}};\nconsole.log(user?.address?.city); // "Madrid"\nconsole.log(user?.phone?.number); // undefined'}],
  [{desc:'Con fallback',cmd:'let name = user?.nombre ?? "Desconocido";'},
   {desc:'Con operaciones',cmd:'let len = arr?.length ?? 0;'},
   {desc:'En expressions',cmd:'if (user?.isActive) { console.log("Activo"); }'},
   {desc:'Funciones',cmd:'let result = callback?.(arg1, arg2);'}],
  [{error:'Unexpected token ?',solution:'Optional chaining es ES2020. Verifica soporte del entorno.'}],
  ['Reemplaza && encadenados','Funciona con propiedades, metodos y arrays','Retorna undefined si algo en la cadena es null/undefined'],
  ['js-nullish','js-objects','js-operators'],
  [{q:'\u00bf?. vs &&?',a:'?. es mas conciso y seguro. && falla si algun valor intermedio es falsy (0, ""). ?. solo verifica null/undefined.'}]);

// ==========================================
// 50. Nullish Coalescing
// ==========================================
addEntry('js-nullish','Nullish Coalescing (??)','Operador para valores por defecto con null/undefined.',
  'El <code>nullish coalescing</code> (??) retorna el valor de la derecha solo si el izquierdo es <code>null</code> o <code>undefined</code>. A diferencia de ||, no descarta 0, "" o false.',
  'let valor = null ?? "por defecto";\n// "por defecto"\nlet cero = 0 ?? "fallback";\n// 0',
  [{flag:'??',description:'Primer valor no null/undefined'}],
  [{desc:'Basico',cmd:'let n = null ?? 10;\nconsole.log(n); // 10\n\nlet n2 = 0 ?? 10;\nconsole.log(n2); // 0 (diferente de ||)'},
   {desc:'Diferencia con ||',cmd:'let a = 0 || "fallback"; // "fallback"\nlet b = 0 ?? "fallback"; // 0\n\nlet c = "" || "fallback"; // "fallback"\nlet d = "" ?? "fallback"; // ""'},
   {desc:'Defaults de configuracion',cmd:'function config(opts) {\n  return {\n    port: opts.port ?? 3000,\n    host: opts.host ?? "localhost",\n    debug: opts.debug ?? false\n  };\n}'},
   {desc:'Con optional chaining',cmd:'let city = user?.address?.city ?? "Desconocido";'}],
  [{desc:'Encadenar',cmd:'let a = x ?? y ?? z ?? "defecto";'},
   {desc:'Con短路',cmd:'// No puede mezclarse directamente con ||\n// Usa parentesis:\nlet v = (a ?? b) || c;'}],
  [{error:'Unexpected token ??',solution:'?? es ES2021. Verifica soporte del entorno.'}],
  ['?? solo trata null/undefined como falso','|| trata todos los falsy (0, "", false, etc.)','Combina con optional chaining para defaults seguros'],
  ['js-operators','js-pattern-matching','js-functions'],
  [{q:'\u00bf?? o ||?',a:'Usa ?? para defaults donde 0, "" o false son valores validos. || es para cuando cualquier falsy debe ser reemplazado.'}]);


// ==========================================
// Write generator script
// ==========================================
L("fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/javascript.json', JSON.stringify(data, null, 2));");
L("console.log('Written ' + Object.keys(data).length + ' JavaScript cheatsheet entries');");

fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/scripts/gen-javascript-cheatsheets.js', c);
console.log('Generated gen-javascript-cheatsheets.js with ' + Object.keys(c).length + ' chars');
