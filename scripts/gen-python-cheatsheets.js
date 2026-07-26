const fs = require('fs');
const data = {};

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>`;
}

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, resources) {
  data[id] = {
    id, title, description: desc, category: 'Python',
    icon: svg('<path d="M12 2c-1.4 0-2.4.4-3 1.2A4 4 0 0 0 6 7v1H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1v1a4 4 0 0 0 8 0v-1h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-1V7a4 4 0 0 0-3-3.8"/>'),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related, resources, faq
  };
}

// 1. py-variables
add('py-variables','Variables','Declara variables en Python.',
  'En Python las variables no necesitan declararse con un tipo explícito. Python es de tipado dinámico y se infiere el tipo automáticamente. La convención es usar <code>snake_case</code> para nombres de variables.',
  'variable = valor\nnombre: tipo = valor',
  [{flag:'snake_case',description:'Convención para nombres de variables y funciones'},{flag:'UPPER_CASE',description:'Convención para constantes'},{flag:'CamelCase',description:'Convención para nombres de clases'},{flag:': tipo',description:'Type hint opcional (Python 3.5+)'}],
  [{desc:'Asignación básica',cmd:'nombre = "Ana"\nedad = 25\nes_estudiante = True'},{desc:'Múltiples asignaciones',cmd:'x, y, z = 1, 2, 3'},{desc:'Type hints',cmd:'nombre: str = "Ana"\nedad: int = 25'}],
  [{desc:'Swap de variables',cmd:'a, b = b, a'},{desc:'Asignación con walrus operator',cmd:'import re\nif (m := re.match(r"\\d+", "123abc")):\n    print(m.group())'}],
  [{error:'NameError: name is not defined',solution:'La variable no ha sido definida antes de usarla. Verifica la ortografía.'},{error:'UnboundLocalError',solution:'La variable se usa antes de ser asignada en la función.'}],
  ['Usa snake_case para variables y funciones','Las constantes van en UPPER_CASE','Type hints mejoran la legibilidad pero no fuerzan tipos'],
  ['js-variables','py-data-types','py-operators'],
  [{q:'¿Type hints son obligatorios?',a:'No, Python es de tipado dinámico. Los type hints son opcionales pero mejoran legibilidad y ayudan con herramientas de análisis.'}],
  [{title:'PEP 8 - Convenciones de estilo',href:'https://peps.python.org/pep-0008/'},{title:'Documentación oficial - Variables',href:'https://docs.python.org/3/tutorial/introduction.html'}]);

// 2. py-data-types
add('py-data-types','Data Types','Tipos de datos nativos de Python.',
  'Python ofrece tipos integrados: <code>int</code>, <code>float</code>, <code>complex</code>, <code>bool</code>, <code>str</code>, <code>list</code>, <code>tuple</code>, <code>dict</code>, <code>set</code>. Python es de tipado dinámico y fuerte.',
  'variable = valor\ntipo(variable)',
  [{flag:'int',description:'Números enteros de precisión arbitraria'},{flag:'float',description:'Números de punto flotante (64 bits)'},{flag:'str',description:'Cadenas de texto (inmutables)'},{flag:'bool',description:'True o False'},{flag:'list',description:'Colección ordenada y mutable'},{flag:'dict',description:'Pares clave-valor (ordenado desde 3.7)'}],
  [{desc:'Tipos básicos',cmd:'entero = 42\nreal = 3.14\ntexto = "Hola"\nbooleano = True\nlista = [1, 2, 3]\ntupla = (1, 2, 3)\ndiccionario = {"a": 1}\nconjunto = {1, 2, 3}'}],
  [{desc:'Verificar tipo',cmd:'type(42)          # <class \'int\'>\nisinstance(42, int)  # True'}],
  [{error:'TypeError: unsupported operand',solution:'Operación entre tipos incompatibles (ej: "a" + 1). Convierte el tipo apropiado.'}],
  ['Python tiene enteros de precisión arbitraria','Las listas son mutables, las tuplas no','dict mantiene el orden de inserción desde Python 3.7'],
  ['py-variables','py-lists','py-dictionaries'],
  [{q:'¿int o float?',a:'int para enteros (sin límite de tamaño). float para decimales (precisión limitada, ~15 dígitos).'}],
  [{title:'Documentación - Tipos',href:'https://docs.python.org/3/library/stdtypes.html'}]);

// 3. py-operators
add('py-operators','Operators','Operadores aritméticos, lógicos y de comparación.',
  'Python ofrece operadores aritméticos, de comparación, lógicos, de pertenencia, bit a bit, y asignación aumentada. Las comparaciones se encadenan naturalmente: <code>1 &lt; x &lt; 10</code>.',
  'a + b\na == b\na and b',
  [{flag:'==',description:'Igualdad (compara valor)'},{flag:'is',description:'Identidad (compara referencia/memoria)'},{flag:'and / or / not',description:'Operadores lógicos'},{flag:'in',description:'Pertencia en secuencias'},{flag:'@',description:'Operador de multiplicación matricial'}],
  [{desc:'Aritméticos',cmd:'2 + 3    # 5\n10 // 3  # 3 (división entera)\n10 % 3   # 1 (módulo)\n2 ** 3   # 8 (potencia)'}],
  [{desc:'Encadenamiento',cmd:'x = 5\n1 < x < 10    # True\n1 < x < 3     # False'}],
  [{error:'is vs ==',solution:'is compara identidad (misma referencia en memoria), == compara igualdad de valor. Usa == para comparar valores.'}],
  ['Usa == para comparar valores, is para singleton (None, True, False)','Python permite encadenamiento de comparaciones','// es división entera, / siempre retorna float'],
  ['py-variables','py-data-types','py-operators'],
  [{q:'¿Por qué usar is con None?',a:'None es un singleton. None is None siempre es True. is None es más Pythonico que == None.'}],
  [{title:'Documentación - Operadores',href:'https://docs.python.org/3/reference/expressions.html#operator-summary'}]);

// 4. py-if-else
add('py-if-else','if/elif/else','Estructuras condicionales en Python.',
  'Python usa sangría (indentación) en lugar de llaves para definir bloques. <code>if/elif/else</code> permite múltiples ramas condicionales. Las condiciones se evalúan como truthy/falsy.',
  'if condición:\n    ...\nelif otra_condición:\n    ...\nelse:\n    ...',
  [{flag:'if',description:'Evalúa la condición'},{flag:'elif',description:'Condición adicional (equivalente a else if)'},{flag:'else',description:'Se ejecuta si ninguna condición fue verdadera'}],
  [{desc:'Uso básico',cmd:'edad = 18\nif edad >= 18:\n    print("Mayor de edad")\nelse:\n    print("Menor de edad")'},
   {desc:'Múltiples condiciones',cmd:'nota = 85\nif nota >= 90:\n    print("A")\nelif nota >= 80:\n    print("B")\nelif nota >= 70:\n    print("C")\nelse:\n    print("F")'}],
  [{desc:'Expresión condicional (ternario)',cmd:'edad = 20\nmensaje = "mayor" if edad >= 18 else "menor"'}],
  [{error:'IndentationError',solution:'Python requiere sangría consistente (4 espacios por convención). No mezcles tabs y espacios.'},{error:'if sin dos puntos',solution:'Cada sentencia condicional termina con : (dos puntos).'}],
  ['Usa 4 espacios de indentación por convención','elif es más Pythonico que else if anidados','Expresiones condicionales son útiles para una línea'],
  ['py-operators','py-functions','py-exceptions'],
  [{q:'¿elif o else if anidado?',a:'elif es más limpio y legible. Python no tiene else if; else if anidados son confusos.'}],
  [{title:'Documentación - if',href:'https://docs.python.org/3/reference/compound_stmts.html#the-if-statement'}]);

// 5. py-for
add('py-for','for loop','Bucle for en Python.',
  'El bucle <code>for</code> de Python itera sobre los elementos de una secuencia (list, tuple, dict, set, string, range). Python no tiene for con contador como C; usa <code>range()</code> para iterar por índices.',
  'for variable in secuencia:\n    ...\nfor i in range(n):',
  [{flag:'for...in',description:'Itera sobre elementos de una secuencia'},{flag:'range()',description:'Genera una secuencia de números'},{flag:'enumerate()',description:'Itera con índice y valor'},{flag:'break / continue',description:'Control del flujo del bucle'}],
  [{desc:'Iterar lista',cmd:'frutas = ["manzana", "plátano", "naranja"]\nfor fruta in frutas:\n    print(fruta)'},
   {desc:'Con enumerate',cmd:'for i, fruta in enumerate(frutas):\n    print(f"{i}: {fruta}")'},
   {desc:'Con range',cmd:'for i in range(5):\n    print(i)  # 0, 1, 2, 3, 4'}],
  [{desc:'Iterar diccionario',cmd:'persona = {"nombre": "Ana", "edad": 25}\nfor clave, valor in persona.items():\n    print(f"{clave}: {valor}")'}],
  [{error:'TypeError: for requires an iterable',solution:'El objeto no es iterable. Conviértelo a list() o usa range().'}],
  ['for de Python es "for each" no "for con contador"','enumerate() es preferido a range(len(lista))','for...else ejecuta else si el bucle termina sin break'],
  ['py-while','py-functions','py-list-comprehensions'],
  [{q:'¿Cómo iterar con índice?',a:'for i, val in enumerate(lista): es la forma Pythonica.'}],
  [{title:'Documentación - for',href:'https://docs.python.org/3/reference/compound_stmts.html#the-for-statement'}]);

// 6. py-while
add('py-while','while loop','Bucle while en Python.',
  'El bucle <code>while</code> ejecuta mientras la condición sea verdadera. Como <code>for</code>, puede tener <code>else</code> que se ejecuta si el bucle termina sin <code>break</code>.',
  'while condición:\n    ...\nelse:\n    ...',
  [{flag:'while',description:'Ejecuta mientras la condición sea True'},{flag:'break',description:'Termina el bucle'},{flag:'continue',description:'Salta a la siguiente iteración'},{flag:'while...else',description:'Else se ejecuta si no hay break'}],
  [{desc:'Básico',cmd:'contador = 0\nwhile contador < 5:\n    print(contador)\n    contador += 1'},
   {desc:'Con break',cmd:'while True:\n    respuesta = input("Salida: ")\n    if respuesta == "salir":\n        break'}],
  [{desc:'While con else',cmd:'i = 0\nwhile i < 5:\n    if i == 10:\n        break\n    i += 1\nelse:\n    print("Bucle completado sin break")'}],
  [{error:'Bucle infinito',solution:'Verifica que la condición eventualmente sea False dentro del bucle.'}],
  ['Usa while cuando no conoces el número de iteraciones','while...else es útil para saber si el bucle fue interrumpido','Siempre incrementa/modify la condición dentro del bucle'],
  ['py-for','py-functions','py-iterators'],
  [{q:'¿while o for?',a:'for cuando iteras sobre una secuencia conocida. while cuando la condición depende de la lógica interna.'}],
  [{title:'Documentación - while',href:'https://docs.python.org/3/reference/compound_stmts.html#the-while-statement'}]);

// 7. py-functions
add('py-functions','functions','Define y usa funciones con def.',
  'Las funciones en Python se definen con <code>def</code>. Soportan parámetros por defecto, argumentos posicionales, <code>*args</code>, <code>**kwargs</code>, y valor de retorno con <code>return</code>.',
  'def nombre(param1, param2=valor):\n    """Docstring"""\n    return resultado',
  [{flag:'def',description:'Define una función'},{flag:'return',description:'Retorna un valor'},{flag:'None',description:'Valor por defecto de return si no hay return'},{flag:'docstring',description:'Documentación entre triples comillas'}],
  [{desc:'Función básica',cmd:'def saludar(nombre):\n    return f"Hola, {nombre}!"\n\nprint(saludar("Ana"))'}],
  [{desc:'Parámetros por defecto',cmd:'def potencia(base, exponente=2):\n    return base ** exponente\n\npotencia(3)      # 9\npotencia(3, 3)   # 27'}],
  [{error:'Mutable default arguments',solution:'Nunca uses listas o diccionarios como parámetros por defecto. Usa None y crea dentro de la función.'}],
  ['Las funciones son objetos de primera clase','Usa docstrings para documentar funciones','Parámetros por defecto se evalúan una vez al definir'],
  ['py-args-kwargs','py-lambda','py-closures'],
  [{q:'¿Por qué no usar listas como default?',a:'Los defaults se evalúan una vez. Si usas [], todas las llamadas comparten la misma lista mutable.'}],
  [{title:'Documentación - Funciones',href:'https://docs.python.org/3/tutorial/controlflow.html#defining-functions'}]);

// 8. py-args-kwargs
add('py-args-kwargs','args and kwargs','Argumentos variables en funciones.',
  '<code>*args</code> recoge argumentos posicionales extra como tupla. <code>**kwargs</code> recoge argumentos de palabra clave extra como diccionario. Permiten crear funciones flexibles.',
  'def funcion(*args, **kwargs):\n    ...\n\nfuncion(1, 2, clave="valor")',
  [{flag:'*args',description:'Tupla de argumentos posicionales extra'},{flag:'**kwargs',description:'Diccionario de argumentos de palabra clave extra'}],
  [{desc:'*args',cmd:'def sumar(*numeros):\n    return sum(numeros)\n\nsumar(1, 2, 3)  # 6'}],
  [{desc:'**kwargs',cmd:'def perfil(**datos):\n    for clave, valor in datos.items():\n        print(f"{clave}: {valor}")\n\nperfil(nombre="Ana", edad=25)'}],
  [{desc:'Combinar',cmd:'def crear_usuario(nombre, email, *intereses, **extra):\n    return {\n        "nombre": nombre,\n        "email": email,\n        "intereses": list(intereses),\n        **extra\n    }\n\ncrear_usuario("Ana", "a@b.com", "python", "IA", rol="admin")'}],
  [{error:'Keyword-only arguments',solution:'Usa * para forzar que los siguientes parámetros sean keyword-only: def f(a, *, b=1).'}],
  ['*args y **kwargs pueden combinarse con parámetros normales','El orden es: positional, *args, keyword-only, **kwargs','Usa nombres descriptivos en vez de args/kwargs cuando sea posible'],
  ['py-functions','py-lambda','py-decorators'],
  [{q:'¿Cuándo usar *args?',a:'Cuando tu función acepta un número variable de argumentos posicionales, como sumar(), print(), o decoradores.'}],
  [{title:'Documentación - *args',href:'https://docs.python.org/3/faq/programming.html#faq-argument-vs-parameter'}]);

// 9. py-lambda
add('py-lambda','Lambda Functions','Funciones anónimas de una sola expresión.',
  'Las funciones <code>lambda</code> son funciones anónimas de una sola expresión. Son ideales para callbacks cortos, <code>sorted()</code>, <code>map()</code>, <code>filter()</code>, y otras funciones de orden superior.',
  'lambda arguments: expression',
  [{flag:'lambda',description:'Define una función anónima inline'}],
  [{desc:'Lambda básico',cmd:'doblar = lambda x: x * 2\ndoblar(5)  # 10'},
   {desc:'Con sorted',cmd:'personas = [("Ana", 25), ("Beto", 30)]\nordenadas = sorted(personas, key=lambda p: p[1])'},
   {desc:'Con map y filter',cmd:'dobles = list(map(lambda x: x * 2, [1, 2, 3]))\npares = list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))'}],
  [{desc:'Múltiples argumentos',cmd:'suma = lambda a, b: a + b\nsuma(2, 3)  # 5'}],
  [{error:'Lambda solo tiene una expresión',solution:'Si necesitas lógica compleja, usa def en lugar de lambda.'}],
  ['Lambda es ideal para callbacks cortos y ordenamiento','No es Pythonico usar lambda para nombres (usa def en su lugar)','map() y filter() con lambda son más lentos que list comprehensions'],
  ['py-functions','py-decorators','py-generators'],
  [{q:'¿Lambda o def?',a:'Lambda: una expresión, anónima, inline. def: múltiples expresiones, con nombre, más legible.'}],
  [{title:'Documentación - Lambda',href:'https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions'}]);

// 10. py-lists
add('py-lists','Lists','Colecciones ordenadas y mutables.',
  'Las listas son colecciones ordenadas y mutables de elementos. Soportan métodos como <code>append()</code>, <code>extend()</code>, <code>sort()</code>, <code>pop()</code>, y slicing para manipulación.',
  'lista = [1, 2, 3]\nlista.append(4)\nlista[1:3]',
  [{flag:'append()',description:'Agrega un elemento al final'},{flag:'extend()',description:'Agrega múltiples elementos'},{flag:'pop()',description:'Elimina y retorna el último (o índice)'},{flag:'sort()',description:'Ordena in-place'},{flag:'[i:j]',description:'Slicing: extrae sublista'}],
  [{desc:'Crear y manipular',cmd:'nums = [1, 2, 3]\nnums.append(4)      # [1, 2, 3, 4]\nnums.insert(0, 0)   # [0, 1, 2, 3, 4]\nnums.pop()           # [0, 1, 2, 3]'},
   {desc:'Slicing',cmd:'lista = [0, 1, 2, 3, 4]\nlista[1:3]     # [1, 2]\nlista[::-1]    # [4, 3, 2, 1, 0] (reversa)\nlista[::2]     # [0, 2, 4] (cada 2)'}],
  [{desc:'List comprehension',cmd:'cuadrados = [x**2 for x in range(10)]\npares = [x for x in range(20) if x % 2 == 0]'}],
  [{error:'IndexError: list index out of range',solution:'Verifica que el índice esté dentro del rango con len(lista).'},{error:'Mutación durante iteración',solution:'No modifiques la lista mientras iteras sobre ella.'}],
  ['List comprehensions son más rápidas que loops + append','Slicing crea una copia, no una vista','sort() modifica in-place; sorted() retorna nueva lista'],
  ['py-list-comprehensions','py-tuples','py-dictionaries'],
  [{q:'¿append o extend?',a:'append agrega un elemento completo. extend agrega cada elemento individualmente: [1,2].extend([3,4]) = [1,2,3,4].'}],
  [{title:'Documentación - Listas',href:'https://docs.python.org/3/tutorial/introduction.html#lists'}]);

// 11. py-dictionaries
add('py-dictionaries','Dictionaries','Colecciones de pares clave-valor.',
  'Los diccionarios almacenan pares clave-valor. Las claves deben ser inmutables (strings, números, tuplas). Desde Python 3.7 mantienen el orden de inserción.',
  'dict = {"clave": "valor"}\ndict["clave"]\ndict.get("clave", "default")',
  [{flag:'get()',description:'Obtiene valor con default si no existe'},{flag:'keys()',description:'Retorna las claves'},{flag:'values()',description:'Retorna los valores'},{flag:'items()',description:'Retorna pares (clave, valor)'},{flag:'pop()',description:'Elimina y retorna un par'}],
  [{desc:'Crear y acceder',cmd:'persona = {"nombre": "Ana", "edad": 25}\npersona["nombre"]          # "Ana"\npersona.get("email", "N/A")  # "N/A"'}],
  [{desc:'Comprehension',cmd:'cuadrados = {x: x**2 for x in range(5)}\n# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}'}],
  [{error:'KeyError: key not found',solution:'Usa .get(clave, default) en lugar de dict[clave] para claves opcionales.'}],
  ['Las claves deben ser inmutables (str, int, tuple, frozenset)','get() es más seguro que [] para claves opcionales','dict comprehension es poderosa para transformar datos'],
  ['py-variables','py-objects','py-json-module'],
  [{q:'¿Cómo verificar si una clave existe?',a:'"key" in dict es más rápido y Pythonico que dict.get("key") is not None.'}],
  [{title:'Documentación - Diccionarios',href:'https://docs.python.org/3/tutorial/datastructures.html#dictionaries'}]);

// 12. py-sets
add('py-sets','Sets','Colecciones no ordenadas de elementos únicos.',
  'Los sets almacenan elementos únicos sin orden. Soportan operaciones de teoría de conjuntos: unión, intersección, diferencia.',
  'conjunto = {1, 2, 3}\nconjunto = set([1, 2, 2, 3])',
  [{flag:'add()',description:'Agrega un elemento'},{flag:'remove()',description:'Elimina (error si no existe)'},{flag:'discard()',description:'Elimina (silencioso si no existe)'},{flag:'union()',description:'Unión de conjuntos'},{flag:'intersection()',description:'Intersección'}],
  [{desc:'Crear y manipular',cmd:'s = {1, 2, 3}\ns.add(4)       # {1, 2, 3, 4}\ns.remove(2)    # {1, 3, 4}'}],
  [{desc:'Operaciones',cmd:'a = {1, 2, 3}\nb = {2, 3, 4}\na | b    # {1, 2, 3, 4} (unión)\na & b    # {2, 3} (intersección)\na - b    # {1} (diferencia)\na ^ b    # {1, 4} (diferencia simétrica)'}],
  [{desc:'Eliminar duplicados',cmd:'lista = [1, 1, 2, 2, 3]\nunicos = list(set(lista))  # [1, 2, 3] (pierde orden)'}],
  [{error:'unhashable type: list',solution:'Los elementos del set deben ser inmutables. No puedes tener listas dentro de un set, usa frozenset.'}],
  ['Sets son ideales para eliminar duplicados y verificar pertenencia','frozenset es la versión inmutable del set','Operaciones de conjuntos son mucho más rápidas que bucles'],
  ['py-lists','py-tuples','py-operators'],
  [{q:'¿set() o {1,2,3}?',a:'set() crea un set vacío. {1,2,3} crea un set con elementos. set([1,2,2]) crea desde una lista.'}],
  [{title:'Documentación - Sets',href:'https://docs.python.org/3/tutorial/datastructures.html#sets'}]);

// 13. py-tuples
add('py-tuples','Tuples','Secuencias inmutables ordenadas.',
  'Las tuplas son como listas pero inmutables. Se usan para datos que no deben cambiar, retornos de funciones múltiples, y como claves de diccionarios.',
  'tupla = (1, 2, 3)\nt = 1, 2, 3  # tupla sin paréntesis',
  [{flag:'Inmutables',description:'No se pueden modificar después de crear'},{flag:'Packing/unpacking',description:'Empaquetar y desempaquetar valores'}],
  [{desc:'Crear y acceder',cmd:'t = (1, "hola", 3.14)\nt[0]      # 1\nlen(t)    # 3'}],
  [{desc:'Unpacking',cmd:'persona = ("Ana", 25, "Madrid")\nnombre, edad, ciudad = persona'}],
  [{desc:'Named tuples',cmd:'from collections import namedtuple\nPunto = namedtuple("Punto", ["x", "y"])\np = Punto(1, 2)\np.x  # 1'}],
  [{error:'TypeError: tuple does not support item assignment',solution:'Las tuplas son inmutables. Si necesitas modificar, usa una lista.'}],
  ['Usa tuplas para datos inmutables (coordenadas, registros)','Las tuplas pueden ser claves de diccionarios, las listas no','Named tuples son alternativas ligeras a clases'],
  ['py-lists','py-functions','py-dictionaries'],
  [{q:'¿Tupla o lista?',a:'Tupla para datos inmutables que no cambiarán. Lista para colecciones que necesitas modificar.'}],
  [{title:'Documentación - Tuplas',href:'https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences'}]);

// 14. py-list-comprehensions
add('py-list-comprehensions','List Comprehensions','Crea listas de forma concisa y eficiente.',
  'Las list comprehensionson una forma concisa de crear listas basadas en secuencias existentes. También existen dict comprehension, set comprehension, y generator expression.',
  'Lista: [expr for x in secuencia if condición]\nDict: {k: v for k, v in secuencia}\nSet: {expr for x in secuencia}\nGen: (expr for x in secuencia)',
  [{flag:'for',description:'Itera sobre una secuencia'},{flag:'if',description:'Filtra elementos'},{flag:'expr',description:'Expresión que transforma cada elemento'}],
  [{desc:'Básica',cmd:'cuadrados = [x**2 for x in range(10)]'}],
  [{desc:'Con condición',cmd:'pares = [x for x in range(20) if x % 2 == 0]'}],
  [{desc:'Anidadas',cmd:'matriz = [[i*3 + j + 1 for j in range(3)] for i in range(3)]\n# [[1, 2, 3], [4, 5, 6], [7, 8, 9]]'}],
  [{error:'Demasiada complejidad',solution:'Si la comprehension es muy compleja, conviértela a un bucle for normal para mayor legibilidad.'}],
  ['Son más rápidas que bucles for equivalentes','No las hagas más de dos niveles de profundidad','Generator expression es más eficiente para iterar sin guardar en memoria'],
  ['py-lists','py-generators','py-functions'],
  [{q:'¿List comp o map/filter?',a:'List comprehensions son más legibles y generalmente más rápidas. map/filter son más funcionales.'}],
  [{title:'Documentación - List comps',href:'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions'}]);

// 15. py-string-methods
add('py-string-methods','String Methods','Métodos nativos para manipular cadenas.',
  'Python ofrece métodos potentes para strings: <code>split()</code>, <code>join()</code>, <code>strip()</code>, <code>replace()</code>, <code>find()</code>, <code>format()</code>, y f-strings.',
  '"texto".metodo()\nf"variable es {variable}"',
  [{flag:'f-strings',description:'Formato de strings con expresiones Python (Python 3.6+)'},{flag:'split()',description:'Divide un string en lista'},{flag:'join()',description:'Une una lista de strings'},{flag:'strip()',description:'Elimina espacios al inicio y final'},{flag:'replace()',description:'Reemplaza substrings'}],
  [{desc:'F-strings',cmd:'nombre = "Ana"\nedad = 25\nprint(f"Hola {nombre}, tienes {edad} años")'}],
  [{desc:'Métodos comunes',cmd:'"  Hola Mundo  ".strip()        # "Hola Mundo"\n"a,b,c".split(",")             # ["a", "b", "c"]\n", ".join(["a", "b", "c"])      # "a, b, c"\n"Hola".replace("Hola", "Hi")    # "Hi"'}],
  [{desc:'Búsqueda',cmd:'"Hola mundo".find("mundo")  # 5\n"Hola mundo".count("o")     # 2\n"Hola".startswith("Ho")     # True'}],
  [{error:'TypeError: can only concatenate str to str',solution:'Convierte el valor a str() antes de concatenar, o usa f-strings.'}],
  ['F-strings son la forma más moderna y rápida de formatear strings','split() y join() son complementarios','Los strings son inmutables, cada método retorna uno nuevo'],
  ['py-regex','py-variables','py-functions'],
  [{q:'¿f-string o .format()?',a:'f-strings son más rápidos y legibles. .format() es útil para plantillas dinámicas.'}],
  [{title:'Documentación - Strings',href:'https://docs.python.org/3/library/stdtypes.html#string-methods'}]);

// 16. py-file-io
add('py-file-io','File I/O','Lectura y escritura de archivos.',
  'Python maneja archivos con <code>open()</code> y el gestor de contexto <code>with</code>. Soporta modos texto/binario, lectura/escritura, y manejo seguro de recursos.',
  'with open("archivo.txt", "r") as f:\n    contenido = f.read()',
  [{flag:'r',description:'Lectura (por defecto)'},{flag:'w',description:'Escritura (sobrescribe)'},{flag:'a',description:'Agrega al final'},{flag:'x',description:'Creación exclusiva (error si existe)'},{flag:'b',description:'Modo binario'}],
  [{desc:'Leer archivo',cmd:'with open("datos.txt", "r", encoding="utf-8") as f:\n    contenido = f.read()\n    # o líneas: lines = f.readlines()'}],
  [{desc:'Escribir archivo',cmd:'with open("salida.txt", "w", encoding="utf-8") as f:\n    f.write("Hola mundo\\n")\n    f.write("Segunda línea\\n")'}],
  [{desc:'Línea por línea',cmd:'with open("datos.txt") as f:\n    for linea in f:\n        print(linea.strip())'}],
  [{error:'FileNotFoundError',solution:'Verifica la ruta del archivo. Usa os.path.exists() o maneja la excepción.'},{error:'UnicodeDecodeError',solution:'Especifica encoding="utf-8" al abrir archivos de texto.'}],
  ['Siempre usa with para abrir archivos (gestiona el cierre)','Especifica encoding="utf-8" para consistencia','r+ permite lectura y escritura sin sobrescribir'],
  ['py-os-module','py-json-module','py-exceptions'],
  [{q:'¿read() o iterar líneas?',a:'read() carga todo en memoria (lento para archivos grandes). Iterar líneas es más eficiente en memoria.'}],
  [{title:'Documentación - Archivos',href:'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files'}]);

// 17. py-exceptions
add('py-exceptions','Exception Handling','Captura y manejo de errores con try/except.',
  'Python usa <code>try/except/else/finally</code> para manejar excepciones. Las excepciones son objetos jerárquicos con <code>Exception</code> como clase base principal.',
  'try:\n    ...\nexcept TipoError as e:\n    ...\nelse:\n    ...\nfinally:\n    ...',
  [{flag:'try',description:'Bloque que puede generar errores'},{flag:'except',description:'Captura un tipo específico de error'},{flag:'else',description:'Se ejecuta si no hubo excepción'},{flag:'finally',description:'Se ejecuta siempre'}],
  [{desc:'Básico',cmd:'try:\n    resultado = 10 / 0\nexcept ZeroDivisionError:\n    print("No se puede dividir por cero")'}],
  [{desc:'Múltiples excepciones',cmd:'try:\n    valor = int(input("Número: "))\nexcept ValueError:\n    print("Entrada inválida")\nexcept KeyboardInterrupt:\n    print("\\nCancelado")'}],
  [{error:'Excepción genérica',solution:'No uses bare except: esconde errores. Usa except Exception al menos.'}],
  ['Captura excepciones específicas, no genéricas','Siempre maneja excepciones que puedan ocurrir','finally es útil para liberar recursos (archivos, conexiones)'],
  ['py-functions','py-classes','py-file-io'],
  [{q:'¿Cuándo usar try/except?',a:'Cuando sabes que algo podría fallar y es recuperable: archivos, red, parsing, entrada de usuario.'}],
  [{title:'Documentación - Excepciones',href:'https://docs.python.org/3/tutorial/errors.html'}]);

// 18. py-classes
add('py-classes','classes','Define clases con la sintaxis de Python.',
  'Las clases en Python se definen con <code>class</code>. Soportan herencia, métodos, propiedades, métodos estáticos, y clases abstractas. <code>self</code> referencia la instancia actual.',
  'class Nombre:\n    def __init__(self, param):\n        self.param = param\n\n    def metodo(self):\n        ...',
  [{flag:'__init__',description:'Constructor de la clase'},{flag:'self',description:'Referencia a la instancia actual'},{flag:'@property',description:'Convierte un método en propiedad'},{flag:'@staticmethod',description:'Método sin acceso a self'},{flag:'@classmethod',description:'Recibe la clase como primer argumento (cls)'}],
  [{desc:'Clase básica',cmd:'class Persona:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.edad = edad\n\n    def saludar(self):\n        return f"Hola, soy {self.nombre}"\n\np = Persona("Ana", 25)\np.saludar()'}],
  [{desc:'@property',cmd:'class Circulo:\n    def __init__(self, radio):\n        self._radio = radio\n\n    @property\n    def area(self):\n        import math\n        return math.pi * self._radio ** 2'}],
  [{error:'Missing self parameter',solution:'Todos los métodos de instancia deben tener self como primer parámetro.'}],
  ['self es el primer parámetro explícito de cada método','__init__ es el constructor, no el inicializador','Usa @property para controlar acceso a atributos'],
  ['py-inheritance','py-decorators','py-args-kwargs'],
  [{q:'¿self es una palabra reservada?',a:'No, es una convención. Podrías usar "this" pero self es el estándar de Python.'}],
  [{title:'Documentación - Clases',href:'https://docs.python.org/3/tutorial/classes.html'}]);

// 19. py-inheritance
add('py-inheritance','Inheritance','Herencia entre clases en Python.',
  'Python soporta herencia simple y múltiple. <code>super()</code> llama al método del padre. Las clases heredan todas las propiedades y métodos de sus padres.',
  'class Hijo(Padre):\n    def __init__(self):\n        super().__init__()',
  [{flag:'super()',description:'Llama al método del padre'},{flag:'MRO',description:'Method Resolution Order: orden de herencia múltiple'}],
  [{desc:'Herencia básica',cmd:'class Animal:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def hablar(self):\n        pass\n\nclass Perro(Animal):\n    def hablar(self):\n        return "Guau!"'}],
  [{desc:'Herencia múltiple',cmd:'class A:\n    def metodo(self): return "A"\n\nclass B(A):\n    def metodo(self): return "B"\n\nclass C(A):\n    def metodo(self): return "C"\n\nclass D(B, C): pass\n\nD().metodo()  # "B" (sigue el MRO)'}],
  [{error:'super() en herencia múltiple',solution:'super() sigue el MRO (C3 linearization). No llames super().__init__() manualmente en herencia múltiple.'}],
  ['Python usa C3 linearization para resolver el MRO','super() es más seguro que llamar al padre directamente','isinstance() y issubclass() verifican la jerarquía'],
  ['py-classes','py-decorators','py-objects'],
  [{q:'¿super() o Parent.method()?',a:'super() es más mantenible y funciona correctamente en herencia múltiple. Evita hardcodear el nombre del padre.'}],
  [{title:'Documentación - Herencia',href:'https://docs.python.org/3/tutorial/classes.html#inheritance'}]);

// 20. py-imports
add('py-imports','Imports and Modules','Sistema de módulos de Python.',
  'Python organiza código en módulos y paquetes. <code>import</code> carga módulos, <code>from...import</code> importa elementos específicos. Los paquetes son directorios con <code>__init__.py</code>.',
  'import modulo\nfrom modulo import funcion\nfrom paquete.subpaquete import clase',
  [{flag:'import',description:'Importa un módulo completo'},{flag:'from...import',description:'Importa nombres específicos'},{flag:'as',description:'Renombra durante la importación'},{flag:'__init__.py',description:'Marca un directorio como paquete'}],
  [{desc:'Importaciones básicas',cmd:'import math\nprint(math.pi)\n\nfrom os import path\npath.exists("archivo.txt")\n\nimport numpy as np'}],
  [{desc:'Importación condicional',cmd:'try:\n    import ujson as json\nexcept ImportError:\n    import json'}],
  [{error:'ModuleNotFoundError',solution:'Verifica que el módulo esté instalado (pip install) y la ortografía.'}],
  ['from math import * es desaconsejado (pollutes namespace)','Las importaciones van al inicio del archivo','Usa __init__.py para controlar lo que se exporta del paquete'],
  ['py-modules','py-functions','py-os-module'],
  [{q:'¿import o from...import?',a:'import mantiene el namespace limpio (math.pi). from math import pi es más corto pero puede causar colisiones.'}],
  [{title:'Documentación - Módulos',href:'https://docs.python.org/3/tutorial/modules.html'}]);

// 21. py-decorators
add('py-decorators','Decorators','Modifica funciones con decoradores.',
  'Un decorador es una función que toma una función y retorna una versión modificada. Se aplican con <code>@decorador</code> antes de la definición de la función.',
  '@decorador\ndef funcion():\n    ...\n\ndef decorador(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper',
  [{flag:'@',description:'Sintaxis para aplicar un decorador'},{flag:'wrapper',description:'Función interna que envuelve la original'},{flag:'functools.wraps',description:'Preserva metadata de la función original'}],
  [{desc:'Decorador básico',cmd:'import functools\n\ndef log.decorador(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f"Llamando a {func.__name__}")\n        return func(*args, **kwargs)\n    return wrapper\n\n@log_decorator\ndef sumar(a, b):\n    return a + b'}],
  [{desc:'Decorador con parámetros',cmd:'def repetir(veces):\n    def decorador(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for _ in range(veces):\n                result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorador\n\n@repetir(3)\ndef saludar():\n    print("Hola")'}],
  [{error:'Wrapper sin functools.wraps',solution:'Sin wraps pierdes el __name__ y __doc__ de la función original.'}],
  ['Los decoradores son azúcar sintáctico: @dec es func = dec(func)','functools.wraps preserva metadata de la función','Los decoradores son comunes en Flask, Django, y testing'],
  ['py-functions','py-classes','py-iterators'],
  [{q:'¿Para qué sirven los decoradores?',a:'Logging, caching, autenticación, rate limiting, retry, timing, y modificar comportamiento sin cambiar el código.'}],
  [{title:'PEP 318 - Decorators',href:'https://peps.python.org/pep-0318/'},{title:'Documentación - Decorators',href:'https://docs.python.org/3/glossary.html#term-decorator'}]);

// 22. py-generators
add('py-generators','Generators','Funciones que producen valores de forma perezosa.',
  'Los generators son funciones que usan <code>yield</code> en lugar de <code>return</code>. Producen valores uno a uno sin cargar todo en memoria. Son ideales para secuencias grandes o infinitas.',
  'def generador():\n    yield valor1\n    yield valor2\n\nfor val in generador():\n    ...',
  [{flag:'yield',description:'Produce un valor y pausa la ejecución'},{flag:'yield from',description:'Delega a otro iterable/generator'}],
  [{desc:'Generator básico',cmd:'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor i in countdown(5):\n    print(i)  # 5, 4, 3, 2, 1'}],
  [{desc:'Generator expression',cmd:'cuadrados = (x**2 for x in range(1000000))\n# No consume memoria, produce valores bajo demanda\nsum(cuadrados)  # Calcula sin crear la lista'}],
  [{error:'Generator agotado',solution:'Un generator solo se puede iterar una vez. Convierte a list() si necesitas reusar.'}],
  ['yield produce valores bajo demanda (lazy evaluation)','Generator expressions usan () en lugar de []','Ideal para procesar archivos grandes línea por línea'],
  ['py-iterators','py-list-comprehensions','py-functions'],
  [{q:'¿Generators o listas?',a:'Generators: eficientes en memoria para secuencias grandes/infinits. Listas: rápidas para acceso aleatorio múltiple.'}],
  [{title:'Documentación - Generators',href:'https://docs.python.org/3/howto/functional.html#generators'}]);

// 23. py-iterators
add('py-iterators','Iterators','Protocolo de iteración en Python.',
  'Los iterators implementan <code>__iter__()</code> y <code>__next__()</code>. Python los usa internamente en for loops, comprehensions, y más. <code>iter()</code> obtiene un iterator, <code>next()</code> avanza.',
  'iter_obj = iter(secuencia)\nvalor = next(iter_obj)',
  [{flag:'__iter__',description:'Retorna el objeto iterator'},{flag:'__next__',description:'Retorna el siguiente elemento o lanza StopIteration'},{flag:'iter()',description:'Obtiene un iterator de un iterable'},{flag:'next()',description:'Avanza al siguiente elemento'}],
  [{desc:'Crear iterator personalizado',cmd:'class Contador:\n    def __init__(self, maximo):\n        self.maximo = maximo\n        self.actual = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.actual >= self.maximo:\n            raise StopIteration\n        self.actual += 1\n        return self.actual\n\nfor n in Contador(5):\n    print(n)  # 1, 2, 3, 4, 5'}],
  [{desc:'iter y next',cmd:'nums = [10, 20, 30]\nit = iter(nums)\nnext(it)   # 10\nnext(it)   # 20'}],
  [{error:'StopIteration',solution:'Se lanza cuando no hay más elementos. Los for loops la manejan automáticamente.'}],
  ['iter() + next() es la base de for loops','Un iterator se agota después de recorrerlo una vez','Los generators son la forma más fácil de crear iterators'],
  ['py-generators','py-lists','py-functions'],
  [{q:'¿Iterable vs Iterator?',a:'Iterable: tiene __iter__() (list, tuple, str). Iterator: tiene __iter__() y __next__() (generators, iter()).'}],
  [{title:'Documentación - Iterators',href:'https://docs.python.org/3/tutorial/classes.html#iterators'}]);

// 24. py-context-managers
add('py-context-managers','Context Managers','Gestiona recursos con with y contextlib.',
  'Los context managers aseguran la apertura y cierre correcto de recursos (archivos, conexiones, sockets) usando la sentencia <code>with</code>.',
  'with recurso as variable:\n    # usar recurso\n# recurso se cierra automáticamente',
  [{flag:'with',description:'Gestiona el contexto de un recurso'},{flag:'__enter__',description:'Se ejecuta al entrar al contexto'},{flag:'__exit__',description:'Se ejecuta al salir del contexto'},{flag:'contextlib.contextmanager',description:'Decorador para crear context managers con generators'}],
  [{desc:'Uso con archivos',cmd:'with open("datos.txt") as f:\n    contenido = f.read()\n# El archivo se cierra automáticamente'}],
  [{desc:'Context manager personalizado',cmd:'from contextlib import contextmanager\n\n@contextmanager\ndef timer():\n    import time\n    start = time.time()\n    yield\n    print(f"Tiempo: {time.time() - start:.2f}s")\n\nwith timer():\n    sum(range(1000000))'}],
  [{error:'Recursos no cerrados',solution:'Siempre usa with en lugar de open/close manual.'}],
  ['with() es la forma segura de manejar archivos y conexiones','contextlib simplifica la creación de context managers','Múltiples context managers en una línea: with a as x, b as y:'],
  ['py-file-io','py-functions','py-decorators'],
  [{q:'¿Por qué usar with?',a:'Garantiza que el recurso se cierre correctamente incluso si hay excepciones, evitando memory leaks.'}],
  [{title:'Documentación - Context Managers',href:'https://docs.python.org/3/reference/datamodel.html#with-statement-context-managers'}]);

// 25. py-regex
add('py-regex','Regular Expressions','Patrones de texto con el módulo re.',
  'El módulo <code>re</code> de Python ofrece expresiones regulares para búsqueda, reemplazo y validación de patrones de texto. Funciones clave: <code>search()</code>, <code>match()</code>, <code>findall()</code>, <code>sub()</code>.',
  'import re\nre.search(patrones, texto)\nre.findall(patrones, texto)',
  [{flag:'re.search()',description:'Busca el primer patrón en cualquier parte'},{flag:'re.match()',description:'Busca al inicio del string'},{flag:'re.findall()',description:'Retorna todas las coincidencias como lista'},{flag:'re.sub()',description:'Reemplaza coincidencias'},{flag:'re.compile()',description:'Pre-compila un patrón para reutilizar'}],
  [{desc:'Básico',cmd:'import re\n\nre.search(r"\\d+", "Hay 42 gatos")  # Match: "42"\nre.findall(r"\\d+", "1 2 3")        # ["1", "2", "3"]'}],
  [{desc:'Grupos de captura',cmd:'match = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "2025-01-15")\nmatch.group(1)  # "2025"\nmatch.group(2)  # "01"'}],
  [{desc:'Compiled pattern',cmd:'EMAIL_RE = re.compile(r"[^\\s@]+@[^\\s@]+\\.[^\\s@]+")\nEMAIL_RE.findall("Contacta a a@b.com o c@d.org")'}],
  [{error:'re.search() vs re.match()',solution:'match() solo busca al inicio. search() busca en todo el string.'}],
  ['Usa r"" raw strings para patrones regex','compile() mejora rendimiento para patrones reutilizados','re.sub() es más potente que str.replace() para patrones'],
  ['py-string-methods','py-functions','py-file-io'],
  [{q:'¿re o str methods?',a:'str métodos para búsquedas simples (find, replace). re para patrones complejos, grupos de captura, y validación.'}],
  [{title:'Documentación - re',href:'https://docs.python.org/3/library/re.html'}]);

// 26. py-os-module
add('py-os-module','os Module','Interactúa con el sistema operativo.',
  'El módulo <code>os</code> ofrece funciones para interactuar con el sistema operativo: rutas de archivos, directorios, variables de entorno, y procesos.',
  'import os\nos.getcwd()\nos.listdir(".")\nos.path.join("dir", "file.txt")',
  [{flag:'os.path',description:'Operaciones con rutas de archivos'},{flag:'os.environ',description:'Variables de entorno'},{flag:'os.listdir()',description:'Lista contenido de directorio'},{flag:'os.makedirs()',description:'Crea directorios anidados'}],
  [{desc:'Rutas y archivos',cmd:'import os\nos.getcwd()                    # Directorio actual\nos.listdir(".")                # Lista directorio\nos.path.exists("archivo.txt")  # Verifica existencia\nos.path.join("dir", "file")    # Une rutas'}],
  [{desc:'Directorios y entorno',cmd:'os.makedirs("a/b/c", exist_ok=True)  # Crea jerarquía\nos.environ.get("HOME", "/tmp")        # Variable de env\nos.rename("viejo.txt", "nuevo.txt")   # Renombra'}],
  [{error:'FileNotFoundError',solution:'Usa os.makedirs(exist_ok=True) para crear directorios sin error si ya existen.'}],
  ['os.path.join es más portable que concatenar strings con /','os.makedirs(exist_ok=True) evita errores','os.walk() recorre jerarquías de directorios'],
  ['py-file-io','py-sys-module','py-shutil'],
  [{q:'¿os.path o pathlib?',a:'pathlib es más moderno y orientado a objetos (Python 3.4+). os.path es funcional y más compatible.'}],
  [{title:'Documentación - os',href:'https://docs.python.org/3/library/os.html'}]);

// 27. py-sys-module
add('py-sys-module','sys Module','Acceso a parámetros del sistema e interprete.',
  'El módulo <code>sys</code> proporciona acceso a parámetros del intérprete, funciones del sistema, y manipulación del path de importación.',
  'import sys\nsys.argv\nsys.path\nsys.exit()',
  [{flag:'sys.argv',description:'Argumentos de línea de comandos'},{flag:'sys.path',description:'Rutas de búsqueda de módulos'},{flag:'sys.exit()',description:'Termina el programa'},{flag:'sys.version',description:'Versión de Python'}],
  [{desc:'Argumentos de línea de comandos',cmd:'import sys\n\nprint(f"Programa: {sys.argv[0]}")\nprint(f"Argumentos: {sys.argv[1:]}")\n# Ejecutar: python script.py arg1 arg2'}],
  [{desc:'Modificar path',cmd:'import sys\nsys.path.append("/mi/modulo")\nimport mi_modulo'}],
  [{desc:'Info del sistema',cmd:'import sys\nprint(sys.version)\nprint(sys.platform)\nprint(sys.maxsize)'}],
  [{error:'sys.exit() y try/except',solution:'sys.exit() lanza SystemExit. Maneja con except SystemExit si necesitas limpieza.'}],
  ['sys.argv[0] es el nombre del script','sys.exit() es preferido a exit() en scripts','sys.path controla dónde Python busca módulos'],
  ['py-os-module','py-variables','py-exceptions'],
  [{q:'¿sys.exit() o exit()?',a:'sys.exit() es la forma estándar. exit() es para el intérprete interactivo. Usa sys.exit() en scripts.'}],
  [{title:'Documentación - sys',href:'https://docs.python.org/3/library/sys.html'}]);

// 28. py-json-module
add('py-json-module','json Module','Serializa y deserializa JSON.',
  'El módulo <code>json</code> convierte objetos Python a JSON (<code>dumps</code>) y JSON a Python (<code>loads</code>). Es esencial para APIs y configuración.',
  'import json\njson.dumps(objeto)\njson.loads(string)',
  [{flag:'dumps()',description:'Convierte Python a string JSON (serializar)'},{flag:'loads()',description:'Convierte string JSON a Python (deserializar)'},{flag:'dump()',description:'Escribe JSON a un archivo'},{flag:'load()',description:'Lee JSON desde un archivo'}],
  [{desc:'Serializar y deserializar',cmd:'import json\n\ndata = {"nombre": "Ana", "edad": 25}\njson_str = json.dumps(data, indent=2)\nprint(json_str)\n\nobj = json.loads(json_str)'}],
  [{desc:'Archivos JSON',cmd:'import json\n\n# Escribir\nwith open("config.json", "w") as f:\n    json.dump(config, f, indent=2)\n\n# Leer\nwith open("config.json") as f:\n    config = json.load(f)'}],
  [{error:'JSONDecodeError',solution:'El string no es JSON válido. Verifica el formato antes de loads().'},{error:'TypeError: not JSON serializable',solution:'El objeto tiene tipos no serializables (datetime, set). Conviertelos o usa default parameter.'}],
  ['dumps() con indent=2 para formato legible','loads() para parsear respuestas de APIs','Maneja JSONDecodeError al parsear input externo'],
  ['py-dictionaries','py-fetch','py-file-io'],
  [{q:'¿dumps o dump?',a:'dumps() retorna un string. dump() escribe directamente a un archivo.'}],
  [{title:'Documentación - json',href:'https://docs.python.org/3/library/json.html'}]);

// 29. py-datetime
add('py-datetime','datetime Module','Manejo de fechas y horas.',
  'El módulo <code>datetime</code> ofrece clases para fechas, horas, timedelta, y zonas horarias. Es la forma estándar de trabajar con fechas en Python.',
  'from datetime import datetime, date, timedelta\nnow = datetime.now()\ndelta = timedelta(days=7)',
  [{flag:'datetime',description:'Fecha y hora completas'},{flag:'date',description:'Solo fecha'},{flag:'time',description:'Solo hora'},{flag:'timedelta',description:'Diferencia entre fechas'},{flag:'strftime()',description:'Convierte datetime a string con formato'},{flag:'strptime()',description:'Convierte string a datetime'}],
  [{desc:'Crear y formatear',cmd:'from datetime import datetime\n\nnow = datetime.now()\nnow.strftime("%d/%m/%Y %H:%M")\n# "15/01/2025 10:30"\n\nespecifica = datetime(2025, 1, 15, 10, 30)'}],
  [{desc:'Diferencias',cmd:'from datetime import datetime, timedelta\n\nfecha1 = datetime(2025, 1, 1)\nfecha2 = datetime(2025, 12, 31)\ndelta = fecha2 - fecha1\ndelta.days  # 364\n\nfuturo = datetime.now() + timedelta(days=30)'}],
  [{error:'strftime format codes',solution:'Consulta la documentación para los códigos: %Y=año, %m=mes, %d=día, %H=hora, %M=minuto.'}],
  ['Usa strftime() y strptime() para formato personalizado','timedelta para cálculos de fechas','datetime.now() retorna la hora local del sistema'],
  ['py-json-module','py-string-methods','py-variables'],
  [{q:'¿datetime o time?',a:'datetime ofrece más funcionalidad y es más fácil de usar. time() es para timestamps Unix de bajo nivel.'}],
  [{title:'Documentación - datetime',href:'https://docs.python.org/3/library/datetime.html'}]);

// 30. py-pip
add('py-pip','pip','Gestor de paquetes de Python.',
  '<code>pip</code> es el gestor de paquetes estándar de Python. Instala, actualiza y elimina paquetes desde PyPI. Python 3.4+ incluye pip por defecto.',
  'pip install paquete\npip install paquete==1.0.0\npip uninstall paquete',
  [{flag:'install',description:'Instala un paquete'},{flag:'uninstall',description:'Elimina un paquete'},{flag:'list',description:'Muestra paquetes instalados'},{flag:'freeze',description:'Lista paquetes con versiones (requirements.txt)'},{flag:'--upgrade',description:'Actualiza un paquete'},{flag:'-r requirements.txt',description:'Instala desde archivo de requisitos'}],
  [{desc:'Instalar paquete',cmd:'pip install requests\npip install flask==2.3.0\npip install numpy pandas'}],
  [{desc:'Gestionar paquetes',cmd:'pip list                        # Paquetes instalados\npip freeze > requirements.txt   # Generar requirements\npip install -r requirements.txt  # Instalar desde archivo'}],
  [{desc:'Buscar y verificar',cmd:'pip show requests      # Info del paquete\npip search requests    # Buscar (limitado)'}],
  [{error:'Permission denied',solution:'Usa pip install --user o crea un virtual environment.'},{error:'pip no encontrado',solution:'Python 3.4+ incluye pip. Verifica: python -m pip --version.'}],
  ['Usa virtual environments para aislar dependencias','Genera requirements.txt con pip freeze','pip install --upgrade pip para mantener pip actualizado'],
  ['py-imports','py-os-module','py-sys-module'],
  [{q:'¿pip o conda?',a:'pip es el estándar para Python puro. conda es mejor para paquetes con dependencias de sistema (data science).'}],
  [{title:'PyPI',href:'https://pypi.org/'},{title:'Documentación - pip',href:'https://pip.pypa.io/en/stable/'}]);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/python.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' Python cheatsheet entries');
