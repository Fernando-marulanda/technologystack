const fs = require('fs');
const data = {};

function svg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>`;
}

const DEFAULT_ICON = '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>';

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, iconPaths) {
  data[id] = {
    id, title, description: desc, category: 'SQL',
    icon: svg(iconPaths || DEFAULT_ICON),
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: [{title:'Documentación SQL - W3Schools', href:'https://www.w3schools.com/sql/'}],
    faq
  };
}

// ==========================================
// 1. SELECT
// ==========================================
add('sql-select','SELECT','Selecciona datos de una o más tablas.',
  'La instrucción <code>SELECT</code> es la base de todas las consultas SQL. Permite recuperar datos específicos de una o más tablas, pudiendo filtrar columnas, aplicar funciones de agregación y combinar resultados de múltiples fuentes.',
  'SELECT columna1, columna2 FROM tabla WHERE condición;',
  [{flag:'columna1, columna2',description:'Columnas a seleccionar (usar * para todas)'},{flag:'FROM tabla',description:'Tabla de origen de los datos'},{flag:'WHERE condición',description:'Filtra filas según una condición'},{flag:'DISTINCT',description:'Elimina filas duplicadas'},{flag:'TOP N / LIMIT N',description:'Limita la cantidad de resultados'}],
  [{desc:'Seleccionar todas las columnas',cmd:'SELECT * FROM empleados;'},
   {desc:'Seleccionar columnas específicas',cmd:'SELECT nombre, salario FROM empleados;'},
   {desc:'Con alias de columna',cmd:'SELECT nombre AS Nombre, salario AS Sueldo FROM empleados;'},
   {desc:'Con condición WHERE',cmd:'SELECT nombre, departamento FROM empleados WHERE salario > 30000;'}],
  [{desc:'Seleccionar con expresiones calculadas',cmd:'SELECT nombre, salario * 1.1 AS salario_ajustado FROM empleados;'},
   {desc:'Seleccionar con función y agrupación',cmd:'SELECT departamento, COUNT(*) AS total FROM empleados GROUP BY departamento;'},
   {desc:'Subconsulta en SELECT',cmd:'SELECT nombre, salario, (SELECT AVG(salario) FROM empleados) AS promedio FROM empleados;'}],
  [{error:'Columna desconocida en la consulta',solution:'Verifica los nombres de las columnas con SHOW COLUMNS FROM tabla;'},
   {error:'No se seleccionó ninguna tabla',solution:'Asegúrate de incluir la cláusula FROM con la tabla correcta.'}],
  ['Siempre especifica las columnas en lugar de usar * en producción','Usa aliases para mejorar la legibilidad','Combina SELECT con WHERE para filtrar resultados'],
  ['sql-where','sql-order-by','sql-distinct'],
  [{q:'¿SELECT * vs especificar columnas?',a:'Especificar columnas es más eficiente porque solo carga los datos necesarios. SELECT * carga todas las columnas innecesariamente.'},
   {q:'¿Puedo usar SELECT sin FROM?',a:'Sí, en algunos motores: SELECT 1+1; o SELECT NOW();. Es válido para expresiones simples.'}]);

// ==========================================
// 2. WHERE
// ==========================================
add('sql-where','WHERE','Filtra filas según condiciones especificadas.',
  'La cláusula <code>WHERE</code> filtra los registros devueltos por una consulta según una o más condiciones. Es fundamental para recuperar solo los datos relevantes. Se ejecuta antes de GROUP BY y HAVING.',
  'SELECT columnas FROM tabla WHERE condición;',
  [{flag:'=, !=, <>',description:'Igual, distinto'},{flag:'>, <, >=, <=',description:'Comparaciones numéricas'},{flag:'BETWEEN',description:'Rango inclusivo'},{flag:'LIKE',description:'Coincidencia con patrón'},{flag:'IN',description:'Coincidencia con una lista'},{flag:'IS NULL, IS NOT NULL',description:'Comprobación de nulidad'}],
  [{desc:'Igualdad exacta',cmd:"SELECT * FROM productos WHERE categoria = 'Electrónica';"},
   {desc:'Comparación numérica',cmd:'SELECT * FROM empleados WHERE salario >= 40000;'},
   {desc:'Rango de fechas',cmd:"SELECT * FROM pedidos WHERE fecha BETWEEN '2025-01-01' AND '2025-12-31';"},
   {desc:'Valores NULL',cmd:'SELECT * FROM clientes WHERE telefono IS NOT NULL;'}],
  [{desc:'Múltiples condiciones con AND',cmd:"SELECT * FROM empleados WHERE departamento = 'Ventas' AND salario > 50000;"},
   {desc:'Excluir con NOT IN',cmd:'SELECT * FROM productos WHERE id NOT IN (101, 102, 103);'},
   {desc:'Patrón con LIKE',cmd:"SELECT * FROM clientes WHERE email LIKE '%@gmail.com';"}],
  [{error:'Uso incorrecto de comillas con fechas',solution:'Depende del motor: MySQL usa \'2025-01-01\', SQL Server puede usar sin comillas.'},
   {error:'NULL no funciona con =',solution:'Usa IS NULL o IS NOT NULL, nunca = NULL o != NULL.'}],
  ['Evita usar WHERE sin índice en tablas grandes','Usa IS NULL/IS NOT NULL para valores nulos','Las condiciones con OR pueden ser lentas; considera usar UNION'],
  ['sql-and-or','sql-between','sql-like'],
  [{q:'¿WHERE vs HAVING?',a:'WHERE filtra filas antes de agrupar. HAVING filta después de GROUP BY. WHERE no puede usar funciones de agregación.'},
   {q:'¿NULL es igual a vacío?',a:'No. NULL representa un valor desconocido. Vacío ("") es una cadena de longitud cero. Son diferentes.'}]);

// ==========================================
// 3. AND / OR
// ==========================================
add('sql-and-or','AND / OR','Combina múltiples condiciones en cláusulas WHERE.',
  'Los operadores <code>AND</code> y <code>OR</code> permiten combinar múltiples condiciones en una consulta WHERE. AND requiere que todas las condiciones sean verdaderas; OR requiere que al menos una sea verdadera.',
  'SELECT columnas FROM tabla WHERE condición1 AND condición2;\nSELECT columnas FROM tabla WHERE condición1 OR condición2;',
  [{flag:'AND',description:'Ambas condiciones deben cumplirse'},{flag:'OR',description:'Al menos una condición debe cumplirse'},{flag:'() paréntesis',description:'Agrupa condiciones para controlar precedencia'}],
  [{desc:'Dos condiciones con AND',cmd:"SELECT * FROM empleados WHERE departamento = 'IT' AND salario > 50000;"},
   {desc:'Dos condiciones con OR',cmd:"SELECT * FROM productos WHERE categoria = 'Ropa' OR categoria = 'Zapatos';"},
   {desc:'Combinar AND y OR con paréntesis',cmd:"SELECT * FROM empleados WHERE (departamento = 'Ventas' OR departamento = 'Marketing') AND salario > 40000;"}],
  [{desc:'Múltiples condiciones AND',cmd:'SELECT * FROM pedidos WHERE estado = \'Entregado\' AND total > 100 AND YEAR(fecha) = 2025;'},
   {desc:'Condición NOT con AND',cmd:'SELECT * FROM empleados WHERE NOT departamento = \'Desarrollo\' AND salario > 30000;'}],
  [{error:'Confusión de precedencia AND/OR',solution:'AND tiene mayor precedencia que OR. Usa paréntesis para clarificar el orden deseado.'},
   {error:'Demasiadas condiciones OR',solution:'Considera usar IN o UNION para mejorar legibilidad y rendimiento.'}],
  ['Siempre usa paréntesis cuando combines AND y OR','AND es más restrictivo, OR más permisivo','Comienza con las condiciones más selectivas para optimizar'],
  ['sql-where','sql-in','sql-not-null'],
  [{q:'¿AND tiene precedencia sobre OR?',a:'Sí, AND se evalúa primero. Usa paréntesis explícitos para evitar ambigüedades: WHERE (A OR B) AND C.'},
   {q:'¿Cómo optimizar múltiples OR?',a:'Usa IN para valores de la misma columna, o UNION para combinar consultas con índices diferentes.'}]);

// ==========================================
// 4. ORDER BY
// ==========================================
add('sql-order-by','ORDER BY','Ordena los resultados por una o más columnas.',
  'La cláusula <code>ORDER BY</code> ordena los resultados de una consulta. Por defecto ordena ascendente (ASC). Se puede ordenar por múltiples columnas y especificar la dirección del orden.',
  'SELECT columnas FROM tabla ORDER BY columna [ASC|DESC], columna2 [ASC|DESC];',
  [{flag:'ASC',description:'Orden ascendente (por defecto)'},{flag:'DESC',description:'Orden descendente'},{flag:'ORDER BY 1',description:'Ordena por la primera columna del SELECT'}],
  [{desc:'Orden ascendente por nombre',cmd:'SELECT * FROM empleados ORDER BY nombre ASC;'},
   {desc:'Orden descendente por salario',cmd:'SELECT * FROM empleados ORDER BY salario DESC;'},
   {desc:'Ordenar por múltiples columnas',cmd:'SELECT * FROM empleados ORDER BY departamento ASC, salario DESC;'},
   {desc:'Ordenar por columna calculada',cmd:'SELECT nombre, salario * 12 AS anual FROM empleados ORDER BY anual DESC;'}],
  [{desc:'Ordenar por alias',cmd:'SELECT nombre, salario AS s FROM empleados ORDER BY s DESC;'},
   {desc:'Ordenar con NULLs al final',cmd:'SELECT * FROM empleados ORDER BY comision IS NULL, comision DESC;'}],
  [{error:'Columna no está en el SELECT',solution:'En la mayoría de motores puedes ordenar por columnas no en SELECT, pero en modo ONLY_FULL_GROUP_BY puede fallar.'},
   {error:'Rendimiento lento con ORDER BY',solution:'Crea un índice en las columnas de ordenamiento.'}],
  ['Usa índices en columnas de ORDER BY para mejorar rendimiento','ORDER BY es costoso en tablas grandes sin índices','NULLs pueden ordenarse primero o último según el motor'],
  ['sql-limit','sql-select','sql-group-by'],
  [{q:'¿Cómo ordenar alfabéticamente en español?',a:'Depende del collation de la columna. Ejemplo: ORDER BY nombre COLLATE utf8_spanish_ci.'},
   {q:'¿Se puede ordenar por expresión?',a:'Sí: ORDER BY salario * 1.1 DESC. También con funciones: ORDER BY LENGTH(nombre).'}]);

// ==========================================
// 5. INSERT INTO
// ==========================================
add('sql-insert','INSERT INTO','Inserta nuevos registros en una tabla.',
  'La instrucción <code>INSERT INTO</code> agrega nuevas filas a una tabla. Puede insertar una o múltiples filas, especificando columnas o proporcionando valores para todas.',
  'INSERT INTO tabla (columna1, columna2) VALUES (valor1, valor2);\nINSERT INTO tabla VALUES (valor1, valor2, ...);',
  [{flag:'VALUES',description:'Especifica los valores a insertar'},{flag:'columnas',description:'Lista de columnas destino (opcional si insertas en todas)'},{flag:'INSERT ... SELECT',description:'Inserta resultados de otra consulta'}],
  [{desc:'Insertar una fila',cmd:"INSERT INTO empleados (nombre, departamento, salario) VALUES ('Ana García', 'Ventas', 45000);"},
   {desc:'Insertar varias filas',cmd:"INSERT INTO productos (nombre, precio) VALUES ('Laptop', 999.99), ('Mouse', 29.99), ('Teclado', 49.99);"},
   {desc:'Insertar todas las columnas',cmd:"INSERT INTO categorias VALUES (1, 'Electrónica', 'Dispositivos electrónicos');"}],
  [{desc:'Insertar con SELECT',cmd:'INSERT INTO respaldo (id, nombre) SELECT id, nombre FROM empleados WHERE departamento = \'Ventas\';'},
   {desc:'Insertar solo si no existe',cmd:"INSERT INTO configuracion (clave, valor) SELECT 'tema', 'oscuro' WHERE NOT EXISTS (SELECT 1 FROM configuracion WHERE clave = 'tema');"}],
  [{error:'Column count mismatch',solution:'El número de valores debe coincidir con el número de columnas especificadas.'},
   {error:'Duplicate entry for key',solution:'Intentas insertar un valor duplicado en una columna con clave primaria o UNIQUE.'},
   {error:'Incorrect datetime value',solution:'Verifica el formato de fecha: YYYY-MM-DD HH:MM:SS.'}],
  ['Siempre especifica las columnas explícitamente','Usa transacciones para inserts múltiples','INSERT ... SELECT es útil para migraciones de datos'],
  ['sql-update','sql-delete','sql-create-table'],
  [{q:'¿Cómo insertar múltiples filas?',a:'VALUES (v1,v2), (v3,v4), (v5,v6). Es más eficiente que múltiples INSERT individuales.'},
   {q:'¿Qué pasa si no especifico columnas?',a:'Debes proporcionar valores para TODAS las columnas en el orden definido de la tabla.'}]);

// ==========================================
// 6. UPDATE
// ==========================================
add('sql-update','UPDATE','Actualiza registros existentes en una tabla.',
  'La instrucción <code>UPDATE</code> modifica los valores de columnas en filas existentes. Siempre usa WHERE para evitar actualizar todas las filas accidentalmente.',
  'UPDATE tabla SET columna1 = valor1, columna2 = valor2 WHERE condición;',
  [{flag:'SET',description:'Especifica las columnas y nuevos valores'},{flag:'WHERE',description:'Filtra qué filas actualizar (¡CRÍTICO!)'}],
  [{desc:'Actualizar un campo',cmd:"UPDATE empleados SET salario = 50000 WHERE id = 101;"},
   {desc:'Actualizar múltiples campos',cmd:"UPDATE empleados SET salario = 55000, departamento = 'Gerencia' WHERE id = 101;"},
   {desc:'Actualizar con condición',cmd:"UPDATE productos SET precio = precio * 1.10 WHERE categoria = 'Electrónica';"}],
  [{desc:'Actualizar con JOIN',cmd:'UPDATE empleados e SET e.salario = e.salario * 1.05 FROM departamentos d WHERE e.dept_id = d.id AND d.presupuesto > 100000;'},
   {desc:'Actualizar con subconsulta',cmd:"UPDATE empleados SET salario = (SELECT AVG(salario) FROM empleados) WHERE salario < 30000;"}],
  [{error:'UPDATE sin WHERE',solution:'¡PELIGRO! Actualiza TODAS las filas. Siempre incluye WHERE a menos que quieras modificar la tabla completa.'},
   {error:'Cannot update a computed column',solution:'No puedes actualizar directamente una columna calculada.'}],
  ['NUNCA ejecutes UPDATE sin WHERE a menos que sea intencional','Usa una consulta SELECT con el mismo WHERE antes de actualizar','Haz backup antes de updates masivos'],
  ['sql-insert','sql-delete','sql-where'],
  [{q:'¿Cómo deshacer un UPDATE accidentado?',a:'Si usas transacciones,ROLLBACK. Sin transacciones, necesitas un backup o restauración de.point-in-time.'},
   {q:'¿Se puede actualizar varias tablas?',a:'Depende del motor. MySQL no permite UPDATE multitable directamente, otros como PostgreSQL sí.'}]);

// ==========================================
// 7. DELETE
// ==========================================
add('sql-delete','DELETE','Elimina registros de una tabla.',
  'La instrucción <code>DELETE</code> elimina filas de una tabla. Siempre usa WHERE a menos que quieras eliminar todas las filas. Alternativa: TRUNCATE para borrar todo rápidamente.',
  'DELETE FROM tabla WHERE condición;',
  [{flag:'WHERE',description:'Filtra qué filas eliminar (¡CRÍTICO!)'},{flag:'DELETE FROM tabla',description:'Elimina TODAS las filas (sin WHERE)'}],
  [{desc:'Eliminar una fila',cmd:'DELETE FROM empleados WHERE id = 101;'},
   {desc:'Eliminar con condición',cmd:"DELETE FROM pedidos WHERE fecha < '2024-01-01';"},
   {desc:'Eliminar todos los registros',cmd:'DELETE FROM temporal;'}],
  [{desc:'Eliminar con JOIN',cmd:'DELETE e FROM empleados e INNER JOIN departamentos d ON e.dept_id = d.id WHERE d.cerrado = 1;'},
   {desc:'Eliminar duplicados conservando uno',cmd:'DELETE t1 FROM productos t1 INNER JOIN productos t2 WHERE t1.id > t2.id AND t1.nombre = t2.nombre;'}],
  [{error:'DELETE sin WHERE',solution:'Elimina TODAS las filas. Siempre verifica la condición antes de ejecutar.'},
   {error:'Cannot delete or update a parent row',solution:'Violación de integridad referencial. Elimina primero los registros dependientes o usa CASCADE.'}],
  ['DELETE sin WHERE elimina todo, usa con extrema precaución','Usa TRUNCATE para borrar todo más rápido','DELETE genera logs, TRUNCATE es más ligero pero no deshacer por fila'],
  ['sql-update','sql-drop-table','sql-truncate'],
  [{q:'¿DELETE vs TRUNCATE?',a:'DELETE es más lento pero genera logs por fila y puede usarse con WHERE. TRUNCATE es rápido, sin WHERE, y reinicia AUTO_INCREMENT.'},
   {q:'¿Cómo eliminar duplicados?',a:"DELETE t1 FROM t1 INNER JOIN t2 WHERE t1.col = t2.col AND t1.id > t2.id;' o usa ROW_NUMBER() en motores modernos."}]);

// ==========================================
// 8. CREATE TABLE
// ==========================================
add('sql-create-table','CREATE TABLE','Crea una nueva tabla en la base de datos.',
  'La instrucción <code>CREATE TABLE</code> define una nueva tabla con sus columnas, tipos de datos y restricciones. Es el bloque fundamental del diseño de bases de datos relacionales.',
  'CREATE TABLE nombre_tabla (\n  columna1 tipo_dato [restricciones],\n  columna2 tipo_dato [restricciones],\n  ...\n);',
  [{flag:'tipo_dato',description:'INT, VARCHAR(n), TEXT, DATE, DECIMAL(p,s), BOOLEAN, etc.'},{flag:'PRIMARY KEY',description:'Define la clave primaria'},{flag:'FOREIGN KEY',description:'Define relación con otra tabla'},{flag:'NOT NULL',description:'No permite valores nulos'},{flag:'DEFAULT',description:'Valor por defecto'},{flag:'AUTO_INCREMENT',description:'Autoincrementa el valor (MySQL)'}],
  [{desc:'Tabla básica',cmd:'CREATE TABLE empleados (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  nombre VARCHAR(100) NOT NULL,\n  email VARCHAR(150) UNIQUE,\n  salario DECIMAL(10,2)\n);'},
   {desc:'Tabla con clave foránea',cmd:'CREATE TABLE pedidos (\n  id INT PRIMARY KEY,\n  cliente_id INT,\n  fecha DATE DEFAULT CURRENT_DATE,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id)\n);'},
   {desc:'Tabla con restricciones completas',cmd:'CREATE TABLE productos (\n  id INT PRIMARY KEY,\n  nombre VARCHAR(200) NOT NULL,\n  precio DECIMAL(10,2) CHECK (precio > 0),\n  stock INT DEFAULT 0\n);'}],
  [{desc:'Tabla con índice',cmd:'CREATE TABLE usuarios (\n  id INT PRIMARY KEY,\n  email VARCHAR(100) UNIQUE,\n  INDEX idx_nombre (nombre)\n);'},
   {desc:'Crear tabla desde otra',cmd:'CREATE TABLE respaldo AS SELECT * FROM empleados WHERE 1=0;'}],
  [{error:'Table already exists',solution:'Usa CREATE TABLE IF NOT EXISTS para evitar errores si la tabla ya existe.'},
   {error:'Column count does not match',solution:'Verifica que cada columna tenga un tipo de dato válido.'},
   {error:'Data truncation',solution:'El tipo de dato no soporta el valor proporcionado.'}],
  ['Define PRIMARY KEY siempre en cada tabla','Usa VARCHAR(255) o VARCHAR(n) apropiadamente','Nombra las tablas en singular y snake_case'],
  ['sql-alter-table','sql-drop-table','sql-constraints'],
  [{q:'¿INT vs BIGINT?',a:'INT va hasta ~2.1 mil millones. BIGINT hasta 9.2 quintillones. Usa BIGINT si esperas muchos registros.'},
   {q:'¿Cuándo usar TEXT vs VARCHAR?',a:'VARCHAR es más eficiente y tiene límite definido. TEXT es para contenido largo y variable.'}]);

// ==========================================
// 9. ALTER TABLE
// ==========================================
add('sql-alter-table','ALTER TABLE','Modifica la estructura de una tabla existente.',
  'La instrucción <code>ALTER TABLE</code> permite agregar, modificar o eliminar columnas, así como agregar restricciones y índices a una tabla existente.',
  'ALTER TABLE tabla ACCION;',
  [{flag:'ADD columna tipo',description:'Agrega una nueva columna'},{flag:'DROP COLUMN columna',description:'Elimina una columna'},{flag:'MODIFY columna tipo',description:'Cambia el tipo de dato'},{flag:'RENAME COLUMN vieja TO nueva',description:'Renombra una columna'},{flag:'ADD CONSTRAINT',description:'Agrega una restricción'}],
  [{desc:'Agregar columna',cmd:'ALTER TABLE empleados ADD COLUMN fecha_contratacion DATE;'},
   {desc:'Eliminar columna',cmd:'ALTER TABLE empleados DROP COLUMN telefono;'},
   {desc:'Modificar tipo de dato',cmd:'ALTER TABLE empleados MODIFY COLUMN salario DECIMAL(12,2);'},
   {desc:'Renombrar columna',cmd:'ALTER TABLE empleados RENAME COLUMN nombre TO nombre_completo;'}],
  [{desc:'Agregar clave foránea',cmd:'ALTER TABLE pedidos ADD CONSTRAINT fk_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id);'},
   {desc:'Agregar valor por defecto',cmd:'ALTER TABLE empleados ALTER COLUMN estado SET DEFAULT \'Activo\';'}],
  [{error:'Cannot drop column used in foreign key',solution:'Elimina primero la restricción de clave foránea que usa la columna.'},
   {error:'Duplicate column name',solution:'La columna ya existe en la tabla.'},
   {error:'Data truncation for column',solution:'Los datos existentes no caben en el nuevo tipo de dato.'}],
  ['Prueba ALTER TABLE en entorno de desarrollo primero','Mantén backup antes de modificar estructura','Usa IF EXISTS cuando sea posible para evitar errores'],
  ['sql-create-table','sql-drop-table','sql-drop-column'],
  [{q:'¿Cómo agregar una columna NOT NULL a tabla con datos?',a:'Agrega la columna con DEFAULT, luego actualiza los datos existentes, y finalmente agrega NOT NULL.'},
   {q:'¿Se pueden cambiar múltiples columnas?',a:'En MySQL puedes hacer varios cambios en un solo ALTER TABLE separados por comas. En PostgreSQL no.'}]);

// ==========================================
// 10. DROP TABLE
// ==========================================
add('sql-drop-table','DROP TABLE','Elimina una tabla y todos sus datos permanentemente.',
  'La instrucción <code>DROP TABLE</code> elimina la tabla completamente incluyendo estructura y datos. Usa IF EXISTS para evitar errores si la tabla no existe.',
  'DROP TABLE [IF EXISTS] nombre_tabla;',
  [{flag:'IF EXISTS',description:'No genera error si la tabla no existe'}],
  [{desc:'Eliminar una tabla',cmd:'DROP TABLE temporal;'},
   {desc:'Eliminar sin error si no existe',cmd:'DROP TABLE IF EXISTS temporal;'},
   {desc:'Eliminar múltiples tablas',cmd:'DROP TABLE IF EXISTS logs, temporal, respaldo;'}],
  [{desc:'Eliminar tablas con relaciones',cmd:'DROP TABLE IF EXISTS detalles, pedidos;  -- primero las dependientes'},
   {desc:'Verificar antes de eliminar',cmd:'SHOW TABLES LIKE \'temporal\'; -- verificar que existe'}],
  [{error:'Cannot drop table referenced by foreign key',solution:'Elimina primero las tablas que dependen de ella, o usa CASCADE (si el motor lo soporta).'},
   {error:'Unknown table',solution:'La tabla no existe. Usa IF EXISTS para evitar errores.'}],
  ['NUNCA elimines tablas de producción sin backup','DROP TABLE es irreversible; usa TRUNCATE si solo necesitas borrar datos','Siempre verifica la existencia con IF EXISTS'],
  ['sql-delete','sql-alter-table','sql-create-table'],
  [{q:'¿DROP TABLE vs DELETE vs TRUNCATE?',a:'DROP elimina la tabla completa (estructura + datos). DELETE borra filas (con WHERE). TRUNCATE borra todo rápido pero mantiene la estructura.'},
   {q:'¿Se puede deshacer DROP TABLE?',a:'No directamente. En algunos motores se puede con flashback o restauración de backups.'}]);

// ==========================================
// 11. JOIN (INNER)
// ==========================================
add('sql-join','JOIN (INNER)','Combina filas de tablas basándose en una relación entre ellas.',
  'El <code>INNER JOIN</code> devuelve solo las filas donde hay una coincidencia en ambas tablas según la condición de unión. Es el tipo de JOIN más común y por defecto.',
  'SELECT columnas FROM tabla1 INNER JOIN tabla2 ON tabla1.columna = tabla2.columna;',
  [{flag:'INNER JOIN',description:'Solo filas con coincidencia en ambas tablas'},{flag:'ON condición',description:'Condición de unión entre las tablas'}],
  [{desc:'JOIN básico entre dos tablas',cmd:'SELECT e.nombre, d.nombre AS departamento\nFROM empleados e\nINNER JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'JOIN con alias',cmd:'SELECT e.nombre, p.total\nFROM empleados e\nINNER JOIN pedidos p ON e.id = p.vendedor_id;'},
   {desc:'Múltiples JOIN',cmd:'SELECT o.id, c.nombre, p.producto\nFROM pedidos o\nINNER JOIN clientes c ON o.cliente_id = c.id\nINNER JOIN productos p ON o.producto_id = p.id;'}],
  [{desc:'JOIN con WHERE adicional',cmd:'SELECT e.nombre, d.nombre\nFROM empleados e\nINNER JOIN departamentos d ON e.dept_id = d.id\nWHERE d.ubicacion = \'Madrid\';'},
   {desc:'JOIN con GROUP BY',cmd:'SELECT d.nombre, COUNT(e.id) AS empleados\nFROM departamentos d\nINNER JOIN empleados e ON d.id = e.dept_id\nGROUP BY d.nombre;'}],
  [{error:'Ambiguous column name',solution:'Prefija las columnas con el alias de la tabla: e.nombre en lugar de solo nombre.'},
   {error:'No rows returned',solution:'No hay registros que cumplan la condición de unión en ambas tablas.'}],
  ['INNER JOIN es el tipo por defecto cuando usas JOIN sin especificar','Alias en tablas mejoran legibilidad','Verifica que las columnas de unión tengan el mismo tipo de dato'],
  ['sql-left-join','sql-right-join','sql-full-join'],
  [{q:'¿Qué pasa si no pongo ON en JOIN?',a:'SQL Server lanza error. Algunos motores ejecutan un CROSS JOIN implícito. Siempre especifica ON.'},
   {q:'¿Puedo hacer JOIN sin INNER JOIN?',a:'Sí: SELECT * FROM a, b WHERE a.id = b.id. Es equivalente pero menos explícito.'}]);

// ==========================================
// 12. LEFT JOIN
// ==========================================
add('sql-left-join','LEFT JOIN','Devuelve todas las filas de la izquierda y las coincidencias de la derecha.',
  'El <code>LEFT JOIN</code> (o LEFT OUTER JOIN) devuelve todas las filas de la tabla izquierda y las filas coincidentes de la tabla derecha. Si no hay coincidencia, las columnas de la derecha son NULL.',
  'SELECT columnas FROM tabla1 LEFT JOIN tabla2 ON tabla1.columna = tabla2.columna;',
  [{flag:'LEFT JOIN',description:'Todas las filas de la izquierda + coincidencias de la derecha'}],
  [{desc:'LEFT JOIN básico',cmd:'SELECT e.nombre, d.nombre AS departamento\nFROM empleados e\nLEFT JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Encontrar sin coincidencia',cmd:'SELECT e.nombre\nFROM empleados e\nLEFT JOIN pedidos p ON e.id = p.vendedor_id\nWHERE p.id IS NULL;'},
   {desc:'Con múltiples tablas',cmd:'SELECT c.nombre, o.fecha, p.producto\nFROM clientes c\nLEFT JOIN pedidos o ON c.id = o.cliente_id\nLEFT JOIN productos p ON o.producto_id = p.id;'}],
  [{desc:'Contar por grupo incluyendo ceros',cmd:'SELECT d.nombre, COUNT(e.id) AS total\nFROM departamentos d\nLEFT JOIN empleados e ON d.id = e.dept_id\nGROUP BY d.nombre;'},
   {desc:'Filtrar NULLs de la derecha',cmd:'SELECT e.nombre FROM empleados e LEFT JOIN pedidos p ON e.id = p.vendedor_id WHERE p.id IS NULL;'}],
  [{error:'Retorna filas duplicadas',solution:'Puede pasar si hay múltiples coincidencias en la tabla derecha. Usa DISTINCT o ajusta la condición.'},
   {error:'LEFT JOIN es lento',solution:'Asegúrate de tener índices en las columnas de unión (ON).'}],
  ['LEFT JOIN es ideal para encontrar registros sin relación','IS NULL en la columna derecha identifica filas sin coincidencia','Siempre indexa las columnas de unión'],
  ['sql-join','sql-right-join','sql-full-join'],
  [{q:'¿LEFT JOIN vs RIGHT JOIN?',a:'LEFT JOIN incluye todo de la izquierda. RIGHT JOIN incluye todo de la derecha. Prefiere LEFT JOIN por convención.'},
   {q:'¿Cómo encontrar registros huérfanos?',a:'LEFT JOIN + WHERE columna_derecha IS NULL encuentra registros sin correspondencia.'}]);

// ==========================================
// 13. RIGHT JOIN
// ==========================================
add('sql-right-join','RIGHT JOIN','Devuelve todas las filas de la derecha y las coincidencias de la izquierda.',
  'El <code>RIGHT JOIN</code> (RIGHT OUTER JOIN) es el opuesto del LEFT JOIN. Devuelve todas las filas de la tabla derecha y las coincidencias de la izquierda. Generalmente se puede reescribir como LEFT JOIN.',
  'SELECT columnas FROM tabla1 RIGHT JOIN tabla2 ON tabla1.columna = tabla2.columna;',
  [{flag:'RIGHT JOIN',description:'Todas las filas de la derecha + coincidencias de la izquierda'}],
  [{desc:'RIGHT JOIN básico',cmd:'SELECT e.nombre, d.nombre AS departamento\nFROM empleados e\nRIGHT JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Departamentos sin empleados',cmd:'SELECT d.nombre\nFROM empleados e\nRIGHT JOIN departamentos d ON e.dept_id = d.id\nWHERE e.id IS NULL;'},
   {desc:'Reescrito como LEFT JOIN',cmd:'SELECT d.nombre, e.nombre\nFROM departamentos d\nLEFT JOIN empleados e ON d.id = e.dept_id;'}],
  [{desc:'RIGHT JOIN con múltiples tablas',cmd:'SELECT p.producto, c.categoria\nFROM categorias c\nRIGHT JOIN productos p ON c.id = p.categoria_id\nRIGHT JOIN pedidos pe ON p.id = pe.producto_id;'}],
  [{error:'RIGHT JOIN no optimizado',solution:'Reescribe como LEFT JOIN intercambiando el orden de las tablas, puede mejorar el rendimiento.'}],
  ['Prefiere LEFT JOIN por convención (se lee izquierda a derecha)','RIGHT JOIN puede reescribirse siempre como LEFT JOIN','No hay diferencia de rendimiento entre LEFT y RIGHT JOIN'],
  ['sql-left-join','sql-join','sql-full-join'],
  [{q:'¿Cuándo usar RIGHT JOIN?',a:'Cuando la tabla principal está a la derecha. En la práctica, casi siempre se usa LEFT JOIN intercambiando tablas.'},
   {q:'¿Son equivalentes LEFT y RIGHT JOIN?',a:'Sí, pero invirtiendo el orden de las tablas. LEFT JOIN es la convención estándar.'}]);

// ==========================================
// 14. FULL OUTER JOIN
// ==========================================
add('sql-full-join','FULL OUTER JOIN','Devuelve todas las filas de ambas tablas.',
  'El <code>FULL OUTER JOIN</code> devuelve todas las filas de ambas tablas. Cuando no hay coincidencia, completa con NULL. No todos los motores lo soportan (MySQL no lo soporta directamente).',
  'SELECT columnas FROM tabla1 FULL OUTER JOIN tabla2 ON tabla1.columna = tabla2.columna;',
  [{flag:'FULL OUTER JOIN',description:'Todas las filas de ambas tablas con NULL donde no hay coincidencia'}],
  [{desc:'FULL OUTER JOIN básico',cmd:'SELECT e.nombre, d.nombre\nFROM empleados e\nFULL OUTER JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Simular en MySQL con UNION',cmd:'SELECT e.nombre, d.nombre FROM empleados e LEFT JOIN departamentos d ON e.dept_id = d.id\nUNION\nSELECT e.nombre, d.nombre FROM empleados e RIGHT JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Encontrar sin coincidencia en cualquiera',cmd:'SELECT e.nombre, d.nombre\nFROM empleados e\nFULL OUTER JOIN departamentos d ON e.dept_id = d.id\nWHERE e.id IS NULL OR d.id IS NULL;'}],
  [{desc:'Comparar dos tablas',cmd:'SELECT a.id, a.nombre, b.nombre AS nombre_b\nFROM tabla_a a\nFULL OUTER JOIN tabla_b b ON a.id = b.id\nWHERE a.id IS NULL OR b.id IS NULL;'}],
  [{error:'Unsupported syntax in MySQL',solution:'Simula con LEFT JOIN UNION RIGHT JOIN como se muestra en los ejemplos.'},
   {error:'Rendimiento pobre',solution:'FULL OUTER JOIN es costoso. Usa índices y considera si realmente necesitas ambos lados.'}],
  ['MySQL no soporta FULL OUTER JOIN directamente','Usa UNION de LEFT y RIGHT JOIN para simularlo','FULL OUTER JOIN es útil para comparar tablas'],
  ['sql-left-join','sql-right-join','sql-union'],
  [{q:'¿Cómo simular FULL OUTER JOIN en MySQL?',a:'LEFT JOIN UNION RIGHT JOIN. Agrega WHERE para excluir duplicados de la intersección si es necesario.'},
   {q:'¿Cuándo usar FULL OUTER JOIN?',a:'Para comparar datos entre dos tablas y encontrar diferencias en ambos sentidos.'}]);

// ==========================================
// 15. CROSS JOIN
// ==========================================
add('sql-cross-join','CROSS JOIN','Genera el producto cartesiano de dos tablas.',
  'El <code>CROSS JOIN</code> combina cada fila de una tabla con cada fila de otra, generando el producto cartesiano. Si tabla A tiene M filas y tabla B tiene N filas, el resultado tiene M×N filas.',
  'SELECT columnas FROM tabla1 CROSS JOIN tabla2;',
  [{flag:'CROSS JOIN',description:'Producto cartesiano de ambas tablas'}],
  [{desc:'CROSS JOIN básico',cmd:'SELECT e.nombre, p.producto\nFROM empleados e\nCROSS JOIN productos p;'},
   {desc:'Generar combinaciones',cmd:'SELECT t.turno, d.dia\nFROM turnos t\nCROSS JOIN dias d;'},
   {desc:'CROSS JOIN explícito',cmd:'SELECT a.color, b.talla\nFROM colores a, tallas b;  -- equivalente'}],
  [{desc:'CROSS JOIN con condición',cmd:'SELECT a.numero, b.numero, a.numero * b.numero AS producto\nFROM numeros a\nCROSS JOIN numeros b\nWHERE a.numero <= 10 AND b.numero <= 10;'},
   {desc:'Tabla de verdad',cmd:'SELECT a.valor AS V, b.valor AS F\nFROM (SELECT 1 AS valor UNION SELECT 0) a\nCROSS JOIN (SELECT 1 AS valor UNION SELECT 0) b;'}],
  [{error:'Resultado demasiado grande',solution:'CROSS JOIN sin filtrar genera millones de filas. Agrega WHERE o LIMIT siempre.'},
   {error:'Ambiguous column',solution:'Prefija columnas con alias cuando ambos nombres coinciden.'}],
  ['Usa CROSS JOIN con precaución: puede generar millones de filas','Es útil para generar combinaciones o tablas de verdad','Siempre filtra o limita el resultado'],
  ['sql-join','sql-left-join','sql-union'],
  [{q:'¿Cuándo usar CROSS JOIN?',a:'Para generar combinaciones (tallas × colores), datos de prueba, o tablas de verdad. Nunca sin una razón específica.'},
   {q:'¿CROSS JOIN es lo mismo que INNER JOIN sin ON?',a:'No. INNER JOIN sin ON puede causar error. CROSS JOIN es explícito y válido.'}]);

// ==========================================
// 16. UNION / UNION ALL
// ==========================================
add('sql-union','UNION / UNION ALL','Combina resultados de dos o más consultas SELECT.',
  'El <code>UNION</code> combina los resultados de dos o más consultas eliminando duplicados. <code>UNION ALL</code> conserva todos los resultados incluyendo duplicados (más rápido).',
  'SELECT columna FROM tabla1\nUNION [ALL]\nSELECT columna FROM tabla2;',
  [{flag:'UNION',description:'Elimina filas duplicadas del resultado final'},{flag:'UNION ALL',description:'Conserva todas las filas incluyendo duplicadas (más rápido)'}],
  [{desc:'UNION básico',cmd:"SELECT nombre FROM empleados_activos\nUNION\nSELECT nombre FROM empleados_vacaciones;"},
   {desc:'UNION ALL (más rápido)',cmd:"SELECT nombre FROM empleados_2024\nUNION ALL\nSELECT nombre FROM empleados_2025;"},
   {desc:'UNION con WHERE',cmd:"SELECT nombre, 'Activo' AS estado FROM empleados WHERE activo = 1\nUNION\nSELECT nombre, 'Inactivo' AS estado FROM empleados WHERE activo = 0;"}],
  [{desc:'UNION con COUNT',cmd:'SELECT \'Empleados\' AS tipo, COUNT(*) AS total FROM empleados\nUNION\nSELECT \'Productos\', COUNT(*) FROM productos;'},
   {desc:'UNION con ORDER BY',cmd:'SELECT nombre FROM tabla_a\nUNION\nSELECT nombre FROM tabla_b\nORDER BY nombre;  -- ORDER BY al final'}],
  [{error:'Different number of columns',solution:'Todas las consultas UNION deben tener el mismo número de columnas.'},
   {error:'Data type mismatch',solution:'Los tipos de datos de las columnas correspondientes deben ser compatibles.'},
   {error:'Cannot use ORDER BY in subconsultas de UNION',solution:'El ORDER BY debe ir al final de toda la consulta UNION, no en cada subconsulta.'}],
  ['UNION ALL es más rápido que UNION porque no verifica duplicados','Todas las SELECT deben tener el mismo número de columnas','ORDER BY solo va al final de la consulta completa'],
  ['sql-join','sql-select','sql-union-vs-join'],
  [{q:'¿UNION vs UNION ALL?',a:'UNION elimina duplicados (requiere ordenamiento/hash). UNION ALL retorna todo, es más rápido. Usa ALL a menos que necesites deduplicar.'},
   {q:'¿Puedo ordenar cada subconsulta?',a:'No. ORDER BY solo va al final. Para ordenar diferente, usa subconsultas.'}]);

// ==========================================
// 17. GROUP BY
// ==========================================
add('sql-group-by','GROUP BY','Agrupa filas que tienen valores iguales en columnas especificadas.',
  'La cláusula <code>GROUP BY</code> agrupa filas con valores idénticos en las columnas especificadas. Se usa típicamente con funciones de agregación (COUNT, SUM, AVG, etc.).',
  'SELECT columna, FUNCION_Agregada(columna2) FROM tabla GROUP BY columna;',
  [{flag:'GROUP BY columna',description:'Agrupa por una columna'},{flag:'GROUP BY c1, c2',description:'Agrupa por múltiples columnas'}],
  [{desc:'Contar por grupo',cmd:'SELECT departamento, COUNT(*) AS total\nFROM empleados\nGROUP BY departamento;'},
   {desc:'Sumar por grupo',cmd:'SELECT cliente_id, SUM(total) AS total_compras\nFROM pedidos\nGROUP BY cliente_id;'},
   {desc:'Múltiples agrupaciones',cmd:'SELECT YEAR(fecha), MONTH(fecha), COUNT(*)\nFROM pedidos\nGROUP BY YEAR(fecha), MONTH(fecha);'}],
  [{desc:'GROUP BY con HAVING',cmd:'SELECT departamento, AVG(salario)\nFROM empleados\nGROUP BY departamento\nHAVING AVG(salario) > 40000;'},
   {desc:'GROUP BY con JOIN',cmd:'SELECT d.nombre, COUNT(e.id)\nFROM departamentos d\nINNER JOIN empleados e ON d.id = e.dept_id\nGROUP BY d.nombre;'}],
  [{error:'Column not in GROUP BY clause',solution:'Las columnas en SELECT que no están en GROUP BY deben estar en funciones de agregación.'},
   {error:'only_full_group_by mode',solution:'MySQL en modo estricto requiere que todas las columnas SELECT estén en GROUP BY.'}],
  ['GROUP BY funciona con funciones de agregación','Las columnas no agregadas deben estar en GROUP BY','Usa HAVING para filtrar después de agrupar'],
  ['sql-having','sql-aggregate','sql-min-max'],
  [{q:'¿GROUP BY vs WHERE?',a:'WHERE filtra filas ANTES de agrupar. GROUP BY agrupa después del WHERE. HAVING filtra DESPUÉS de agrupar.'},
   {q:'¿Puedo usar alias en HAVING?',a:'Depende del motor. MySQL permite HAVING alias, otros como PostgreSQL no (repite la función).'}]);

// ==========================================
// 18. HAVING
// ==========================================
add('sql-having','HAVING','Filtra resultados después de GROUP BY.',
  'La cláusula <code>HAVING</code> filtra los grupos creados por GROUP BY según una condición. A diferencia de WHERE, HAVING puede usar funciones de agregación.',
  'SELECT columna, COUNT(*) FROM tabla GROUP BY columna HAVING condición;',
  [{flag:'HAVING condición',description:'Filtra grupos después de la agregación'}],
  [{desc:'Departamentos con más de 5 empleados',cmd:'SELECT departamento, COUNT(*) AS total\nFROM empleados\nGROUP BY departamento\nHAVING COUNT(*) > 5;'},
   {desc:'Ventas promedio superior',cmd:'SELECT vendedor_id, AVG(total)\nFROM pedidos\nGROUP BY vendedor_id\nHAVING AVG(total) > 1000;'},
   {desc:'HAVING con múltiples condiciones',cmd:'SELECT departamento, AVG(salario)\nFROM empleados\nGROUP BY departamento\nHAVING COUNT(*) > 3 AND AVG(salario) > 40000;'}],
  [{desc:'HAVING con ORDER BY',cmd:'SELECT departamento, COUNT(*) AS total\nFROM empleados\nGROUP BY departamento\nHAVING COUNT(*) > 5\nORDER BY total DESC;'}],
  [{error:'HAVING sin GROUP BY',solution:'HAVING solo funciona después de GROUP BY. Sin GROUP BY, filtra la tabla completa como un solo grupo.'},
   {error:'WHERE vs HAVING confusion',solution:'Usa WHERE para filtrar datos individuales, HAVING para filtrar grupos.'}],
  ['WHERE filtra filas, HAVING filtra grupos','Usa WHERE cuando sea posible (más eficiente)','HAVING es necesario solo con funciones de agregación'],
  ['sql-group-by','sql-where','sql-aggregate'],
  [{q:'¿WHERE o HAVING?',a:'WHERE es más eficiente porque filtra antes de agrupar. HAVING solo cuando necesitas filtrar por función de agregación.'},
   {q:'¿Puedo usar HAVING sin GROUP BY?',a:'Sí, pero toda la tabla se considera un solo grupo. Útil para filtrar COUNT(*) de toda la tabla.'}]);

// ==========================================
// 19. Subqueries
// ==========================================
add('sql-subqueries','Subqueries','Consultas anidadas dentro de otras consultas.',
  'Una <code>subquery</code> (subconsulta) es una consulta SQL dentro de otra consulta. Puede estar en SELECT, FROM, WHERE o HAVING. Es fundamental para consultas complejas.',
  'SELECT columnas FROM tabla WHERE columna IN (SELECT columna FROM otra_tabla);',
  [{flag:'IN (subquery)',description:'Filtra por valores que existen en la subconsulta'},{flag:'EXISTS (subquery)',description:'Verifica si la subconsulta retorna resultados'},{flag:'FROM (subquery)',description:'Usa la subconsulta como tabla temporal'}],
  [{desc:'Subconsulta en WHERE',cmd:"SELECT * FROM empleados WHERE dept_id IN (SELECT id FROM departamentos WHERE ubicacion = 'Madrid');"},
   {desc:'Subconsulta con comparación',cmd:'SELECT * FROM empleados WHERE salario > (SELECT AVG(salario) FROM empleados);'},
   {desc:'Subconsulta en FROM',cmd:'SELECT temp.dept, temp.promedio FROM (SELECT dept_id AS dept, AVG(salario) AS promedio FROM empleados GROUP BY dept_id) temp;'}],
  [{desc:'Subconsulta correlacionada',cmd:'SELECT e.nombre, e.salario FROM empleados e WHERE e.salario > (SELECT AVG(salario) FROM empleados WHERE dept_id = e.dept_id);'},
   {desc:'Subconsulta con ALL',cmd:'SELECT * FROM empleados WHERE salario > ALL (SELECT salario FROM empleados WHERE dept_id = 2);'}],
  [{error:'Subquery returns more than 1 row',solution:'Usa IN o ANY/ALL en lugar de comparaciones directas cuando la subconsulta retorna múltiples filas.'},
   {error:'Too deep nesting',solution:'Demasiadas subconsultas reducen legibilidad. Considera usar CTEs (WITH) o JOINs.'}],
  ['Las subconsultas correlacionadas se ejecutan por cada fila externa','Prefiere JOIN sobre subconsultas correlacionadas por rendimiento','CTEs (WITH) son más legibles que subconsultas anidadas'],
  ['sql-exists','sql-in','sql-select'],
  [{q:'¿Subconsulta vs JOIN?',a:'JOIN es generalmente más rápido. Subconsultas son más legibles para filtros. Prueba ambas en tu motor.'},
   {q:'¿Qué es subconsulta correlacionada?',a:'Una subconsulta que referencia columnas de la consulta externa. Se ejecuta una vez por cada fila externa.'}]);

// ==========================================
// 20. EXISTS
// ==========================================
add('sql-exists','EXISTS','Verifica la existencia de registros en una subconsulta.',
  'El operador <code>EXISTS</code> retorna TRUE si la subconsulta retorna al menos una fila. Es más eficiente que IN para subconsultas grandes porque puede detenerse en la primera coincidencia.',
  'SELECT * FROM tabla WHERE EXISTS (SELECT 1 FROM otra_tabla WHERE condición);',
  [{flag:'EXISTS',description:'TRUE si la subconsulta retorna al menos una fila'},{flag:'NOT EXISTS',description:'TRUE si la subconsulta no retorna filas'}],
  [{desc:'EXISTS básico',cmd:'SELECT * FROM clientes c WHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);'},
   {desc:'NOT EXISTS',cmd:'SELECT * FROM clientes c WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);'},
   {desc:'EXISTS con condición compleja',cmd:'SELECT d.nombre FROM departamentos d WHERE EXISTS (SELECT 1 FROM empleados e WHERE e.dept_id = d.id AND e.salario > 50000);'}],
  [{desc:'EXISTS vs IN',cmd:'-- Con EXISTS:\nSELECT * FROM clientes c WHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id AND p.total > 100);\n-- Equivalente con IN:\nSELECT * FROM clientes c WHERE c.id IN (SELECT cliente_id FROM pedidos WHERE total > 100);'}],
  [{error:'EXISTS es lento en subconsultas mal diseñadas',solution:'Asegúrate de que la subconsulta tenga un índice en la columna de unión.'}],
  ['EXISTS es generalmente más rápido que IN para subconsultas grandes','EXISTS detiene la búsqueda en la primera coincidencia','Usa SELECT 1 en EXISTS (no importa qué se seleccione)'],
  ['sql-in','sql-subqueries','sql-and-or'],
  [{q:'¿EXISTS vs IN?',a:'EXISTS es más rápido cuando la subconsulta es grande y hay muchos duplicados. IN es mejor cuando la subconsulta es pequeña.'},
   {q:'¿Por qué SELECT 1 en EXISTS?',a:'EXISTS solo verifica si hay filas. El contenido no importa. SELECT 1 es la convención estándar.'}]);

// ==========================================
// 21. IN / NOT IN
// ==========================================
add('sql-in','IN / NOT IN','Filtra por una lista de valores.',
  'El operador <code>IN</code> verifica si un valor coincide con cualquiera de una lista de valores. <code>NOT IN</code> excluye los valores de la lista. Nota: NOT IN puede fallar con NULLs.',
  'SELECT * FROM tabla WHERE columna IN (valor1, valor2, ...);',
  [{flag:'IN (lista)',description:'Filtra por valores en la lista'},{flag:'NOT IN (lista)',description:'Excluye valores de la lista'}],
  [{desc:'IN con valores',cmd:"SELECT * FROM productos WHERE categoria IN ('Electrónica', 'Ropa', 'Hogar');"},
   {desc:'NOT IN',cmd:'SELECT * FROM empleados WHERE id NOT IN (101, 102, 103);'},
   {desc:'IN con subconsulta',cmd:"SELECT * FROM empleados WHERE dept_id IN (SELECT id FROM departamentos WHERE ubicacion = 'Madrid');"}],
  [{desc:'NOT IN con NULL (cuidado)',cmd:'-- Si la subconsulta contiene NULL, NOT IN retorna 0 filas:\nSELECT * FROM empleados WHERE id NOT IN (SELECT id FROM blacklist);'},
   {desc:'NOT EXISTS alternativa segura',cmd:'SELECT * FROM empleados e WHERE NOT EXISTS (SELECT 1 FROM blacklist b WHERE b.id = e.id);'}],
  [{error:'NOT IN retorna filas vacías con NULLs',solution:'Si la lista contiene NULL, NOT IN nunca es TRUE. Usa NOT EXISTS o NOT IN con filtro IS NOT NULL.'},
   {error:'IN clause too long',solution:'Usa una subconsulta JOIN o EXISTS para listas grandes.'}],
  ['NOT IN falla silenciosamente si hay NULLs en la lista','Usa NOT EXISTS para evitar problemas con NULLs','Para listas grandes, prefiere JOIN o EXISTS'],
  ['sql-exists','sql-between','sql-subqueries'],
  [{q:'¿Por qué NOT IN falla con NULL?',a:'Cualquier comparación con NULL es UNKNOWN. Si hay un NULL, la condición completa se vuelve UNKNOWN, que no es TRUE.'},
   {q:'¿IN vs EXISTS?',a:'IN compara cada valor. EXISTS verifica existencia. EXISTS es mejor para subconsultas grandes.'}]);

// ==========================================
// 22. BETWEEN
// ==========================================
add('sql-between','BETWEEN','Filtra dentro de un rango inclusivo.',
  'El operador <code>BETWEEN</code> selecciona valores dentro de un rango inclusivo (incluye los extremos). Funciona con números, fechas y texto.',
  'SELECT * FROM tabla WHERE columna BETWEEN valor1 AND valor2;',
  [{flag:'BETWEEN',description:'Rango inclusivo (incluye valor1 y valor2)'}],
  [{desc:'Rango numérico',cmd:'SELECT * FROM empleados WHERE salario BETWEEN 30000 AND 50000;'},
   {desc:'Rango de fechas',cmd:"SELECT * FROM pedidos WHERE fecha BETWEEN '2025-01-01' AND '2025-06-30';"},
   {desc:'NOT BETWEEN',cmd:'SELECT * FROM productos WHERE precio NOT BETWEEN 10 AND 50;'}],
  [{desc:'BETWEEN con texto',cmd:"SELECT * FROM clientes WHERE nombre BETWEEN 'A' AND 'M';  -- A hasta M alfabéticamente"},
   {desc:'BETWEEN con hora',cmd:"SELECT * FROM eventos WHERE fecha BETWEEN '2025-01-01 08:00:00' AND '2025-01-01 18:00:00';"}],
  [{error:'BETWEEN no incluye extremos en algunos motores',solution:'Todos los estándares SQL incluyen los extremos. Pero verifica con tu motor. Si dudas, usa >= y <=.'},
   {error:'BETWEEN con DATETIME puede fallar',solution:'El tipo DATETIME incluye hora. BETWEEN \'2025-01-01\' AND \'2025-01-01\' puede no funcionar; usa hora completa.'}],
  ['BETWEEN es inclusivo en ambos extremos','Para DATETIME, incluye hora completa: BETWEEN \'2025-01-01 00:00:00\' AND \'2025-01-31 23:59:59\'','BETWEEN es más legible que >= AND <='],
  ['sql-where','sql-in','sql-like'],
  [{q:'¿BETWEEN inclusivo o excluyente?',a:'Inclusivo: BETWEEN 1 AND 5 incluye 1 y 5. Equivale a columna >= 1 AND columna <= 5.'},
   {q:'¿BETWEEN con fechas?',a:'Para DATE funciona bien. Para DATETIME incluye la hora: BETWEEN \'2025-01-01\' AND \'2025-01-01\' puede no incluir todo el día.'}]);

// ==========================================
// 23. LIKE
// ==========================================
add('sql-like','LIKE','Búsqueda de patrones con comodines.',
  'El operador <code>LIKE</code> realiza búsquedas de patrones usando comodines: % (cualquier cadena de caracteres) y _ (un solo carácter).',
  'SELECT * FROM tabla WHERE columna LIKE \'patrón\';',
  [{flag:'%',description:'Coincide con cero o más caracteres'},{flag:'_',description:'Coincide con exactamente un carácter'}],
  [{desc:'Empieza con',cmd:"SELECT * FROM clientes WHERE nombre LIKE 'Juan%';"},
   {desc:'Termina con',cmd:"SELECT * FROM productos WHERE nombre LIKE '%laptop%';"},
   {desc:'Longitud específica',cmd:"SELECT * FROM usuarios WHERE telefono LIKE '___-___-____';"}],
  [{desc:'Patrón compuesto',cmd:"SELECT * FROM emails WHERE email LIKE '%@%.com';"},
   {desc:'NOT LIKE',cmd:"SELECT * FROM clientes WHERE nombre NOT LIKE '%García%';"},
   {desc:'Escapar caracteres especiales',cmd:"SELECT * FROM productos WHERE nombre LIKE '%100\\%%' ESCAPE '\\\\';"}],
  [{error:'LIKE sin comodines',solution:'Sin % o _, LIKE se comporta como = pero puede ser más lento.'},
   {error:'LIKE es lento en tablas grandes',solution:'LIKE con % al inicio no puede usar índices. Considera FULLTEXT SEARCH para búsquedas de texto.'}],
  ['LIKE con % al inicio no usa índices (escaneo completo)','Usa LIKE solo para búsquedas simples; para texto completo usa FULLTEXT','Escapa caracteres especiales con ESCAPE'],
  ['sql-in','sql-between','sql-where'],
  [{q:'¿LIKE vs REGEXP?',a:'LIKE es simple (% y _). REGEXP/RLIKE es expresiones regulares, mucho más potente pero más complejo.'},
   {q:'¿Cómo buscar el carácter %?',a:'Usa ESCAPE: LIKE \'%100\\%%\' ESCAPE \'\\\\\' busca literalmente % al final.'}]);

// ==========================================
// 24. Aliases (AS)
// ==========================================
add('sql-aliases','Aliases (AS)','Asigna nombres temporales a tablas y columnas.',
  'Los <code>aliases</code> (alias) asignan nombres temporales a tablas o columnas durante la consulta. Mejoran legibilidad y son necesarios para subconsultas y JOINs.',
  'SELECT columna AS alias_columna FROM tabla AS alias_tabla;',
  [{flag:'AS columna',description:'Alias para una columna'},{flag:'FROM tabla AS alias',description:'Alias para una tabla'}],
  [{desc:'Alias de columna',cmd:"SELECT nombre AS Nombre, salario AS Sueldo FROM empleados;"},
   {desc:'Alias de tabla',cmd:"SELECT e.nombre, d.nombre AS depto FROM empleados e INNER JOIN departamentos d ON e.dept_id = d.id;"},
   {desc:'Alias sin AS',cmd:'SELECT nombre Nombre, salario Sueldo FROM empleados;  -- AS es opcional'}],
  [{desc:'Alias en expresiones',cmd:'SELECT nombre, salario * 12 AS salario_anual FROM empleados;'},
   {desc:'Alias en subconsulta',cmd:'SELECT temp.promedio FROM (SELECT AVG(salario) AS promedio FROM empleados) temp;'}],
  [{error:'Alias demasiado largo',solution:'Mantén los aliases cortos y significativos (e, d, p, etc.).'},
   {error:'Alias no reconocido en WHERE',solution:'En la mayoría de motores, WHERE se ejecuta antes que SELECT. No puedes usar alias en WHERE.'}],
  ['Usa aliases siempre en JOINs para claridad','AS es opcional pero recomendado por legibilidad','Los aliases de tabla son obligatorios en consultas con múltiples referencias a la misma tabla'],
  ['sql-select','sql-join','sql-subqueries'],
  [{q:'¿Puedo usar alias en WHERE?',a:'No en la mayoría de motores (MySQL, PostgreSQL). Sí se puede en HAVING y ORDER BY en algunos.'},
   {q:'¿Alias de tabla con o sin AS?',a:'Ambos funcionan: FROM tabla t y FROM tabla AS t son equivalentes.'}]);

// ==========================================
// 25. DISTINCT
// ==========================================
add('sql-distinct','DISTINCT','Elimina filas duplicadas de los resultados.',
  'La palabra clave <code>DISTINCT</code> elimina filas duplicadas del resultado final. Se aplica a todas las columnas seleccionadas.',
  'SELECT DISTINCT columna1, columna2 FROM tabla;',
  [{flag:'DISTINCT',description:'Elimina duplicados de todas las columnas del SELECT'}],
  [{desc:'Valores únicos',cmd:'SELECT DISTINCT ciudad FROM clientes;'},
   {desc:'Combinaciones únicas',cmd:'SELECT DISTINCT departamento, cargo FROM empleados;'},
   {desc:'Contar únicos',cmd:'SELECT COUNT(DISTINCT ciudad) AS ciudades_unicas FROM clientes;'}],
  [{desc:'DISTINCT vs GROUP BY',cmd:'-- Equivalente:\nSELECT DISTINCT ciudad FROM clientes;\nSELECT ciudad FROM clientes GROUP BY ciudad;'},
   {desc:'DISTINCT en subconsulta',cmd:'SELECT * FROM clientes WHERE ciudad IN (SELECT DISTINCT ciudad FROM clientes WHERE activo = 1);'}],
  [{error:'DISTINCT es lento en tablas grandes',solution:'DISTINCT requiere ordenación o hash. Usa GROUP BY o diseño la consulta para evitar duplicados.'}],
  ['DISTINCT aplica a TODAS las columnas del SELECT','COUNT(DISTINCT columna) cuenta valores únicos','GROUP BY puede ser más eficiente que DISTINCT'],
  ['sql-group-by','sql-select','sql-aggregate'],
  [{q:'¿DISTINCT vs GROUP BY?',a:'Son equivalentes en resultado. GROUP BY puede ser más eficiente y permite funciones de agregación.'},
   {q:'¿DISTINCT en múltiples columnas?',a:'DISTINCT aplica a la combinación completa: SELECT DISTINCT a, b elimina filas donde ambas columnas son iguales.'}]);

// ==========================================
// 26. LIMIT / TOP
// ==========================================
add('sql-limit','LIMIT / TOP','Limita la cantidad de filas en el resultado.',
  'La cláusula <code>LIMIT</code> (MySQL/PostgreSQL) o <code>TOP</code> (SQL Server) restringe el número de filas devueltas. Essential para paginación y resultados parciales.',
  '-- MySQL/PostgreSQL:\nSELECT * FROM tabla LIMIT cantidad OFFSET offset;\n\n-- SQL Server:\nSELECT TOP N * FROM tabla;',
  [{flag:'LIMIT N',description:'Retorna solo N filas (MySQL, PostgreSQL)'},{flag:'LIMIT N OFFSET M',description:'Salta M filas y toma N (MySQL, PostgreSQL)'},{flag:'TOP N',description:'Retorna las primeras N filas (SQL Server)'},{flag:'TOP N PERCENT',description:'Retorna el N% de filas (SQL Server)'}],
  [{desc:'Primeras 10 filas (MySQL)',cmd:'SELECT * FROM empleados ORDER BY id LIMIT 10;'},
   {desc:'Página 2 de 10 por página',cmd:'SELECT * FROM empleados ORDER BY id LIMIT 10 OFFSET 10;'},
   {desc:'SQL Server TOP',cmd:'SELECT TOP 10 * FROM empleados ORDER BY id;'},
   {desc:'Top 10% (SQL Server)',cmd:'SELECT TOP 10 PERCENT * FROM empleados;'}],
  [{desc:'Paginación eficiente',cmd:'-- Página N de 20 por página:\nSELECT * FROM empleados\nORDER BY id\nLIMIT 20 OFFSET ((N-1) * 20);'},
   {desc:'Obtener el último registro',cmd:'SELECT * FROM empleados ORDER BY id DESC LIMIT 1;'}],
  [{error:'LIMIT sin ORDER BY',solution:'Sin ORDER BY, LIMIT retorna filas arbitrarias. Siempre ordena antes de limitar.'},
   {error:'OFFSET 0 es redundante',solution:'LIMIT 10 OFFSET 0 es lo mismo que LIMIT 10.'}],
  ['Siempre usa ORDER BY con LIMIT para resultados consistentes','OFFSET es ineficiente para páginas lejanas; usa cursor-based pagination','FETCH FIRST (estándar SQL) es alternativa a LIMIT'],
  ['sql-order-by','sql-select','sql-aggregate'],
  [{q:'¿Cómo paginar eficientemente?',a:'Para páginas lejanas, usa cursor-based: WHERE id > último_id_visto ORDER BY id LIMIT 20. Evita OFFSET grandes.'},
   {q:'¿FETCH FIRST vs LIMIT?',a:'FETCH FIRST es el estándar SQL: SELECT * FROM tabla ORDER BY col FETCH FIRST 10 ROWS ONLY.'}]);

// ==========================================
// 27. Aggregate Functions
// ==========================================
add('sql-aggregate','Aggregate Functions (COUNT, SUM, AVG)','Realiza cálculos sobre conjuntos de filas.',
  'Las <code>funciones de agregación</code> realizan cálculos sobre múltiples filas y retornan un valor único. Son fundamentales para análisis de datos y reporting.',
  'SELECT FUNCION(columna) FROM tabla [WHERE condición] [GROUP BY columna];',
  [{flag:'COUNT(*)',description:'Cuenta todas las filas'},{flag:'COUNT(columna)',description:'Cuenta valores no NULL'},{flag:'SUM(columna)',description:'Suma todos los valores'},{flag:'AVG(columna)',description:'Calcula el promedio'},{flag:'COUNT(DISTINCT columna)',description:'Cuenta valores únicos'}],
  [{desc:'Contar todos',cmd:'SELECT COUNT(*) AS total_empleados FROM empleados;'},
   {desc:'Sumar ventas',cmd:'SELECT SUM(total) AS ventas_totales FROM pedidos WHERE YEAR(fecha) = 2025;'},
   {desc:'Promedio de salario',cmd:'SELECT AVG(salario) AS salario_promedio FROM empleados;'},
   {desc:'Contar únicos',cmd:'SELECT COUNT(DISTINCT departamento) AS num_deptos FROM empleados;'}],
  [{desc:'Agregación por grupo',cmd:'SELECT departamento, COUNT(*), AVG(salario)\nFROM empleados\nGROUP BY departamento;'},
   {desc:'Múltiples agregaciones',cmd:'SELECT COUNT(*) AS total, SUM(total) AS suma, AVG(total) AS promedio, MIN(total) AS minimo, MAX(total) AS maximo FROM pedidos;'}],
  [{error:'COUNT(*) vs COUNT(columna)',solution:'COUNT(*) cuenta filas (incluye NULL). COUNT(columna) excluye NULL.'},
   {error:'AVG con NULL',solution:'AVG excluye los valores NULL del cálculo del promedio.'}],
  ['COUNT(*) es más rápido que COUNT(1) en la mayoría de motores','Las funciones de agregación ignoran NULL por defecto','Usa HAVING para filtrar resultados de agregación'],
  ['sql-min-max','sql-group-by','sql-having'],
  [{q:'¿COUNT(*) vs COUNT(id)?',a:'COUNT(*) es más seguro porque no requiere que la columna exista o no sea NULL. COUNT(id) omite filas donde id es NULL.'},
   {q:'¿Cómo contar filas con condición?',a:'Usa SUM(CASE WHEN condición THEN 1 ELSE 0 END) o COUNT(*) con WHERE (pero WHERE afecta todo el grupo).' }]);

// ==========================================
// 28. MIN / MAX
// ==========================================
add('sql-min-max','MIN / MAX','Encuentra el valor mínimo o máximo en una columna.',
  'Las funciones <code>MIN</code> y <code>MAX</code> retornan el valor menor o mayor de una columna. Funcionan con números, fechas y texto.',
  'SELECT MIN(columna), MAX(columna) FROM tabla;',
  [{flag:'MIN(columna)',description:'Retorna el valor más bajo'},{flag:'MAX(columna)',description:'Retorna el valor más alto'}],
  [{desc:'Valor mínimo',cmd:'SELECT MIN(salario) AS salario_minimo FROM empleados;'},
   {desc:'Valor máximo',cmd:'SELECT MAX(salario) AS salario_maximo FROM empleados;'},
   {desc:'En grupo',cmd:'SELECT departamento, MIN(salario), MAX(salario) FROM empleados GROUP BY departamento;'}],
  [{desc:'Fecha más reciente',cmd:'SELECT MAX(fecha) AS ultima_venta FROM pedidos;'},
   {desc:'Registro con MAX',cmd:'SELECT * FROM empleados WHERE salario = (SELECT MAX(salario) FROM empleados);'}],
  [{error:'MIN/MAX en columnas vacías',solution:'Retorna NULL si no hay filas. Maneja el caso con COALESCE si es necesario.'}],
  ['MIN y MAX funcionan con números, fechas y cadenas','Para obtener la fila completa, usa subconsulta o WINDOW FUNCTION','Son eficientes cuando hay índices en la columna'],
  ['sql-aggregate','sql-group-by','sql-order-by'],
  [{q:'¿Cómo obtener la fila con el MAX?',a:'Subconsulta: SELECT * FROM t WHERE val = (SELECT MAX(val) FROM t). O usa ROW_NUMBER() OVER (ORDER BY val DESC).' },
   {q:'¿MIN/MAX con texto?',a:'Depende del collation. Para ASCII, A < Z. Para español con tildes, el orden varía.'}]);

// ==========================================
// 29. CASE WHEN
// ==========================================
add('sql-case','CASE WHEN','Expresión condicional dentro de la consulta SQL.',
  'La expresión <code>CASE WHEN</code> permite crear lógica condicional dentro de consultas SQL, similar a if/else. Es muy útil para transformar datos en tiempo de consulta.',
  'CASE\n  WHEN condición1 THEN resultado1\n  WHEN condición2 THEN resultado2\n  ELSE resultado_default\nEND;',
  [{flag:'CASE WHEN condición THEN',description:'Evalúa la condición y retorna el resultado'},{flag:'ELSE',description:'Resultado por defecto (opcional)'},{flag:'END',description:'Cierra la expresión CASE'}],
  [{desc:'CASE simple',cmd:"SELECT nombre, CASE WHEN salario > 50000 THEN 'Alto' ELSE 'Normal' END AS nivel FROM empleados;"},
   {desc:'Múltiples condiciones',cmd:"SELECT nombre, CASE WHEN salario > 70000 THEN 'Alto' WHEN salario > 40000 THEN 'Medio' ELSE 'Bajo' END AS nivel FROM empleados;"},
   {desc:'CASE con EQUALS',cmd:"SELECT CASE departamento WHEN 'Ventas' THEN 'V' WHEN 'IT' THEN 'T' ELSE 'O' END AS cod FROM empleados;"}],
  [{desc:'CASE en ORDER BY',cmd:'SELECT * FROM empleados ORDER BY CASE WHEN activo = 1 THEN 0 ELSE 1 END, nombre;'},
   {desc:'CASE en GROUP BY',cmd:"SELECT CASE WHENedad < 18 THEN 'Menor' WHEN edad < 65 THEN 'Adulto' ELSE 'Mayor' END AS grupo, COUNT(*) FROM personas GROUP BY 1;"}],
  [{error:'Falta END en CASE',solution:'Siempre cierra CASE con END. Es uno de los errores más comunes.'},
   {error:'Tipo de datos inconsistente en THEN',solution:'Todos los resultados THEN deben ser del mismo tipo de dato.'}],
  ['CASE puede usarse en SELECT, ORDER BY, GROUP BY y HAVING','Usa CASE en UPDATE para actualizaciones condicionales','CASE anidados reducen legibilidad; prefiere JOIN con tabla de.lookup'],
  ['sql-select','sql-where','sql-group-by'],
  [{q:'¿CASE WHEN vs IF?',a:'CASE WHEN es SQL estándar. IF() es específica de MySQL. Usa CASE WHEN para portabilidad.'},
   {q:'¿Se puede anidar CASE?',a:'Sí: CASE WHEN ... THEN CASE WHEN ... THEN ... END END. Pero puede reducir legibilidad.'}]);

// ==========================================
// 30. CREATE VIEW
// ==========================================
add('sql-views','CREATE VIEW','Crea una vista virtual basada en una consulta.',
  'Una <code>vista</code> (VIEW) es una consulta almacenada que se comporta como una tabla virtual. No almacena datos, ejecuta la consulta cada vez que se accede.',
  'CREATE VIEW nombre_vista AS SELECT columnas FROM tabla WHERE condición;',
  [{flag:'CREATE VIEW',description:'Crea una nueva vista'},{flag:'CREATE OR REPLACE VIEW',description:'Crea o reemplaza una vista existente'},{flag:'DROP VIEW',description:'Elimina una vista'}],
  [{desc:'Crear vista básica',cmd:'CREATE VIEW vista_empleados AS\nSELECT id, nombre, salario FROM empleados WHERE activo = 1;'},
   {desc:'Vista con JOIN',cmd:'CREATE VIEW vista_completa AS\nSELECT e.nombre, d.nombre AS depto, e.salario\nFROM empleados e\nINNER JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Reemplazar vista',cmd:'CREATE OR REPLACE VIEW vista_empleados AS\nSELECT id, nombre, salario, email FROM empleados WHERE activo = 1;'}],
  [{desc:'Vista materializada (PostgreSQL)',cmd:'CREATE MATERIALIZED VIEW resumen_ventas AS\nSELECT cliente_id, SUM(total) FROM pedidos GROUP BY cliente_id;'},
   {desc:'Eliminar vista',cmd:'DROP VIEW IF EXISTS vista_empleados;'}],
  [{error:'View references invalid table',solution:'La tabla subyacente fue eliminada o renombrada.'},
   {error:'Cannot modify through view',solution:'Algunas vistas no son actualizables si contienen JOINs, GROUP BY, o funciones de agregación.'}],
  ['Las vistas simplifican consultas complejas','No almacenan datos, ejecutan la consulta cada vez','Las vistas materializadas SÍ almacenan datos (solo algunos motores)'],
  ['sql-select','sql-join','sql-create-table'],
  [{q:'¿Vista vs tabla?',a:'Una vista ejecuta la consulta cada vez que se accede. Una tabla almacena datos. Las vistas son útiles para simplificar y segurar.'},
   {q:'¿Se puede insertar en una vista?',a:'Sí, si la vista es "simple" (una tabla, sin JOINs, sin GROUP BY). En general, no.'}]);

// ==========================================
// 31. CREATE INDEX
// ==========================================
add('sql-index','CREATE INDEX','Crea un índice para mejorar el rendimiento de consultas.',
  'Un <code>índice</code> mejora drásticamente la velocidad de las consultas al permitir búsquedas sin escanear toda la tabla. El trade-off es que consume espacio y ralentiza INSERT/UPDATE.',
  'CREATE INDEX nombre_indice ON tabla (columna);',
  [{flag:'CREATE INDEX',description:'Crea un índice en una o más columnas'},{flag:'UNIQUE INDEX',description:'Índice que no permite duplicados'},{flag:'DROP INDEX',description:'Elimina un índice'},{flag:'COMPOSITE INDEX',description:'Índice sobre múltiples columnas'}],
  [{desc:'Índice simple',cmd:'CREATE INDEX idx_email ON usuarios (email);'},
   {desc:'Índice único',cmd:'CREATE UNIQUE INDEX idx_email ON usuarios (email);'},
   {desc:'Índice compuesto',cmd:'CREATE INDEX idx_dept_sal ON empleados (departamento, salario);'}],
  [{desc:'Índice para búsquedas LIKE',cmd:'CREATE INDEX idx_nombre ON productos (nombre);  -- ayuda con LIKE \'abc%\' pero no con \'%abc\''},
   {desc:'Eliminar índice',cmd:'DROP INDEX idx_email ON usuarios;'}],
  [{error:'Duplicate index',solution:'Ya existe un índice igual o superconjunto. Verifica con SHOW INDEX FROM tabla;'},
   {error:'Too many indexes',solution:'Demasiados índices ralentizan INSERT/UPDATE. Indexa solo las columnas de consulta frecuente.'}],
  ['Indexa columnas en WHERE, JOIN, ORDER BY y GROUP BY','Los índices compuestos siguen la regla de la lista de izquierda','No indexes tablas pequeñas ni columnas con baja cardinalidad'],
  ['sql-create-table','sql-alter-table','sql-select'],
  [{q:'¿Cuándo crear un índice?',a:'Cuando una columna se usa frecuentemente en WHERE, JOIN o ORDER BY y la tabla tiene muchos registros.'},
   {q:'¿Índice compuesto: orden importa?',a:'Sí. El índice (a, b) sirve para WHERE a=1, WHERE a=1 AND b=2, pero NO para WHERE b=2 solo.'}]);

// ==========================================
// 32. Transactions
// ==========================================
add('sql-transactions','Transactions (BEGIN, COMMIT, ROLLBACK)','Gestiona transacciones para integridad de datos.',
  'Las <code>transacciones</code> agrupan múltiples operaciones como una unidad atómica. Si una falla, se deshacen todos los cambios. Esencial para integridad de datos.',
  'BEGIN;\n  -- operaciones\nCOMMIT;  -- o ROLLBACK;',
  [{flag:'BEGIN / START TRANSACTION',description:'Inicia una transacción'},{flag:'COMMIT',description:'Confirma todos los cambios'},{flag:'ROLLBACK',description:'Deshace todos los cambios'},{flag:'SAVEPOINT',description:'Crea un punto de restauración'}],
  [{desc:'Transacción básica',cmd:'BEGIN;\nUPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;\nUPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;'},
   {desc:'Rollback en error',cmd:'BEGIN;\nDELETE FROM pedidos WHERE id = 999;\n-- Algo falla:\nROLLBACK;'},
   {desc:'Con SAVEPOINT',cmd:'BEGIN;\nINSERT INTO tabla1 VALUES (1);\nSAVEPOINT sp1;\nINSERT INTO tabla2 VALUES (2);\nROLLBACK TO sp1;  -- deshace solo tabla2'}],
  [{desc:'Verificar nivel de aislamiento',cmd:'SELECT @@transaction_isolation;  -- MySQL\nSHOW transaction_isolation;     -- PostgreSQL'}],
  [{error:'Lock wait timeout exceeded',solution:'Otra transacción tiene bloqueados los registros. Espera o verifica bloqueos con SHOW PROCESSLIST.'},
   {error:'Deadlock found',solution:'Dos transacciones esperan una por la otra. El motor elige una víctima. Reintenta la transacción.'}],
  ['Siempre usa transacciones para operaciones múltiples','COMMIT es irreversible; verifica antes de confirmar','El nivel de aislamiento afecta concurrencia y rendimiento'],
  ['sql-create-table','sql-update','sql-delete'],
  [{q:'¿Qué es atomicidad?',a:'Las transacciones son atómicas: o se ejecutan todas las operaciones o no se ejecuta ninguna. No hay estado intermedio.'},
   {q:'¿ROLLBACK en autocommit?',a:'En modo autocommit (por defecto en MySQL), cada sentencia es una transacción. Desactiva autocommit para transacciones manuales.'}]);

// ==========================================
// 33. AUTO_INCREMENT / SERIAL
// ==========================================
add('sql-auto-increment','AUTO_INCREMENT / SERIAL','Genera valores únicos automáticamente para columnas.',
  '<code>AUTO_INCREMENT</code> (MySQL) y <code>SERIAL</code> (PostgreSQL) generan automáticamente valores secuenciales para columnas numéricas, típicamente para la clave primaria.',
  '-- MySQL:\nCREATE TABLE t (id INT AUTO_INCREMENT PRIMARY KEY);\n\n-- PostgreSQL:\nCREATE TABLE t (id SERIAL PRIMARY KEY);',
  [{flag:'AUTO_INCREMENT',description:'Genera valores secuenciales automáticamente (MySQL)'},{flag:'SERIAL',description:'Equivalente en PostgreSQL (crea secuencia implícita)'}],
  [{desc:'Tabla con AUTO_INCREMENT',cmd:'CREATE TABLE usuarios (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(100) NOT NULL\n);'},
   {desc:'PostgreSQL con SERIAL',cmd:'CREATE TABLE usuarios (\n  id SERIAL PRIMARY KEY,\n  nombre VARCHAR(100) NOT NULL\n);'},
   {desc:'Insertar sin especificar id',cmd:"INSERT INTO usuarios (nombre) VALUES ('Juan');  -- id se genera automáticamente"}],
  [{desc:'Resetear AUTO_INCREMENT',cmd:'ALTER TABLE usuarios AUTO_INCREMENT = 1;  -- reinicia la secuencia'},
   {desc:'BIGINT AUTO_INCREMENT',cmd:'CREATE TABLE logs (\n  id BIGINT AUTO_INCREMENT PRIMARY KEY,\n  mensaje TEXT\n);'}],
  [{error:'Duplicate entry for AUTO_INCREMENT',solution:'Puede pasar si el contador se desincroniza. ALTER TABLE AUTO_INCREMENT = MAX(id)+1;'},
   {error:'Out of range for SERIAL',solution:'Usa BIGSERIAL en PostgreSQL si necesitas valores mayores a 2^31.'}],
  ['AUTO_INCREMENT esMySQL; SERIAL/IDENTITY es PostgreSQL','NUNCA uses AUTO_INCREMENT en columnas que el usuario modifica','Para UUID, no uses AUTO_INCREMENT; genera en la aplicación'],
  ['sql-create-table','sql-constraints','sql-default'],
  [{q:'¿AUTO_INCREMENT vs UUID?',a:'AUTO_INCREMENT es entero secuencial, más rápido para índices. UUID es globalmente único, mejor para sistemas distribuidos.'},
   {q:'¿Qué pasa al eliminar el último registro?',a:'El AUTO_INCREMENT no se reduce. Si eliminas el id 5, el siguiente sigue siendo 6 (o mayor).' }]);

// ==========================================
// 34. Constraints
// ==========================================
add('sql-constraints','Constraints (PRIMARY KEY, FOREIGN KEY)','Define reglas de integridad en las tablas.',
  'Las <code>restricciones</code> (constraints) garantizan la integridad de los datos definiendo reglas que las columnas deben cumplir. Son fundamentales para bases de datos confiables.',
  'CREATE TABLE tabla (\n  columna tipo PRIMARY KEY,\n  FOREIGN KEY (columna) REFERENCES otra_tabla(columna)\n);',
  [{flag:'PRIMARY KEY',description:'Identificador único de cada fila'},{flag:'FOREIGN KEY',description:'Relación con otra tabla'},{flag:'UNIQUE',description:'No permite valores duplicados'},{flag:'CHECK',description:'Valida una condición'},{flag:'DEFAULT',description:'Valor por defecto'}],
  [{desc:'PRIMARY KEY',cmd:'CREATE TABLE clientes (\n  id INT PRIMARY KEY,\n  nombre VARCHAR(100)\n);'},
   {desc:'FOREIGN KEY',cmd:'CREATE TABLE pedidos (\n  id INT PRIMARY KEY,\n  cliente_id INT,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id)\n);'},
   {desc:'复合 PRIMARY KEY',cmd:'CREATE TABLE detalles (\n  pedido_id INT,\n  producto_id INT,\n  cantidad INT,\n  PRIMARY KEY (pedido_id, producto_id)\n);'}],
  [{desc:'FOREIGN KEY con ON DELETE CASCADE',cmd:'CREATE TABLE pedidos (\n  id INT PRIMARY KEY,\n  cliente_id INT,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE\n);'},
   {desc:'RESTRICT vs CASCADE',cmd:'-- RESTRICT: impide eliminar si hay dependencias\n-- CASCADE: elimina dependencias automáticamente\n-- SET NULL: pone NULL al eliminar padre'}],
  [{error:'Cannot add or update a child row: foreign key constraint fails',solution:'El valor de la clave foránea no existe en la tabla padre.'},
   {error:'Duplicate primary key',solution:'Ya existe un registro con ese valor de clave primaria.'}],
  ['PRIMARY KEY implica NOT NULL y UNIQUE automáticamente','FOREIGN KEY con ON DELETE CASCADE puede eliminar datos masivamente','FOREIGN KEY con SET NULL es más seguro que CASCADE'],
  ['sql-create-table','sql-not-null','sql-check'],
  [{q:'¿ON DELETE CASCADE vs RESTRICT?',a:'CASCADE elimina registros dependientes. RESTRICT impide la eliminación si hay dependencias. RESTRICT es más seguro.'},
   {q:'¿Puedo tener múltiples FOREIGN KEY?',a:'Sí, una tabla puede tener muchas claves foráneas apuntando a diferentes tablas.'}]);

// ==========================================
// 35. NOT NULL / UNIQUE
// ==========================================
add('sql-not-null','NOT NULL / UNIQUE','Garantiza que las columnas no estén vacías o sean únicas.',
  'La restricción <code>NOT NULL</code> impide valores nulos en una columna. <code>UNIQUE</code> garantiza que no haya duplicados. Ambas son esenciales para la integridad de datos.',
  'CREATE TABLE tabla (\n  columna tipo NOT NULL,\n  columna2 tipo UNIQUE\n);',
  [{flag:'NOT NULL',description:'No permite valores NULL'},{flag:'UNIQUE',description:'No permite valores duplicados'}],
  [{desc:'Columna NOT NULL',cmd:'CREATE TABLE usuarios (\n  id INT PRIMARY KEY,\n  email VARCHAR(100) NOT NULL,\n  nombre VARCHAR(100) NOT NULL\n);'},
   {desc:'Columna UNIQUE',cmd:'CREATE TABLE usuarios (\n  id INT PRIMARY KEY,\n  email VARCHAR(100) UNIQUE\n);'},
   {desc:'Agregar NOT NULL a tabla existente',cmd:'ALTER TABLE usuarios MODIFY COLUMN email VARCHAR(100) NOT NULL;'}],
  [{desc:'UNIQUE con nombre',cmd:'CREATE TABLE usuarios (\n  id INT PRIMARY KEY,\n  email VARCHAR(100) NOT NULL,\n  CONSTRAINT uk_email UNIQUE (email)\n);'},
   {desc:'NOT NULL + DEFAULT',cmd:'ALTER TABLE usuarios ALTER COLUMN estado SET DEFAULT \'Activo\';\nALTER TABLE usuarios MODIFY COLUMN estado VARCHAR(20) NOT NULL;'}],
  [{error:'Column cannot be null',solution:'Intentas insertar NULL en una columna NOT NULL. Proporciona un valor.'},
   {error:'Duplicate entry for UNIQUE',solution:'Ya existe un registro con ese valor en la columna UNIQUE.'}],
  ['NOT NULL + DEFAULT es una buena combinación','UNIQUE crea un índice implícitamente','Las columnas de clave foránea deben ser NOT NULL o manejar NULLs'],
  ['sql-constraints','sql-create-table','sql-check'],
  [{q:'¿NOT NULL vs DEFAULT?',a:'NOT NULL impide NULLs. DEFAULT asigna un valor si no se especifica. Combinados: la columna siempre tiene valor.'},
   {q:'¿UNIQUE permite NULLs?',a:'Depende del motor. MySQL permite múltiples NULLs. PostgreSQL y SQL Server solo permiten un NULL por columna UNIQUE.'}]);

// ==========================================
// 36. CHECK Constraint
// ==========================================
add('sql-check','CHECK Constraint','Valida que los datos cumplan una condición específica.',
  'La restricción <code>CHECK</code> valida que los valores de una columna cumplan una condición antes de insertar o actualizar. Si la condición falla, la operación se rechaza.',
  'CREATE TABLE tabla (\n  columna tipo CHECK (condición)\n);',
  [{flag:'CHECK (condición)',description:'Valida que la condición sea TRUE para cada fila'}],
  [{desc:'CHECK básico',cmd:'CREATE TABLE productos (\n  id INT PRIMARY KEY,\n  precio DECIMAL(10,2) CHECK (precio > 0)\n);'},
   {desc:'Múltiples CHECK',cmd:'CREATE TABLE empleados (\n  id INT PRIMARY KEY,\n  edad INT CHECK (edad >= 18 AND edad <= 65),\n  salario DECIMAL(10,2) CHECK (salario > 0)\n);'},
   {desc:'CHECK con nombre',cmd:'ALTER TABLE productos\nADD CONSTRAINT chk_precio_positivo CHECK (precio > 0);'}],
  [{desc:'CHECK en ALTER TABLE',cmd:'ALTER TABLE empleados\nADD CONSTRAINT chk_edad CHECK (edad >= 18);'},
   {desc:'CHECK con IN',cmd:'CREATE TABLE pedidos (\n  estado VARCHAR(20) CHECK (estado IN (\'Pendiente\', \'Enviado\', \'Entregado\'))\n);'}],
  [{error:'CHECK constraint is ignored (MySQL < 8.0.16)',solution:'MySQL antes de 8.0.16 parsea CHECK pero no lo aplica. Actualiza o usa trigger.'},
   {error:'Check constraint violated',solution:'Los datos no cumplen la condición CHECK. Corrige los datos o la restricción.'}],
  ['CHECK es el estándar para validaciones de rango','MySQL 8.0.16+ soporta CHECK completamente','Usa CHECK para validaciones simples; TRIGGERS para validaciones complejas'],
  ['sql-constraints','sql-not-null','sql-create-table'],
  [{q:'¿CHECK vs TRIGGER?',a:'CHECK es declarativo, más simple y eficiente para validaciones básicas. TRIGGER es imperativo, para lógica compleja.'},
   {q:'¿CHECK soporta subconsultas?',a:'No. CHECK solo acepta expresiones simples sobre la misma fila. No puede consultar otras tablas.'}]);

// ==========================================
// 37. DEFAULT
// ==========================================
add('sql-default','DEFAULT','Asigna un valor por defecto a una columna.',
  'La restricción <code>DEFAULT</code> asigna automáticamente un valor cuando no se especifica uno en un INSERT. Simplifica las inserciones y mantiene consistencia.',
  'CREATE TABLE tabla (\n  columna tipo DEFAULT valor\n);',
  [{flag:'DEFAULT valor',description:'Valor asignado cuando no se especifica en INSERT'}],
  [{desc:'DEFAULT numérico',cmd:'CREATE TABLE productos (\n  stock INT DEFAULT 0\n);'},
   {desc:'DEFAULT con cadena',cmd:'CREATE TABLE usuarios (\n  estado VARCHAR(20) DEFAULT \'Activo\'\n);'},
   {desc:'DEFAULT con fecha',cmd:'CREATE TABLE pedidos (\n  fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP\n);'}],
  [{desc:'Agregar DEFAULT a tabla existente',cmd:'ALTER TABLE empleados ALTER COLUMN estado SET DEFAULT \'Activo\';'},
   {desc:'Eliminar DEFAULT',cmd:'ALTER TABLE empleados ALTER COLUMN estado DROP DEFAULT;'}],
  [{error:'DEFAULT value is not an expression',solution:'Algunos motores no permiten expresiones en DEFAULT (solo MySQL 8.0+ y PostgreSQL).'}],
  ['DEFAULT con NOT NULL es una combinación muy común','CURRENT_TIMESTAMP es útil para timestamps automáticos','DEFAULT simplifica las consultas INSERT'],
  ['sql-constraints','sql-create-table','sql-auto-increment'],
  [{q:'¿DEFAULT vs NULL?',a:'DEFAULT asigna un valor específico. Si no hay DEFAULT y la columna acepta NULL, se inserta NULL.'},
   {q:'¿DEFAULT con expresiones?',a:'MySQL 8.0+ y PostgreSQL permiten expresiones: DEFAULT (UUID()), DEFAULT CURRENT_DATE, etc.'}]);

// ==========================================
// 38. DROP COLUMN
// ==========================================
add('sql-drop-column','DROP COLUMN','Elimina una columna de una tabla existente.',
  'La instrucción <code>DROP COLUMN</code> elimina una columna de una tabla. Todos los datos de esa columna se pierden permanentemente.',
  'ALTER TABLE tabla DROP COLUMN columna;',
  [{flag:'DROP COLUMN',description:'Elimina la columna especificada'}],
  [{desc:'Eliminar una columna',cmd:'ALTER TABLE empleados DROP COLUMN telefono;'},
   {desc:'Eliminar sin error si no existe',cmd:'ALTER TABLE empleados DROP COLUMN IF EXISTS telefono;'},
   {desc:'Eliminar múltiples columnas',cmd:'ALTER TABLE empleados DROP COLUMN telefono, DROP COLUMN fax;'}],
  [{desc:'Eliminar columna con FK',cmd:'ALTER TABLE pedidos DROP FOREIGN KEY fk_cliente;\nALTER TABLE pedidos DROP COLUMN cliente_id;'},
   {desc:'Eliminar columna con índice',cmd:'ALTER TABLE usuarios DROP INDEX idx_email;\nALTER TABLE usuarios DROP COLUMN email_temp;'}],
  [{error:'Cannot drop column used in a foreign key',solution:'Elimina primero la restricción de clave foránea que usa esa columna.'},
   {error:'Can\'t DROP column with INDEX',solution:'MySQL no permite DROP COLUMN directo si la columna tiene un índice. Elimina el índice primero.'}],
  ['Siempre haz backup antes de DROP COLUMN','Verifica que la columna no esté en FOREIGN KEY, INDEX o CHECK','IF EXISTS evita errores si la columna no existe'],
  ['sql-alter-table','sql-create-table','sql-drop-table'],
  [{q:'¿Se puede deshacer DROP COLUMN?',a:'No directamente. Necesitas restore de backup o herramientas de flashback si el motor las soporta.'},
   {q:'¿DROP COLUMN afecta índices?',a:'Depende del motor. MySQL requiere eliminar índices primero. PostgreSQL y SQL Server lo manejan automáticamente.'}]);

// ==========================================
// 39. RENAME TABLE / ALTER RENAME
// ==========================================
add('sql-rename','RENAME TABLE / ALTER RENAME','Renombra tablas o columnas existentes.',
  'Las instrucciones de <code>renombrar</code> cambian el nombre de tablas o columnas. Es importante actualizar todas las referencias después de renombrar.',
  '-- Renombrar tabla:\nRENAME TABLE vieja TO nueva;\nALTER TABLE vieja RENAME TO nueva;\n\n-- Renombrar columna:\nALTER TABLE tabla RENAME COLUMN vieja TO nueva;',
  [{flag:'RENAME TABLE',description:'Renombra una tabla (MySQL)'},{flag:'ALTER TABLE RENAME TO',description:'Renombra una tabla (estándar)'},{flag:'ALTER TABLE RENAME COLUMN',description:'Renombra una columna'}],
  [{desc:'Renombrar tabla',cmd:'RENAME TABLE empleados TO staff;'},
   {desc:'Renombrar tabla (estándar)',cmd:'ALTER TABLE empleados RENAME TO staff;'},
   {desc:'Renombrar columna',cmd:'ALTER TABLE empleados RENAME COLUMN nombre TO nombre_completo;'}],
  [{desc:'Renombrar tabla en SQL Server',cmd:'EXEC sp_rename \'empleados\', \'staff\';'},
   {desc:'Renombrar columna en SQL Server',cmd:'EXEC sp_rename \'empleados.nombre\', \'nombre_completo\', \'COLUMN\';'}],
  [{error:'Table doesn\'t exist',solution:'Verifica el nombre actual de la tabla antes de renombrar.'},
   {error:'Cannot rename column referenced by view',solution:'La columna está siendo usada por una vista. Actualiza la vista primero.'}],
  ['Actualiza todas las referencias (vistas, stored procedures, aplicaciones)','Renombrar en producción puede romper código dependiente','Usa IF EXISTS para evitar errores'],
  ['sql-alter-table','sql-create-table','sql-drop-table'],
  [{q:'¿Rename vs recrear?',a:'RENAME es instantáneo y no pierde datos. Recrear tabla es más lento y requiere migración de datos.'},
   {q:'¿Rename rompe foreign keys?',a:'Depende del motor. Algunos actualizan automáticamente, otros no. Verifica después de renombrar.'}]);

// ==========================================
// 40. UNION vs JOIN
// ==========================================
add('sql-union-vs-join','UNION vs JOIN','Diferencias entre combinar datos horizontal y verticalmente.',
  '<code>UNION</code> apila filas de múltiples tablas verticalmente (una encima de otra). <code>JOIN</code> combina columnas de múltiples tablas horizontalmente (lado a lado). Son herramientas fundamentally diferentes.',
  '-- UNION: apila filas verticalmente\nSELECT col1 FROM tabla_a\nUNION\nSELECT col1 FROM tabla_b;\n\n-- JOIN: combina columnas horizontalmente\nSELECT a.col1, b.col2\nFROM tabla_a a\nINNER JOIN tabla_b b ON a.id = b.id;',
  [{flag:'UNION',description:'Combina resultados verticalmente (más filas)'},{flag:'JOIN',description:'Combina tablas horizontalmente (más columnas)'}],
  [{desc:'UNION apila filas',cmd:"SELECT nombre, 'Activo' AS estado FROM empleados\nUNION\nSELECT nombre, 'Retirado' AS estado FROM jubilados;"},
   {desc:'JOIN combina columnas',cmd:'SELECT e.nombre, d.ubicacion\nFROM empleados e\nINNER JOIN departamentos d ON e.dept_id = d.id;'},
   {desc:'Cuándo usar UNION',cmd:'-- Mismo tipo de datos, diferentes tablas:\nSELECT email FROM clientes\nUNION\nSELECT email FROM proveedores;'}],
  [{desc:'Cuándo usar JOIN',cmd:'-- Necesitas columnas de ambas tablas:\nSELECT e.nombre, d.nombre AS depto, p.total\nFROM empleados e\nJOIN departamentos d ON e.dept_id = d.id\nJOIN pedidos p ON e.id = p.vendedor_id;'},
   {desc:'UNION ALL vs JOIN',cmd:'-- UNION ALL es más rápido si no hay duplicados:\nSELECT id, nombre FROM tabla_a\nUNION ALL\nSELECT id, nombre FROM tabla_b;'}],
  [{error:'Column count mismatch en UNION',solution:'Todas las SELECT de UNION deben tener el mismo número de columnas.'},
   {error:'Ambiguous column en JOIN',solution:'Prefija las columnas con el alias de la tabla.'}],
  ['UNION apila verticalmente (más filas), JOIN combina horizontalmente (más columnas)','UNION requiere mismo número de columnas; JOIN no','UNION ALL es más rápido que UNION (sin deduplicar)'],
  ['sql-join','sql-union','sql-select'],
  [{q:'¿Cuándo usar cada uno?',a:'JOIN cuando necesitas columnas de múltiples tablas en una fila. UNION cuando necesitas combinar filas de diferentes tablas con la misma estructura.'},
   {q:'¿Se pueden combinar?',a:'Sí, una consulta puede usar JOIN y UNION simultáneamente. JOIN para combinar tablas relacionadas, UNION para agregar resultados de diferentes fuentes.'}]);

// Write the complete file
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/sql.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' SQL cheatsheet entries');
