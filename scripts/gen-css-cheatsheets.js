const fs = require('fs');
const data = {};

const ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z"/><circle cx="12" cy="12" r="3"/></svg>';

function add(id, title, desc, intro, syntax, opts, basic, adv, errors, practices, related, faq, resources) {
  data[id] = {
    id, title, description: desc, category: 'CSS',
    icon: ICON_SVG,
    introduction: intro, syntax, options: opts,
    basicExamples: basic, advancedExamples: adv,
    commonErrors: errors, bestPractices: practices,
    relatedCommands: related,
    resources: resources || [{title:'MDN Web Docs - CSS', href:'https://developer.mozilla.org/es/docs/Web/CSS'}],
    faq
  };
}

// ==========================================
// 1. Selectors
// ==========================================
add('css-selectors','Selectors','Elementos de selección para aplicar estilos CSS.',
  'Los selectores CSS determinan qué elementos del DOM recibirán los estilos definidos. Existen selectores de elemento, clase, ID, atributos, pseudo-clases y pseudo-elementos. Comprender los selectores es fundamental para dominar CSS.',
  'selector { propiedad: valor; }',
  [{flag:'elemento',description:'Selecciona por nombre de etiqueta: p, div, h1'},{flag:'.clase',description:'Selecciona por clase: .mi-clase'},{flag:'#id',description:'Selecciona por ID: #mi-id'},{flag:'[atributo]',description:'Selecciona por atributo: [type="text"]'},{flag:'selector1, selector2',description:'Grupo de selectores (combinación)'}],
  [{desc:'Selector de elemento',cmd:'p {\n  color: #333;\n  line-height: 1.6;\n}'},{desc:'Selector de clase',cmd:'.card {\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  padding: 1rem;\n}'},{desc:'Selector de ID',cmd:'#header {\n  background: #1a1a2e;\n  color: white;\n  padding: 2rem;\n}'},{desc:'Selector universal',cmd:'* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}'}],
  [{desc:'Selector de atributo',cmd:'input[type="text"] {\n  border: 1px solid #ccc;\n}\n\na[href^="https"] {\n  color: green;\n}\n\na[href$=".pdf"]::after {\n  content: " (PDF)";\n}'},{desc:'Selector de grupo',cmd:'h1, h2, h3 {\n  font-family: "Georgia", serif;\n  color: #2c3e50;\n}'},{desc:'Selector descendiente vs hijo',cmd:'/* Descendiente (todos los niveles) */\nnav a {\n  text-decoration: none;\n}\n\n/* Hijo directo (solo nivel inmediato) */\nnav > a {\n  font-weight: bold;\n}'}],
  [{error:'Especificidad excesiva',solution:'Evita selectores muy anidados como .container .row .col .card. Usa clases más específicas.'},{error:'Selectores universales lentos',solution:'* es más lento que selectores específicos. Úsalo solo para reset global.'}],
  ['Prefiere clases sobre IDs para reutilización','Mantén la especificidad baja y consistente','Nombra las clases de forma BEM para claridad'],
  ['css-classes','css-id','css-specificity'],
  [{q:'¿Clase o ID?',a:'Clases son reutilizables (muchos elementos pueden tener la misma clase). IDs son únicos (un solo elemento). Prefiere clases.'},{q:'¿Qué es BEM?',a:'Block__Element--Modifier. Metodología de naming para clases CSS claras y mantenibles.'}]);

// ==========================================
// 2. Class Selectors
// ==========================================
add('css-classes','Class Selectors','Selectores por clase para estilos reutilizables.',
  'Los selectores de clase (<code>.nombre</code>) aplican estilos a todos los elementos que compartan esa clase. Son el tipo de selector más utilizado por su reutilizabilidad. Un elemento puede tener múltiples clases.',
  '.mi-clase {\n  propiedad: valor;\n}',
  [{flag:'.clase',description:'Selecciona todos los elementos con esa clase'},{flag:'元素.clase',description:'Combina elemento + clase: p.texto'},{flag:'.clase1.clase2',description:'Elemento con ambas clases (sin espacio)'},{flag:'.clase1 .clase2',description:'clase2 dentro de clase1 (con espacio)'}],
  [{desc:'Clase básica',cmd:'.boton {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}'},{desc:'Múltiples clases en un elemento',cmd:'<button class="boton boton-primario">Aceptar</button>\n<button class="boton boton-secundario">Cancelar</button>'},{desc:'Clases modificadoras',cmd:'.boton {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 4px;\n}\n.boton-primario {\n  background: #007bff;\n  color: white;\n}\n.boton-secundario {\n  background: transparent;\n  border: 1px solid #007bff;\n  color: #007bff;\n}'},{desc:'Clase de elemento',cmd:'p.texto-grande {\n  font-size: 1.25rem;\n}\n\np.texto-pequeño {\n  font-size: 0.875rem;\n}'}],
  [{desc:'BEM Naming',cmd:'/* Block */\n.card { }\n\n/* Element */\n.card__title { }\n.card__body { }\n.card__footer { }\n\n/* Modifier */\n.card--featured { }\n.card--dark { }'},{desc:'Clases de utilidad',cmd:'.text-center { text-align: center; }\n.mt-1 { margin-top: 0.5rem; }\n.mt-2 { margin-top: 1rem; }\n.p-1 { padding: 0.5rem; }\n.p-2 { padding: 1rem; }\n.d-flex { display: flex; }\n.hidden { display: none; }'}],
  [{error:'Clases genéricas como .red o .big',solution:'Usa nombres semánticos: .texto-destacado o .card--grande en vez de .rojo o .grande.'},{error:'Múltiples clases confusas',solution:'Organiza con BEM: .block__element--modifier en lugar de clases sueltas.'}],
  ['Usa clases para estilos reutilizables','Nombra con BEM o convenciones del proyecto','Evita estilos inline: class="..." es mejor que style="..."'],
  ['css-selectors','css-id','css-specificity'],
  [{q:'¿Cuántas clases puede tener un elemento?',a:'Sin límite técnico, pero mantén el número razonable (2-4 clases por elemento es buena práctica).'},{q:'¿Class vs style inline?',a:'Las clases son reutilizables, mantenibles y separan presentación del contenido. Style inline es difícil de mantener.'}]);

// ==========================================
// 3. ID Selectors
// ==========================================
add('css-id','ID Selectors','Selectores por ID para elementos únicos.',
  'Los selectores de ID (<code>#nombre</code>) apuntan a un elemento único en la página. Tienen mayor especificidad que las clases. Se usan para elementos singulares como header, main, footer o para JavaScript.',
  '#mi-id {\n  propiedad: valor;\n}',
  [{flag:'#id',description:'Selecciona el elemento con ese ID (único)'},{flag:'#id.clase',description:'Elemento con ese ID y clase'}],
  [{desc:'Selector de ID',cmd:'#header-principal {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n  padding: 3rem;\n}'},{desc:'ID para JavaScript y CSS',cmd:'<div id="contador">0</div>\n\n#contador {\n  font-size: 3rem;\n  font-weight: bold;\n  text-align: center;\n}'},{desc:'ID para ancla',cmd:'<nav>\n  <a href="#seccion-1">Sección 1</a>\n  <a href="#seccion-2">Sección 2</a>\n</nav>\n\n#seccion-1 { scroll-margin-top: 80px; }\n#seccion-2 { scroll-margin-top: 80px; }'}],
  [{desc:'ID con especificidad alta',cmd:'/* La especificidad del ID gana sobre clases */\n#mi-id { color: red; }      /* especificidad: 1,0,0 */\n.clase { color: blue; }     /* especificidad: 0,1,0 */\np { color: green; }         /* especificidad: 0,0,1 */\n/* Resultado: el color será rojo */'},{desc:'ID como hook para JavaScript',cmd:'<div id="app" data-version="2.0"></div>\n\nconst app = document.getElementById("app");\nconst version = app.dataset.version;'}],
  [{error:'Reutilizar IDs',solution:'Cada ID debe ser único en el documento. No reutilices IDs para estilos.'},{error:'Especificidad excesiva por ID',solution:'Los IDs crean especificidad alta (1,0,0). Usa clases en su lugar para estilos reutilizables.'}],
  ['Los IDs deben ser únicos por página','Prefiere clases para estilos, usa IDs para JavaScript o anclas','Evita !important cuando uses IDs como selectores'],
  ['css-selectors','css-classes','css-specificity'],
  [{q:'¿Cuándo usar ID?',a:'Para elementos únicos (header, main) o como hook de JavaScript. Para estilos, prefiere clases.'},{q:'¿Por qué evitar ID para CSS?',a:'Su alta especificidad dificulta sobreescribir estilos. Las clases son más flexibles y reutilizables.'}]);

// ==========================================
// 4. Pseudo-classes
// ==========================================
add('css-pseudo','Pseudo-classes','Estilos basados en estado o posición del elemento.',
  'Las pseudo-clases (<code>:hover</code>, <code>:focus</code>, <code>:nth-child()</code>) seleccionan elementos según su estado, posición o condición, sin necesidad de clases JavaScript. Comienzan con dos puntos.',
  'selector:pseudo-clase {\n  propiedad: valor;\n}',
  [{flag:':hover',description:'Cuando el cursor está sobre el elemento'},{flag:':focus',description:'Cuando el elemento tiene foco (teclado)'},{flag:':active',description:'Cuando el elemento está siendo activado (click)'},{flag:':first-child',description:'Primer hijo de su padre'},{flag:':last-child',description:'Último hijo de su padre'},{flag:':nth-child(n)',description:'Enésimo hijo (par, impar, fórmula)'},{flag:':not()',description:'Excluye elementos'},{flag:':checked',description:'Checkbox o radio marcados'},{flag:':disabled',description:'Elementos deshabilitados'},{flag:':empty',description:'Elementos sin contenido'}],
  [{desc:'Hover y active',cmd:'a {\n  color: #007bff;\n  text-decoration: none;\n  transition: color 0.2s;\n}\na:hover {\n  color: #0056b3;\n  text-decoration: underline;\n}\na:active {\n  color: #004085;\n}'},{desc:'Focus para accesibilidad',cmd:'input:focus {\n  outline: 2px solid #007bff;\n  outline-offset: 2px;\n}\n\ninput:focus:not(:focus-visible) {\n  outline: none;\n}\n\ninput:focus-visible {\n  outline: 2px solid #007bff;\n}'},{desc:'nth-child para filas alternas',cmd:'tr:nth-child(even) {\n  background-color: #f8f9fa;\n}\n\ntr:nth-child(odd) {\n  background-color: #ffffff;\n}\n\n/* Cada 3er elemento */\nli:nth-child(3n) {\n  color: red;\n}'},{desc:'Pseudo-clases de formulario',cmd:'input:required {\n  border-left: 3px solid #dc3545;\n}\n\ninput:valid {\n  border-color: #28a745;\n}\n\ninput:invalid {\n  border-color: #dc3545;\n}\n\ninput:disabled {\n  background-color: #e9ecef;\n  cursor: not-allowed;\n}'}],
  [{desc:'Pseudo-clase not()',cmd:'/* Estilizar todos excepto el último */\nli:not(:last-child) {\n  border-bottom: 1px solid #eee;\n}\n\n/* Todos excepto .activo */\n.tab:not(.activo) {\n  opacity: 0.6;\n}'},{desc:'Pseudo-clase target',cmd:'/* Resaltar sección en URL */\n:target {\n  background-color: #fff3cd;\n  padding: 1rem;\n  border-left: 4px solid #ffc107;\n}\n\n/* URL: pagina.html#seccion-2 */'}],
  [{error:'Pseudo-clase :hover en móviles',solution:'En móviles no hay hover. No ocultes información importante detrás de hover.'},{error:'Outline removido sin alternativa',solution:'Nunca uses outline: none sin proporcionar un foco visual alternativo para accesibilidad.'}],
  ['Siempre incluye :focus para elementos interactivos','nth-child() es poderoso para estilos alternos','No dependas solo de hover para información crítica'],
  ['css-pseudo-elements','css-selectors','css-accessibility'],
  [{q:'¿nth-child() o nth-of-type()?',a:'nth-child() cuenta todos los hermanos. nth-of-type() solo cuenta del mismo tipo de elemento.'}]);

// ==========================================
// 5. Pseudo-elements
// ==========================================
add('css-pseudo-elements','Pseudo-elements','Crean elementos virtuales para decoración.',
  'Los pseudo-elementos (<code>::before</code>, <code>::after</code>, <code>::first-letter</code>) crean elementos virtuales dentro de un elemento real. Se usan con la propiedad <code>content</code> para insertar texto o iconos decorativos.',
  'selector::pseudo-elemento {\n  content: "texto";\n  propiedad: valor;\n}',
  [{flag:'::before',description:'Inserta contenido antes del elemento'},{flag:'::after',description:'Inserta contenido después del elemento'},{flag:'::first-letter',description:'Primera letra del elemento'},{flag:'::first-line',description:'Primera línea del elemento'},{flag:'::selection',description:'Texto seleccionado por el usuario'},{flag:'::placeholder',description:'Texto placeholder de inputs'}],
  [{desc:'::before y ::after básicos',cmd:'/* Icono antes del enlace */\na[href^="http"]::before {\n  content: "🔗 ";\n}\n\n/* Comillas decorativas */\nblockquote::before {\n  content: "\\201C";  /* comilla abierta */\n  font-size: 3rem;\n  color: #ccc;\n}'},{desc:'Tooltip con ::after',cmd:'.tooltip {\n  position: relative;\n}\n\n.tooltip::after {\n  content: attr(data-tooltip);\n  position: absolute;\n  bottom: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #333;\n  color: white;\n  padding: 4px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.2s;\n}\n\n.tooltip:hover::after {\n  opacity: 1;\n}'},{desc:'::first-letter y ::first-line',cmd:'p::first-letter {\n  font-size: 2rem;\n  font-weight: bold;\n  float: left;\n  margin-right: 0.5rem;\n  line-height: 1;\n}\n\np::first-line {\n  font-weight: bold;\n  color: #333;\n}'},{desc:'::selection personalizado',cmd:'::selection {\n  background: #007bff;\n  color: white;\n}\n\n/* Webkit */\n::-moz-selection {\n  background: #007bff;\n  color: white;\n}'}],
  [{desc:'Clearfix con ::after',cmd:'.clearfix::after {\n  content: "";\n  display: table;\n  clear: both;\n}'},{desc:'Underline decorativo',cmd:'.underline-anim {\n  position: relative;\n  display: inline-block;\n}\n\n.underline-anim::after {\n  content: "";\n  position: absolute;\n  width: 0;\n  height: 2px;\n  bottom: -2px;\n  left: 0;\n  background: #007bff;\n  transition: width 0.3s ease;\n}\n\n.underline-anim:hover::after {\n  width: 100;\n}'}],
  [{error:'Pseudo-elementos sin content',solution:'::before y ::after requieren la propiedad content, aunque sea content: "".'},{error:'Pseudo-elementos en elementos vacíos',solution:'::before y ::after no funcionan en elementos vacíos como <img> o <input>.'}],
  ['::before y ::after son las más usadas para decoración','content: "" crea un pseudo-elemento vacío para CSS puro','Usa data-* attributes para contenido dinámico en pseudo-elementos'],
  ['css-pseudo','css-selectors','css-responsive'],
  [{q:'¿Cuándo usar ::before vs ::after?',a:'::after es más común (iconos al final, contenido decorativo). ::before para contenido antes (iconos antes, indicadores).'},{q:'¿Cómo poner un ícono con CSS?',a:'content: url(icon.svg) en ::before o ::after, o usa content: "\\XXXX" con códigos Unicode.'}]);

// ==========================================
// 6. Combinators
// ==========================================
add('css-combinators','Combinators','Relaciones entre selectores para combinar selecciones.',
  'Los combinadores definen la relación entre dos selectores. Hay cuatro tipos: descendiente (espacio), hijo directo (>), hermano adyacente (+) y hermano general (~). Son esenciales para selectores más precisos.',
  'selector1 > selector2 { }\nselector1 + selector2 { }\nselector1 ~ selector2 { }',
  [{flag:'espacio',description:'Descendiente: todos los hijos (todos los niveles)'},{flag:'>',description:'Hijo directo: solo nivel inmediato'},{flag:'+',description:'Hermano adyacente: el siguiente hermano directo'},{flag:'~',description:'Hermano general: todos los hermanos siguientes'}],
  [{desc:'Descendiente (espacio)',cmd:'/* Todos los p dentro de nav, a cualquier nivel */\nnav p {\n  font-size: 0.9rem;\n  color: #666;\n}'},{desc:'Hijo directo (>)',cmd:'/* Solo p hijos directos de main, no nietos */\nmain > p {\n  line-height: 1.8;\n}\n\n/* Lista anidada solo un nivel */\nul > li > ul > li {\n  font-size: 0.9em;\n}'},{desc:'Hermano adyacente (+)',cmd:'/* P después inmediato de un h2 */\h2 + p {\n  font-size: 1.1rem;\n  color: #555;\n  margin-top: 0;\n}'},{desc:'Hermano general (~)',cmd:'/* Todos los p después de h2 (no solo el primero) */\nh2 ~ p {\n  margin-left: 1rem;\n}\n\n/* Todos los siblings después de .activo */\n.activo ~ .item {\n  opacity: 0.5;\n}'}],
  [{desc:'Selector de campo obligatorio con label',cmd:'/* Label que sigue a un input required */\ninput:required + label::after {\n  content: " *";\n  color: #dc3545;\n}'},{desc:'Tab activa con hermanos',cmd:'.tab-content > div {\n  display: none;\n}\n\n.tab-content > div.active {\n  display: block;\n}\n\n/* Cuando el tab está activo */\n.tab.active + .tab-content > div {\n  display: block;\n}'}],
  [{error:'Confundir descendiente con hijo directo',solution:'Espacio = todos los niveles. > = solo nivel inmediato. Elige según necesidad.'},{error:'Hermano general vs adyacente',solution:'+ es solo el siguiente. ~ son todos los siguientes. + es más restrictivo.'}],
  ['Usa > para evitar estilos en anidaciones profundas','+ es útil para estilos condicionales (label después de input)','~ es poderoso para efectos en siblings'],
  ['css-selectors','css-specificity','css-form'],
  [{q:'¿Cuándo usar > vs espacio?',a:'> es más preciso y evita efectos colaterales. Úsalo cuando solo quieres impactar hijos directos.'}]);

// ==========================================
// 7. Specificity
// ==========================================
add('css-specificity','Specificity','Sistema de prioridad que resuelve conflictos de estilos.',
  'La especificidad determina qué regla CSS gana cuando múltiples reglas aplican al mismo elemento. Se calcula con valores: inline (1,0,0,0), ID (0,1,0,0), clase/pseudo-clase (0,0,1,0), elemento (0,0,0,1). Mayor especificidad gana.',
  '/* Especificidad calculada */\np { }                  /* 0,0,0,1 */\n.texto { }             /* 0,0,1,0 */\n#mi-id { }             /* 0,1,0,0 */\nstyle="..."            /* 1,0,0,0 */',
  [{flag:'inline styles',description:'Especificidad: 1,0,0,0 (la más alta sin !important)'},{flag:'IDs',description:'Especificidad: 0,1,0,0 por cada ID'},{flag:'Clases / pseudo-clases',description:'Especificidad: 0,0,1,0 por cada clase'},{flag:'Elementos / pseudo-elementos',description:'Especificidad: 0,0,0,1 por cada elemento'},{flag:'!important',description:'Sobreescribe todo (evitar su uso)'}],
  [{desc:'Cálculo de especificidad',cmd:'/* 0,0,0,1 */\np { color: gray; }\n\n/* 0,0,1,0 */\n.texto { color: blue; }\n\n/* 0,0,1,1 */\np.texto { color: green; }\n\n/* 0,1,0,0 */\n#mi-id { color: red; }\n\n/* Resultado para <p class="texto" id="mi-id">: ROJO */'},{desc:'Especificidad con herencia',cmd:'/* La herencia tiene especificidad 0 */\nbody { color: #333; }\n\n/* Cualquier selector directo gana sobre herencia */\np { color: #555; }  /* gana sobre body */'}],
  [{desc:'Evitar !important',cmd:'/* MAL */\n.boton { padding: 10px !important; }\n\n/* BIEN - usa especificidad específica */\n.sidebar .boton { padding: 10px; }'},{desc:'Patrón de especificidad escalable',cmd:'/* Componente */\n.card { }                          /* 0,0,1,0 */\n\n/* Elemento */\n.card__title { }                   /* 0,0,2,0 */\n\n/* Modificador */\n.card--featured .card__title { }   /* 0,0,3,0 */'}],
  [{error:'Uso excesivo de !important',solution:'!important rompe la cascada. Refactoriza la especificidad en su lugar.'},{error:'Sobreescribir estilos de librería',solution:'Aumenta la especificidad de tus selectores o usa la misma especificidad con orden correcto.'}],
  ['Evita !important - es un arma de último recurso','Mantén la especificidad lo más baja posible','Usa clases para controlar la especificidad de forma consistente'],
  ['css-selectors','css-classes','css-id'],
  [{q:'¿Cómo calcular especificidad?',a:'Cuenta: IDs (×1000), clases/pseudo-clases (×100), elementos (×1). Ignora * y selectores combinados.'},{q:'¿Cómo sobreescribir !important?',a:'Con otro !important de mayor especificidad o refactorizando. Mejor evitar !important desde el inicio.'}]);

// ==========================================
// 8. Box Model
// ==========================================
add('css-box-model','Box Model','Cada elemento HTML es una caja con contenido, padding, borde y margen.',
  'El modelo de caja CSS define cómo se calcula el tamaño de cada elemento: contenido (content), relleno (padding), borde (border) y margen (margin). <code>box-sizing: border-box</code> incluye padding y border en el width total.',
  'element {\n  content: ancho × alto;\n  padding: espacio interno;\n  border: borde;\n  margin: espacio externo;\n}',
  [{flag:'content-box',description:'Tamaño del contenido + padding + border (por defecto)'},{flag:'border-box',description:'Tamaño total incluye padding y border (recomendado)'},{flag:'width / height',description:'Tamaño del contenido'},{flag:'padding',description:'Espacio interno entre contenido y borde'},{flag:'border',description:'Línea alrededor del padding'},{flag:'margin',description:'Espacio externo entre el elemento y sus vecinos'}],
  [{desc:'Box-sizing global',cmd:'*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}'},{desc:'Modelo de caja completo',cmd:'.caja {\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #333;\n  margin: 10px;\n  /* Con border-box: total = 300px */\n  /* Sin border-box: total = 344px */\n}'},{desc:'Margin collapse',cmd:'/* Los márgenes verticales se colapsan */\n.primero { margin-bottom: 20px; }\n.segundo { margin-top: 15px; }\n/* Resultado: espacio entre ellos = 20px (no 35px) */\n\n/* Evitar con: */\n.segundo { margin-top: 0; }  /* o usa padding en el padre */'},{desc:'Padding abreviado',cmd:'.caja {\n  padding: 10px;                    /* todos iguales */\n  padding: 10px 20px;               /* vertical horizontal */\n  padding: 10px 20px 15px;          /* top horizontal bottom */\n  padding: 10px 20px 15px 5px;      /* top right bottom left */\n}'}],
  [{desc:'Margen automático para centrar',cmd:'.centrado {\n  width: 80%;\n  max-width: 1200px;\n  margin-left: auto;\n  margin-right: auto;\n}\n\n/* Abreviado */\n.centrado {\n  width: 80%;\n  max-width: 1200px;\n  margin: 0 auto;\n}'},{desc:'Negativos margin para solapamiento',cmd:'.overlap {\n  margin-top: -20px;  /* Sube el elemento */\n  margin-left: 30px;  /* Mueve a la derecha */\n}'}],
  [{error:'Tamaños que desbordan el contenedor',solution:'Usa box-sizing: border-box para que width incluya padding y border.'},{error:'Margin collapse inesperado',solution:'Margin collapse ocurre en márgenes verticales de bloques. Usa padding, border, o display: flex para evitarlo.'}],
  ['Siempre usa box-sizing: border-box globalmente','Margin collapse solo ocurre en bloque vertical','Comprender el box model es fundamental para layouts'],
  ['css-display','css-margin','css-padding'],
  [{q:'¿Qué es box-sizing: border-box?',a:'Hace que width incluya padding y border. Así un width: 300px significa 300px totales, no 300px + padding + border.'},{q:'¿Margin collapse cómo evitarlo?',a:'display: flex/grid en el padre, padding en lugar de margin, o border entre elementos.'}]);

// ==========================================
// 9. Margin
// ==========================================
add('css-margin','Margin','Espacio externo entre un elemento y sus vecinos.',
  'El margen (<code>margin</code>) crea espacio externo alrededor de un elemento. Los márgenes colapsan verticalmente (el mayor prevalece). Los valores negativos mueven el elemento. <code>margin: auto</code> centra horizontalmente elementos con ancho definido.',
  'element {\n  margin: top right bottom left;\n  margin: vertical horizontal;\n  margin: todos;\n  margin-left: auto;\n}',
  [{flag:'margin',description:'Márgenes en los 4 lados'},{flag:'margin-top/right/bottom/left',description:'Margen individual por lado'},{flag:'margin: auto',description:'Centra horizontalmente (necesita width)'},{flag:'valores negativos',description:'Mueve el elemento hacia la dirección'}],
  [{desc:'Margin abreviado',cmd:'.elemento {\n  margin: 20px;                    /* todos */\n  margin: 10px 20px;               /* arriba/abajo, izq/der */\n  margin: 10px 20px 15px;          /* arr, horizontal, abj */\n  margin: 10px 20px 15px 5px;      /* arr, der, abj, izq */\n}'},{desc:'Centrar con margin auto',cmd:'.centrado {\n  width: 600px;\n  margin: 0 auto;\n}'},{desc:'Margin en flexbox',cmd:'/* En flexbox, margin: auto centra en cualquier eje */\n.flex-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.flex-item {\n  margin: auto;  /* Centra en ambos ejes */\n}'}],
  [{desc:'Margin negativo para solapar',cmd:'/* Cabecera que se solapa con hero */\n.hero {\n  padding-top: 100px;\n}\n\n.main-content {\n  margin-top: -50px;  /* Sube sobre el hero */\n  position: relative;\n  z-index: 1;\n}'},{desc:'Espaciado consistente con gap',cmd:'/* En lugar de margin en hijos, usa gap en el padre */\n.lista {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;  /* Espacio entre items */\n}\n\n/* O en grid */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}'}],
  [{error:'Margin no funciona en inline',solution:'margin no aplica a elementos inline. Usa display: block o inline-block.'},{error:'Margin automático no centra',solution:'margin: auto necesita un width o max-width definido para centrar horizontalmente.'}],
  ['Usa gap en flexbox/grid en lugar de margin en hijos','margin: auto es la forma más simple de centrar','Márgenes negativos son útiles para efectos de solapamiento'],
  ['css-box-model','css-padding','css-display'],
  [{q:'¿Margin o padding?',a:'margin = espacio externo (entre elementos). padding = espacio interno (dentro del borde).'}]);

// ==========================================
// 10. Padding
// ==========================================
add('css-padding','Padding','Espacio interno entre el contenido y el borde.',
  'El relleno (<code>padding</code>) crea espacio entre el contenido de un elemento y su borde. A diferencia del margin, el padding siempre es positivo y afecta el tamaño del elemento (con box-sizing: content-box).',
  'element {\n  padding: top right bottom left;\n  padding: vertical horizontal;\n  padding: todos;\n}',
  [{flag:'padding',description:'Relleno en los 4 lados'},{flag:'padding-top/right/bottom/left',description:'Relleno individual por lado'}],
  [{desc:'Padding abreviado',cmd:'.card {\n  padding: 20px;                    /* todos */\n  padding: 10px 20px;               /* vertical horizontal */\n  padding: 10px 20px 15px;          /* arr, horizontal, abj */\n  padding: 10px 20px 15px 5px;      /* arr, der, abj, izq */\n}'},{desc:'Padding en diferentes contextos',cmd:'/* Botón */\n.boton {\n  padding: 12px 24px;\n}\n\n/* Card */\n.card {\n  padding: 1.5rem;\n}\n\n/* Container */\n.container {\n  padding: 0 1rem;  /* Sin padding vertical, 1rem horizontal */\n}'},{desc:'Padding con box-sizing',cmd:'/* Con content-box: padding agranda el elemento */\n.caja-content {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n  /* Total: 240px */\n}\n\n/* Con border-box: padding está incluido */\n.caja-border {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  /* Total: 200px */\n}'}],
  [{desc:'Padding para áreas clickeables',cmd:'/* Hacer un enlace más fácil de clickear */\na.link-grande {\n  display: inline-block;\n  padding: 8px 12px;\n  /* El área clickeable es mayor que el texto */\n}'},{desc:'Padding responsive',cmd:'.container {\n  padding: 1rem;\n}\n\n@media (min-width: 768px) {\n  .container {\n    padding: 2rem;\n  }\n}'}],
  [{error:'Padding agranda el elemento',solution:'Con box-sizing: content-box, padding se suma al width. Usa border-box para evitarlo.'},{error:'Padding en elementos inline',solution:'padding horizontal funciona en inline, pero vertical puede causar solapamiento. Usa inline-block o block.'}],
  ['Usa padding para hacer áreas clickeables más grandes','padding: 0 resetea el padding','Con border-box, el padding no cambia el tamaño total'],
  ['css-box-model','css-margin','css-display'],
  [{q:'¿Cuándo usar padding vs margin?',a:'Padding = espacio interno (dentro del borde). Margin = espacio externo (entre elementos). Si necesitas espacio "dentro" usa padding.'}]);

// ==========================================
// 11. Border
// ==========================================
add('css-border','Border','Bordes alrededor de los elementos.',
  'Las propiedades de borde (<code>border</code>) definen la línea que separa el contenido del espacio exterior. Se puede controlar el ancho, estilo y color. Los bordes son esenciales para delimitar secciones y crear interfaces visuales.',
  'element {\n  border: ancho estilo color;\n  border-radius: radio;\n}',
  [{flag:'border',description:'Borde abreviado: width style color'},{flag:'border-width',description:'Grosor del borde'},{flag:'border-style',description:'Estilo: solid, dashed, dotted, double, none'},{flag:'border-color',description:'Color del borde'},{flag:'border-radius',description:'Bordes redondeados'},{flag:'border-top/right/bottom/left',description:'Borde por lado específico'}],
  [{desc:'Border abreviado',cmd:'.caja {\n  border: 1px solid #333;\n}\n\n.borde-grueso {\n  border: 3px dashed #007bff;\n}\n\n.borde-redondeado {\n  border: 2px solid #28a745;\n  border-radius: 8px;\n}'},{desc:'Border-radius',cmd:'/* Cuadrado → círculo */\n.avatar {\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n}\n\n/* Bordes redondeados */\n.card {\n  border-radius: 12px;\n}\n\n/* Solo esquinas superiores */\n.header {\n  border-radius: 12px 12px 0 0;\n}'},{desc:'Bordes individuales',cmd:'.caja {\n  border-top: 3px solid #007bff;\n  border-right: 1px solid #ddd;\n  border-bottom: 3px solid #007bff;\n  border-left: 1px solid #ddd;\n}'},{desc:'Borde transparente para hover',cmd:'.boton {\n  border: 2px solid transparent;\n  transition: border-color 0.3s;\n}\n\n.boton:hover {\n  border-color: #007bff;\n}'}],
  [{desc:'Borde con outline',cmd:'/* Outline no afecta el layout */\ninput:focus {\n  outline: 2px solid #007bff;\n  outline-offset: 2px;\n}\n\n/* Diferencia: */\n/* border → agranda el elemento (con content-box) */\n/* outline → NO afecta el layout */'},{desc:'Border para formas',cmd:'/* Triángulo */\n.triangulo {\n  width: 0;\n  height: 0;\n  border-left: 50px solid transparent;\n  border-right: 50px solid transparent;\n  border-bottom: 100px solid #333;\n}'}],
  [{error:'Borde afecta el layout',solution:'border y outline son diferentes. border afecta el tamaño, outline no.'},{error:'Border-radius no funciona',solution:'Asegúrate de que el elemento tenga dimensions y que overflow no esté cortando.'}],
  ['outline no afecta el layout, border sí','border-radius: 50% crea círculos','Bordes son esenciales para accesibilidad visual'],
  ['css-box-model','css-box-shadow','css-display'],
  [{q:'¿Border o outline?',a:'border afecta el layout y tiene estilo/color/width. outline es decorativo, no afecta tamaño, solo para focus states.'}]);

// ==========================================
// 12. Display
// ==========================================
add('css-display','Display','Controla cómo un elemento se renderiza y se comporta en el layout.',
  'La propiedad <code>display</code> define el tipo de renderizado de un elemento: <code>block</code> (ocupa todo el ancho), <code>inline</code> (solo el ancho del contenido), <code>inline-block</code>, <code>flex</code>, <code>grid</code> o <code>none</code> (oculto).',
  'element {\n  display: block | inline | inline-block | flex | grid | none;\n}',
  [{flag:'block',description:'Bloque: ocupa todo el ancho disponible'},{flag:'inline',description:'Línea: solo ocupa el ancho de su contenido'},{flag:'inline-block',description:'Inline pero con width/height/margin/padding'},{flag:'flex',description:'Contenedor flexbox'},{flag:'grid',description:'Contenedor CSS Grid'},{flag:'none',description:'Oculta el elemento (no ocupa espacio)'}],
  [{desc:'Display block vs inline',cmd:'/* Block: siempre nueva línea */\ndiv.block {\n  display: block;\n  width: 200px;\n  margin: 10px 0;\n}\n\n/* Inline: fluye con el texto */\nspan.inline {\n  display: inline;\n  width: 200px;  /* IGNorado en inline */\n}'},{desc:'Inline-block',cmd:'/* Inline-block: inline pero acepta dimensiones */\n.item {\n  display: inline-block;\n  width: 150px;\n  height: 100px;\n  margin: 10px;\n  padding: 15px;\n  vertical-align: top;\n}'},{desc:'Display none vs visibility hidden',cmd:'/* none: oculta y no ocupa espacio */\n.oculto {\n  display: none;\n}\n\n/* visibility: hidden: oculta pero ocupa espacio */\n.invisible {\n  visibility: hidden;\n}'},{desc:'Display flex y grid',cmd:'/* Flex */\n.flex-container {\n  display: flex;\n  gap: 16px;\n  justify-content: center;\n}\n\n/* Grid */\n.grid-container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}'}],
  [{desc:'Display responsive',cmd:'.sidebar {\n  display: block;\n  width: 100%;\n}\n\n@media (min-width: 768px) {\n  .layout {\n    display: flex;\n  }\n  .sidebar {\n    width: 250px;\n    flex-shrink: 0;\n  }\n}'},{desc:'Ocultar con display',cmd:'/* Para lectores de pantalla */\n.solo-lectores {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}'}],
  [{error:'Width/height ignorados en inline',solution:'Los elementos inline no aceptan width ni height. Usa inline-block, block o flex.'},{error:'Display none rompe animaciones',solution:'display: none no permite transiciones. Usa visibility + opacity o max-height para animaciones.'}],
  ['display: none ocupa espacio, visibility: hidden no ocupa espacio','inline no acepta width/height','flex y grid son los layouts modernos preferidos'],
  ['css-flexbox','css-grid','css-position'],
  [{q:'¿inline-block o flex?',a:'flex es más potente para layouts. inline-block tiene issues con whitespace y no es tan flexible para alineación.'}]);

// ==========================================
// 13. Position
// ==========================================
add('css-position','Position','Controla la posición de un elemento dentro del documento.',
  'La propiedad <code>position</code> define cómo se posiciona un elemento: <code>static</code> (flujo normal), <code>relative</code> (relativo a su posición normal), <code>absolute</code> (relativo al padre posicionado), <code>fixed</code> (relativo al viewport) o <code>sticky</code> (mixto).',
  'element {\n  position: static | relative | absolute | fixed | sticky;\n  top/right/bottom/left: valor;\n}',
  [{flag:'static',description:'Posición por defecto (flujo normal)'},{flag:'relative',description:'Relativo a su posición normal, crea contexto de posicionamiento'},{flag:'absolute',description:'Relativo al padre posicionado más cercano'},{flag:'fixed',description:'Relativo al viewport, no scrollea'},{flag:'sticky',description:'Toggle entre relative y fixed según scroll'}],
  [{desc:'Relative + Absolute',cmd:'.padre {\n  position: relative;\n}\n\n.hijo {\n  position: absolute;\n  top: 10px;\n  right: 20px;\n}'},{desc:'Fixed header',cmd:'.header-fijo {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: white;\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}\n\n/* Compensar el espacio del fixed */\nbody {\n  padding-top: 60px;\n}'},{desc:'Sticky',cmd:'.sticky-nav {\n  position: sticky;\n  top: 0;\n  background: white;\n  z-index: 50;\n}\n\n/* Se pega arriba al hacer scroll */'},{desc:'Centrar con absolute',cmd:'.centrado-absoluto {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n\n/* Alternativa moderna */\n.centro {\n  position: absolute;\n  inset: 0;\n  margin: auto;\n  width: fit-content;\n  height: fit-content;\n}'}],
  [{desc:'Tooltip con position',cmd:'.tooltip {\n  position: relative;\n}\n\n.tooltip .texto-tooltip {\n  position: absolute;\n  bottom: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #333;\n  color: white;\n  padding: 4px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.2s;\n}\n\n.tooltip:hover .texto-tooltip {\n  opacity: 1;\n}'},{desc:'Z-index y stacking',cmd:'.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,0.5);\n  z-index: 1000;\n}\n\n.modal {\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: 1001;\n  background: white;\n  padding: 2rem;\n  border-radius: 8px;\n}'}],
  [{error:'Z-index no funciona sin posicionamiento',solution:'z-index solo funciona con elementos posicionados (position: relative, absolute, fixed, sticky).'}],
  ['Usa sticky para headers que se pegan al scroll','fixed requiere compensar el espacio con padding en body','position: relative crea contexto de posicionamiento para hijos absolute'],
  ['css-display','css-box-model','css-responsive'],
  [{q:'¿fixed o sticky?',a:'fixed siempre está visible (como headers fijos). sticky se pega solo cuando llegas a él (como tablas con header fijo).'},{q:'¿Cómo evitar que z-index no funcione?',a:'Asegúrate de que el elemento tenga position (relative, absolute, fixed o sticky).' }]);

// ==========================================
// 14. Float
// ==========================================
add('css-float','Float','Sistema legacy para envolver texto alrededor de elementos.',
  'La propiedad <code>float</code> saca un elemento del flujo normal y lo posiciona a la izquierda o derecha, permitiendo que el texto fluya a su alrededor. Originalmente para imágenes, fue el sistema de layout principal antes de Flexbox y Grid.',
  'element {\n  float: left | right | none;\n  clear: both | left | right;\n}',
  [{flag:'float: left',description:'Flota a la izquierda'},{flag:'float: right',description:'Flota a la derecha'},{flag:'float: none',description:'Sin flotar (por defecto)'},{flag:'clear',description:'Evita que elementos flotantes afecten'}],
  [{desc:'Imagen con texto alrededor',cmd:'img {\n  float: left;\n  margin-right: 1rem;\n  margin-bottom: 1rem;\n  shape-outside: circle();\n}\n\np {\n  text-align: justify;\n}'},{desc:'Layout de dos columnas (legacy)',cmd:'.sidebar {\n  float: left;\n  width: 250px;\n}\n\n.content {\n  margin-left: 270px;\n}\n\n/* Clearfix */\n.container::after {\n  content: "";\n  display: table;\n  clear: both;\n}'}],
  [{desc:'Clearfix moderno',cmd:'.clearfix::after {\n  content: "";\n  display: table;\n  clear: both;\n}\n\n/* Uso */\n<div class="clearfix">\n  <div style="float: left;">Izquierda</div>\n  <div style="float: right;">Derecha</div>\n</div>'},{desc:'Float para cards',cmd:'.card {\n  float: left;\n  width: calc(33.333% - 20px);\n  margin: 10px;\n  box-sizing: border-box;\n}\n\n/* Alternativa moderna */\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}'}],
  [{error:'Padre colapsado con hijos flotantes',solution:'El padre no expande su altura sobre hijos flotantes. Usa clearfix o overflow: hidden.'},{error:'Float para layout moderno',solution:'No uses float para layouts. Usa Flexbox o Grid que son más potentes y flexibles.'}],
  ['Float es legacy para layouts, usa Flexbox/Grid','float sigue siendo útil para envolver texto alrededor de imágenes','Siempre usa clearfix o overflow: hidden en el padre'],
  ['css-flexbox','css-grid','css-display'],
  [{q:'¿Cuándo usar float hoy?',a:'Principalmente para hacer texto fluir alrededor de imágenes. Para layouts, usa Flexbox o Grid que son más modernos y flexibles.'}]);

// ==========================================
// 15. Flexbox
// ==========================================
add('css-flexbox','Flexbox','Modelo de layout unidimensional para distribuir espacio.',
  'Flexbox proporciona un layout eficiente para distribuir y alinear elementos en un contenedor. Funciona en un eje principal (main) y un eje cruzado (cross). Es ideal para layouts unidimensionales (una fila o una columna).',
  '.contenedor {\n  display: flex;\n  flex-direction: row | column;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}',
  [{flag:'display: flex',description:'Activa Flexbox en el contenedor'},{flag:'flex-direction',description:'Dirección: row, column, row-reverse, column-reverse'},{flag:'justify-content',description:'Alineación en el eje principal'},{flag:'align-items',description:'Alineación en el eje cruzado'},{flag:'flex-wrap',description:'Permite saltos de línea: wrap, nowrap'},{flag:'gap',description:'Espacio entre elementos flexibles'},{flag:'flex',description:'Shorthand: grow shrink basis'}],
  [{desc:'Centrar elementos',cmd:'.centrar {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}'},{desc:'Header con espacio entre elementos',cmd:'.header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n}'},{desc:'Flex wrap para cards',cmd:'.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.card {\n  flex: 1 1 300px;  /* grow shrink basis */\n  min-width: 250px;\n}'},{desc:'Sidebar + Content layout',cmd:'.layout {\n  display: flex;\n  min-height: 100vh;\n}\n\n.sidebar {\n  flex: 0 0 250px;  /* No crece, no encoge, 250px */\n}\n\n.content {\n  flex: 1;  /* Toma todo el espacio restante */\n}'}],
  [{desc:'Flex items con alineación individual',cmd:'.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: stretch;\n}\n\n.item-1 { align-self: flex-start; }\n.item-2 { align-self: center; }\n.item-3 { align-self: flex-end; }'},{desc:'Flex ordering',cmd:'.container {\n  display: flex;\n}\n\n/* Reordenar sin cambiar HTML */\n.item-1 { order: 3; }\n.item-2 { order: 1; }\n.item-3 { order: 2; }'}],
  [{error:'Flex items no respetan width',solution:'flex: 1 sobreescribe width. Usa flex-basis o min-width para controlar.'},{error:'Gaps no funcionan',solution:'gap es soportado en flexbox desde 2020. Verifica compatibilidad del navegador.'}],
  ['Flexbox es para layouts unidimensionales','flex: 1 es shorthand de flex-grow: 1; flex-shrink: 1; flex-basis: 0%','gap reemplaza margin en hijos para espaciado'],
  ['css-grid','css-display','css-box-model'],
  [{q:'¿Flexbox o Grid?',a:'Flexbox para una dimensión (fila O columna). Grid para dos dimensiones (fila Y columna). Complementarios.'},{q:'¿Qué es flex: 1?',a:'Equivale a flex: 1 1 0%. El item crece para llenar espacio disponible, puede encogerse, base 0.'}]);

// ==========================================
// 16. CSS Grid
// ==========================================
add('css-grid','CSS Grid','Modelo de layout bidimensional para layouts complejos.',
  'CSS Grid es el sistema de layout más potente de CSS. Permite definir filas y columnas simultáneamente, colocar elementos en áreas específicas, y crear layouts complejos con facilidad. Es bidimensional (filas Y columnas).',
  '.contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}',
  [{flag:'display: grid',description:'Activa CSS Grid'},{flag:'grid-template-columns',description:'Define las columnas'},{flag:'grid-template-rows',description:'Define las filas'},{flag:'grid-area',description:'Nombra un área para posicionamiento'},{flag:'gap',description:'Espacio entre celdas'},{flag:'repeat()',description:'Repite patrones de columnas/filas'},{flag:'fr',description:'Unidad fraccional del espacio disponible'},{flag:'grid-auto-flow',description:'Cómo se colocan los items automáticamente'}],
  [{desc:'Grid básico 3 columnas',cmd:'.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}'},{desc:'Grid con áreas nombradas',cmd:'.layout {\n  display: grid;\n  grid-template-areas:\n    "header header header"\n    "sidebar content content"\n    "footer footer footer";\n  grid-template-columns: 250px 1fr 1fr;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n\n.header  { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.content { grid-area: content; }\n.footer  { grid-area: footer; }'},{desc:'Responsive sin media queries',cmd:'.grid-auto {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 20px;\n}'},{desc:'Grid con tamaños mixtos',cmd:'.grid {\n  display: grid;\n  grid-template-columns: 200px 1fr 200px;  /* sidebar-content-sidebar */\n  grid-template-rows: 60px 1fr 40px;\n  gap: 0;\n}'}],
  [{desc:'Grid con span',cmd:'.grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n}\n\n.hero {\n  grid-column: 1 / -1;  /* Todas las columnas */\n}\n\n.featured {\n  grid-column: span 2;  /* Ocupa 2 columnas */\n}'},{desc:'Grid align y justify',cmd:'.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n  align-items: center;     /* Eje cruzado */\n  justify-items: center;   /* Eje principal */\n}\n\n/* Para items individuales */\n.item-center {\n  align-self: center;\n  justify-self: center;\n}'}],
  [{error:'Grid items no se comportan como esperado',solution:'Verifica que el contenedor tenga display: grid y los hijos sean grid items directos.'},{error:'Gaps no aplican',solution:'gap funciona en grid y flex. Si no funciona, verifica la compatibilidad del navegador.'}],
  ['Grid es para layouts bidimensionales','repeat(auto-fit, minmax()) crea grids responsive automáticos','grid-template-areas facilita layouts complejos'],
  ['css-flexbox','css-display','css-responsive'],
  [{q:'¿Grid o Flexbox?',a:'Grid para layouts 2D (filas Y columnas). Flexbox para layouts 1D (una fila O una columna). Se pueden usar juntos.'},{q:'¿Qué es fr?',a:'Unidad fraccional. 1fr 2fr 1fr = 3 columnas donde la del medio es el doble de ancha.'}]);

// ==========================================
// 17. Typography
// ==========================================
add('css-typography','Typography','Propiedades de texto y tipografía en CSS.',
  'CSS ofrece control total sobre la tipografía: fuente, tamaño, peso, espaciado, alineación, transformaciones y más. Una buena tipografía es clave para la legibilidad y la estética de una página web.',
  'element {\n  font-family: "Fuente", sans-serif;\n  font-size: 16px;\n  font-weight: 400;\n  line-height: 1.5;\n  letter-spacing: 0.05em;\n}',
  [{flag:'font-family',description:'Familia tipográfica'},{flag:'font-size',description:'Tamaño del texto'},{flag:'font-weight',description:'Grosor: normal, bold, 100-900'},{flag:'line-height',description:'Altura de línea'},{flag:'letter-spacing',description:'Espacio entre letras'},{flag:'text-align',description:'Alineación del texto'},{flag:'text-decoration',description:'Decoración: underline, line-through'},{flag:'text-transform',description:'Transformación: uppercase, lowercase, capitalize'}],
  [{desc:'Tipografía base',cmd:':root {\n  --font-primary: "Inter", -apple-system, sans-serif;\n  --font-mono: "Fira Code", "Courier New", monospace;\n  --font-size-base: 16px;\n  --line-height-base: 1.6;\n}\n\nbody {\n  font-family: var(--font-primary);\n  font-size: var(--font-size-base);\n  line-height: var(--line-height-base);\n  color: #333;\n}'},{desc:'Escala tipográfica',cmd:':root {\n  --fs-sm: 0.875rem;   /* 14px */\n  --fs-base: 1rem;     /* 16px */\n  --fs-lg: 1.125rem;   /* 18px */\n  --fs-xl: 1.25rem;    /* 20px */\n  --fs-2xl: 1.5rem;    /* 24px */\n  --fs-3xl: 2rem;      /* 32px */\n  --fs-4xl: 2.5rem;    /* 40px */\n}\n\nh1 { font-size: var(--fs-4xl); font-weight: 700; }\nh2 { font-size: var(--fs-3xl); font-weight: 700; }\nh3 { font-size: var(--fs-2xl); font-weight: 600; }'},{desc:'Text properties',cmd:'h1 {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);\n}\n\n.enlace {\n  text-decoration: none;\n  border-bottom: 2px solid transparent;\n  transition: border-color 0.2s;\n}\n\n.enlace:hover {\n  border-bottom-color: currentColor;\n}'},{desc:'Font loading',cmd:'@font-face {\n  font-family: "MiFuente";\n  src: url("mifuente.woff2") format("woff2"),\n       url("mifuente.woff") format("woff");\n  font-weight: 400;\n  font-style: normal;\n  font-display: swap;\n}'}],
  [{desc:'Responsive typography',cmd:'html {\n  font-size: 16px;\n}\n\n@media (min-width: 768px) {\n  html { font-size: 18px; }\n}\n\n@media (min-width: 1200px) {\n  html { font-size: 20px; }\n}\n\n/* O con clamp() */\nh1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}'},{desc:'Text overflow',cmd:'.texto-largo {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.multiples-lineas {\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}'}],
  [{error:'Fuentes no disponibles',solution:'Usa font-family con fallbacks: "MiFuente", Arial, sans-serif. font-display: swap mejora carga.'},{error:'Texto ilegible',solution:'Tamaño mínimo 16px, contraste suficiente (4.5:1), line-height al menos 1.5.'}],
  ['Usa rem/em en vez de px para tipografía responsive','clamp() permite tipografía fluida sin media queries','Google Fonts: usa font-display: swap para evitar FOIT'],
  ['css-color','css-responsive','css-variables'],
  [{q:'¿px, rem o em para fuentes?',a:'rem es relativo al root, consistente. em es relativo al padre, útil para escalas. px es fijo. Prefiere rem.'}]);

// ==========================================
// 18. Colors
// ==========================================
add('css-color','Colors','Funciones y formatos de color en CSS.',
  'CSS soporta múltiples formatos de color: nombres, hex, RGB, HSL y las modernas funciones <code>rgb()</code>, <code>hsl()</code>, <code>oklch()</code>. Los colores con canal alfa permiten transparencia. Las variables CSS facilitan paletas consistentes.',
  'color: #ff5733;\ncolor: rgb(255, 87, 51);\ncolor: hsl(14, 100%, 60%);\ncolor: oklch(70% 0.15 30);',
  [{flag:'hex',description:'#RGB, #RRGGBB, #RRGGBBAA'},{flag:'rgb() / rgba()',description:'Rojo, verde, azul + opacidad'},{flag:'hsl() / hsla()',description:'Matiz, saturación, luminosidad + opacidad'},{flag:'oklch()',description:'Perceptualmente uniforme (moderno)'},{flag:'currentColor',description:'Hereda el color del padre'}],
  [{desc:'Formatos de color',cmd:'/* Hex */\n.rojo { color: #ff0000; }\n.rojo-corto { color: #f00; }\n\n/* RGB */\n.rojo-rgb { color: rgb(255, 0, 0); }\n\n/* HSL */\n.rojo-hsl { color: hsl(0, 100%, 50%); }\n\n/* Con opacidad */\n.rojo-trans { color: rgba(255, 0, 0, 0.5); }\n.rojo-trans2 { color: hsla(0, 100%, 50%, 0.5); }'},{desc:'Variables de color (paleta)',cmd:':root {\n  --color-primary: #007bff;\n  --color-primary-dark: #0056b3;\n  --color-secondary: #6c757d;\n  --color-success: #28a745;\n  --color-danger: #dc3545;\n  --color-warning: #ffc107;\n  --color-text: #333333;\n  --color-text-muted: #6c757d;\n  --color-bg: #ffffff;\n  --color-surface: #f8f9fa;\n}'},{desc:'Color con oklch (moderno)',cmd:':root {\n  --primary-oklch: oklch(65% 0.2 250);\n  --success-oklch: oklch(75% 0.15 145);\n}\n\n.btn-primary {\n  background: var(--primary-oklch);\n  color: oklch(100% 0 0);  /* blanco */\n}'},{desc:'Colores semánticos',cmd:':root {\n  --text-primary: #1a1a2e;\n  --text-secondary: #4a4a6a;\n  --text-muted: #888;\n  --bg-primary: #ffffff;\n  --bg-secondary: #f5f5f5;\n  --border-color: #e0e0e0;\n}\n\nbody {\n  color: var(--text-primary);\n  background: var(--bg-primary);\n}'}],
  [{desc:'currentColor heredado',cmd:'.icono {\n  color: #007bff;\n}\n\n.icono svg {\n  /* svg hereda el color del padre */\n  fill: currentColor;\n}\n\n.border-actual {\n  border: 2px solid currentColor;\n}'},{desc:'Gradientes de color',cmd:'.gradiente {\n  background: linear-gradient(\n    135deg,\n    hsl(210, 80%, 50%),\n    hsl(280, 80%, 50%)\n  );\n}'}],
  [{error:'Contraste insuficiente',solution:'WCAG requiere ratio 4.5:1 para texto normal y 3:1 para texto grande. Usa herramientas de contraste.'},{error:'Colores solo por posición',solution:'No uses solo color para transmitir información (ej: errores en rojo sin texto). Agrega iconos o texto.'}],
  ['HSL es más intuitivo para ajustar colores','oklch es perceptualmente uniforme (el futuro de CSS colors)','Siempre verifica contraste para accesibilidad'],
  ['css-background','css-variables','css-accessibility'],
  [{q:'¿HSL o hex?',a:'HSL es más intuitivo: hue (color), saturation (intensidad), lightness (claridad). hex es más compacto.'}]);

// ==========================================
// 19. Background
// ==========================================
add('css-background','Background','Propiedades de fondo de los elementos.',
  'Las propiedades de fondo (<code>background</code>) controlan el color, imagen, posición, tamaño y repetición del fondo de un elemento. Se pueden superponer múltiples fondos y crear efectos visuales complejos.',
  'element {\n  background: color imagen posición tamaño repetición;\n}',
  [{flag:'background-color',description:'Color de fondo'},{flag:'background-image',description:'Imagen de fondo'},{flag:'background-size',description:'Tamaño: cover, contain, auto'},{flag:'background-position',description:'Posición de la imagen'},{flag:'background-repeat',description:'Repetición: no-repeat, repeat-x, repeat-y'},{flag:'background-attachment',description:'Fijación: fixed, scroll, local'}],
  [{desc:'Color y gradiente',cmd:'.fondo-color {\n  background-color: #f0f0f0;\n}\n\n.fondo-gradiente {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n}'},{desc:'Imagen de fondo',cmd:'.hero {\n  background-image: url("hero.jpg");\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  min-height: 100vh;\n}'},{desc:'Background shorthand',cmd:'.fondo {\n  background: #fff url("pattern.png") center/cover no-repeat;\n}\n\n/* Equivalente a: */\n.fondo {\n  background-color: #fff;\n  background-image: url("pattern.png");\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n}'},{desc:'Background fixed (parallax)',cmd:'.parallax {\n  background-image: url("fondo.jpg");\n  background-attachment: fixed;\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n}'}],
  [{desc:'Múltiples fondos',cmd:'.multi-fondo {\n  background:\n    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),\n    url("imagen.jpg") center/cover no-repeat;\n}\n\n/* Overlay de gradiente sobre imagen */'},{desc:'Background size opciones',cmd:'.cover {\n  background-size: cover;  /* Cubre todo, puede recortar */\n}\n\n.contain {\n  background-size: contain;  /* Cabe sin recortar, puede tener huecos */\n}\n\n.custom {\n  background-size: 200px 100px;  /* Ancho Alto */\n}\n\n.percentage {\n  background-size: 50% auto;  /* Porcentaje */\n}'}],
  [{error:'Imagen de fondo no se ve',solution:'Verifica la ruta de la imagen, el tamaño y que el elemento tenga dimensiones.'},{error:'Background-size cover recorta',solution:'Ajusta background-position para controlar qué parte de la imagen se muestra.'}],
  ['background-size: cover para hero images','Múltiples fondos se apilan (primero encima)','background-attachment: fixed crea efecto parallax'],
  ['css-gradient','css-color','css-responsive'],
  [{q:'¿cover o contain?',a:'cover cubre todo el área (puede recortar). contain cabe completamente (puede dejar huecos). Para hero: cover.'}]);

// ==========================================
// 20. Gradients
// ==========================================
add('css-gradient','Gradients','Degradados lineales, radiales y cónicos.',
  'Los gradientes CSS crean transiciones suaves entre colores. Se usan como valores de background-image. Existen tres tipos: <code>linear-gradient()</code> (línea), <code>radial-gradient()</code> (círculo/elipse) y <code>conic-gradient()</code> (circular/angular).',
  'background: linear-gradient(dirección, color1, color2);\nbackground: radial-gradient(forma, color1, color2);\nbackground: conic-gradient(color1, color2);',
  [{flag:'linear-gradient()',description:'Degradado en línea recta'},{flag:'radial-gradient()',description:'Degradado circular o elíptico'},{flag:'conic-gradient()',description:'Degradado angular (como un reloj)'},{flag:'repeating-linear-gradient()',description:'Repite el patrón lineal'}],
  [{desc:'Linear gradient básico',cmd:'/* De arriba a abajo */\n.fondo1 {\n  background: linear-gradient(to bottom, #667eea, #764ba2);\n}\n\n/* Diagonal */\n.fondo2 {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n}\n\n/* Ángulo personalizado */\n.fondo3 {\n  background: linear-gradient(45deg, #ff6b6b, #ffa500);\n}'},{desc:'Múltiples colores y paradas',cmd:'.arcoiris {\n  background: linear-gradient(\n    to right,\n    #ff0000 0%,\n    #ff8800 16%,\n    #ffff00 33%,\n    #00ff00 50%,\n    #0088ff 66%,\n    #8800ff 83%,\n    #ff0088 100%\n  );\n}'},{desc:'Radial gradient',cmd:'/* Circular */\n.circulo {\n  background: radial-gradient(circle, #667eea, #764ba2);\n}\n\n/* Elipse */\n.elipse {\n  background: radial-gradient(ellipse at top, #667eea, #764ba2);\n}\n\n/* Con paradas */\n.gradiente {\n  background: radial-gradient(circle at center, #fff 0%, #667eea 50%, #764ba2 100%);\n}'},{desc:'Conic gradient',cmd:'/* Colores angulares */\n.reloj {\n  width: 200px;\n  height: 200px;\n  border-radius: 50%;\n  background: conic-gradient(\n    #ff0000 0deg,\n    #ffff00 90deg,\n    #00ff00 180deg,\n    #0000ff 270deg,\n    #ff0000 360deg\n  );\n}'}],
  [{desc:'Gradiente con transparencia',cmd:'.overlay {\n  background: linear-gradient(\n    to bottom,\n    rgba(0, 0, 0, 0) 0%,\n    rgba(0, 0, 0, 0.8) 100%\n  );\n}'},{desc:'Textos con gradiente',cmd:'.texto-gradiente {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  font-size: 3rem;\n  font-weight: bold;\n}'},{desc:'Bordes con gradiente',cmd:'.borde-gradiente {\n  border: 2px solid transparent;\n  background-image:\n    linear-gradient(white, white),\n    linear-gradient(135deg, #667eea, #764ba2);\n  background-origin: border-box;\n  background-clip: padding-box, border-box;\n}'}],
  [{error:'Gradiente muy sutil',solution:'Aumenta la diferencia entre colores o agrega paradas intermedias.'},{error:'Performance de gradientes complejos',solution:'Múltiples gradientes y conic-gradient son más costosos. Optimiza para mobile.'}],
  ['linear-gradient es el más usado','135deg crea un ángulo diagonal popular','Usa transparencia para overlays sobre imágenes'],
  ['css-background','css-text-shadow','css-color'],
  [{q:'¿Cómo hacer gradiente animado?',a:'Usa @keyframes para animar la background-position o los colores del gradiente.'}]);

// ==========================================
// 21. Text Shadow
// ==========================================
add('css-text-shadow','Text Shadow','Sombra de texto para efectos visuales.',
  'La propiedad <code>text-shadow</code> agrega sombra al texto. Acepta valores de desplazamiento horizontal, vertical, desenfoque y color. Se pueden apilar múltiples sombras para efectos complejos.',
  'text-shadow: offsetX offsetY blur color;',
  [{flag:'offsetX',description:'Desplazamiento horizontal (negativo = izquierda)'},{flag:'offsetY',description:'Desplazamiento vertical (negativo = arriba)'},{flag:'blur',description:'Desenfoque de la sombra (0 = nítida)'},{flag:'color',description:'Color de la sombra'}],
  [{desc:'Sombra básica',cmd:'h1 {\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);\n}'},{desc:'Sombra nítida (sin blur)',cmd:'.texto-nitido {\n  text-shadow: 1px 1px 0 #000;\n}'},{desc:'Sombra brillante (glow)',cmd:'.glow {\n  text-shadow:\n    0 0 10px rgba(102, 126, 234, 0.8),\n    0 0 20px rgba(102, 126, 234, 0.5),\n    0 0 40px rgba(102, 126, 234, 0.3);\n}'},{desc:'Sombra en texto sobre imagen',cmd:'.hero-text {\n  color: white;\n  text-shadow:\n    1px 1px 2px rgba(0, 0, 0, 0.8),\n    0 0 10px rgba(0, 0, 0, 0.5);\n}'}],
  [{desc:'Múltiples sombras',cmd:'h1 {\n  text-shadow:\n    1px 1px 0 #666,\n    2px 2px 0 #555,\n    3px 3px 0 #444,\n    4px 4px 0 #333;\n}\n\n/* Efecto 3D */'},{desc:'Sombra tipo neón',cmd:'.neon {\n  color: #fff;\n  text-shadow:\n    0 0 5px #fff,\n    0 0 10px #fff,\n    0 0 20px #0ff,\n    0 0 40px #0ff,\n    0 0 80px #0ff;\n}'}],
  [{error:'Sombra ilegible en fondos claros',solution:'Ajusta el color de la sombra según el fondo. Usa sombras más oscuras en fondos claros.'}],
  ['Múltiples sombras crean efectos profundas','La sombra se apila en orden (primera encima)','En sobre imagen oscura, usa sombra blanca o clara'],
  ['css-box-shadow','css-text-shadow','css-background'],
  [{q:'¿text-shadow o drop-shadow?',a:'text-shadow sombrea el texto. filter: drop-shadow() sombrea la forma visible del elemento.'}]);

// ==========================================
// 22. Box Shadow
// ==========================================
add('css-box-shadow','Box Shadow','Sombra de caja para profundidad y elevación.',
  'La propiedad <code>box-shadow</code> agrega sombras alrededor de un elemento. Acepta offset X/Y, blur, spread y color. Múltiples sombras apiladas crean efectos de elevación y profundidad realistas.',
  'box-shadow: offsetX offsetY blur spread color;\nbox-shadow: inset offsetX offsetY blur spread color;',
  [{flag:'offsetX',description:'Desplazamiento horizontal'},{flag:'offsetY',description:'Desplazamiento vertical'},{flag:'blur',description:'Desenfoque (mayor = más suave)'},{flag:'spread',description:'Expandir/contrar la sombra'},{flag:'color',description:'Color de la sombra'},{flag:'inset',description:'Sombra interna'}],
  [{desc:'Sombra básica',cmd:'.card {\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}'},{desc:'Sombra con elevación (Material Design)',cmd:'.elevation-1 { box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24); }\n.elevation-2 { box-shadow: 0 3px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12); }\n.elevation-3 { box-shadow: 0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10); }\n.elevation-4 { box-shadow: 0 15px 25px rgba(0,0,0,0.15), 0 5px 10px rgba(0,0,0,0.05); }'},{desc:'Sombra inset (interna)',cmd:'.input-sombra {\n  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);\n  border: 1px solid #ccc;\n}'},{desc:'Sombra en hover',cmd:'.card {\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n  transition: box-shadow 0.3s ease;\n}\n\n.card:hover {\n  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);\n}'}],
  [{desc:'Sombra sin spread',cmd:'.sombra-sutil {\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}'},{desc:'Múltiples sombras',cmd:'.sombra-compleja {\n  box-shadow:\n    0 1px 1px rgba(0,0,0,0.08),\n    0 2px 2px rgba(0,0,0,0.08),\n    0 4px 4px rgba(0,0,0,0.08),\n    0 8px 8px rgba(0,0,0,0.08);\n}'},{desc:'Sombra con outline alternativa',cmd:'.focus-ring {\n  outline: none;\n}\n\n.focus-ring:focus-visible {\n  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.5);\n}'}],
  [{error:'Sombra afecta layout',solution:'box-shadow no afecta el layout (a diferencia de border). Pero sí afecta visualmente.'},{error:'Sombra muy pronunciada',solution:'Usa sombras sutiles: valores bajos de blur y colores con poca opacidad.'}],
  ['Sombra sutil es mejor que sombra fuerte','hover con sombra más grande crea sensación de elevación','box-shadow no afecta el layout (a diferencia de border)'],
  ['css-border','css-text-shadow','css-transitions'],
  [{q:'¿box-shadow o border?',a:'border ocupa espacio y afecta layout. box-shadow es decorativa y no afecta el layout.'}]);

// ==========================================
// 23. Transitions
// ==========================================
add('css-transitions','Transitions','Transiciones suaves entre estados de un elemento.',
  'Las transiciones CSS animan la cambio de una propiedad de un valor a otro durante un período de tiempo. Son ideales para hover effects, cambios de estado y microinteracciones. No funcionan con display: none.',
  'element {\n  transition: propiedad duración timing-function delay;\n}',
  [{flag:'transition-property',description:'Propiedad a animar (o all)'},{flag:'transition-duration',description:'Duración de la transición (0.3s típico)'},{flag:'transition-timing-function',description:'Curva de velocidad: ease, linear, ease-in-out'},{flag:'transition-delay',description:'Retraso antes de iniciar'}],
  [{desc:'Transición básica',cmd:'.boton {\n  background: #007bff;\n  transition: background 0.3s ease;\n}\n\n.boton:hover {\n  background: #0056b3;\n}'},{desc:'Transición shorthand',cmd:'.card {\n  transform: translateY(0);\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n\n.card:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 8px 16px rgba(0,0,0,0.15);\n}'},{desc:'Múltiples propiedades',cmd:'.elemento {\n  transition:\n    color 0.3s ease,\n    background-color 0.3s ease,\n    transform 0.2s ease,\n    opacity 0.5s ease;\n}'},{desc:'Timing functions',cmd:'.ease { transition-timing-function: ease; }\n.linear { transition-timing-function: linear; }\n.ease-in { transition-timing-function: ease-in; }\n.ease-out { transition-timing-function: ease-out; }\n.ease-in-out { transition-timing-function: ease-in-out; }\n\n/* Cubic bezier personalizado */\n.custom {\n  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}'}],
  [{desc:'Transición con delay',cmd:'.boton {\n  transition: background 0.3s ease 0.1s;  /* 100ms delay */\n}'},{desc:'Transiciones suaves (all)',cmd:'.suave {\n  transition: all 0.3s ease;\n}\n\n/* Mejor: especificar propiedades */\n.optimizado {\n  transition: transform 0.3s ease, opacity 0.3s ease;\n}'}],
  [{error:'Transición con display: none',solution:'display no se puede transicionar. Usa opacity + visibility + pointer-events para ocultar con animación.'},{error:'Transiciones demasiado largas',solution:'0.2s-0.3s es ideal para microinteracciones. Más de 0.5s se siente lento.'}],
  ['Transiciones de 0.2s-0.3s son ideales para interacciones','Evita transition: all (puede causar problemas de performance)','Combina con :hover, :focus y :active para interacciones'],
  ['css-animations','css-transforms','css-display'],
  [{q:'¿transition o animation?',a:'Transiciones van de estado A a B. Animaciones (@keyframes) pueden tener múltiples pasos e iterar infinitamente.'}]);

// ==========================================
// 24. Animations
// ==========================================
add('css-animations','Animations','Animaciones con @keyframes para movimientos complejos.',
  'Las animaciones CSS usan <code>@keyframes</code> para definir secuencias de estilos que se reproducen automáticamente. A diferencia de las transiciones, pueden tener múltiples pasos, iterar infinitamente y comenzar sin cambio de estado.',
  '@keyframes nombre-animacion {\n  from { propiedad: valor; }\n  to { propiedad: valor; }\n}\n\nelement {\n  animation: nombre-animacion duración;\n}',
  [{flag:'animation-name',description:'Nombre de los @keyframes'},{flag:'animation-duration',description:'Duración de una iteración'},{flag:'animation-iteration-count',description:'Número de repeticiones (infinite)'},{flag:'animation-timing-function',description:'Curva de velocidad'},{flag:'animation-direction',description:'Dirección: normal, reverse, alternate'},{flag:'animation-fill-mode',description:'Estado antes/después: forwards, both'},{flag:'animation-delay',description:'Retraso antes de iniciar'}],
  [{desc:'@keyframes básico',cmd:'@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.animacion {\n  animation: fadeIn 0.5s ease-out;\n}'},{desc:'Animación infinita',cmd:'@keyframes spin {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n\n.spinner {\n  animation: spin 1s linear infinite;\n}'},{desc:'Animación con múltiples pasos',cmd:'@keyframes colorCycle {\n  0% { background: #ff0000; }\n  33% { background: #00ff00; }\n  66% { background: #0000ff; }\n  100% { background: #ff0000; }\n}\n\n.colores {\n  animation: colorCycle 3s ease infinite;\n}'},{desc:'Animación con fill-mode',cmd:'.aparecer {\n  animation: fadeIn 0.5s ease-out forwards;\n  opacity: 0;  /* Estado inicial */\n}\n\n/* forwards: mantiene el estado final */\n/* both: aplica initial + mantiene final */'}],
  [{desc:'Animación de entrada',cmd:'@keyframes slideInLeft {\n  from {\n    transform: translateX(-100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n\n.slide-in {\n  animation: slideInLeft 0.5s ease-out;'},{desc:'Animación de pulso',cmd:'@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}\n\n.pulsar {\n  animation: pulse 2s ease infinite;\n}'}],
  [{error:'Animación consume CPU',solution:'limita animaciones a transform y opacity (GPU accelerated). Evita animar width, height, top, left.'},{error:'Animación en prefers-reduced-motion',solution:'@media (prefers-reduced-motion: reduce) { animation: none; } para accesibilidad.'}],
  ['Usa transform y opacity para animaciones performantes','@media (prefers-reduced-motion) es obligatorio para accesibilidad','animation-fill-mode: forwards mantiene el estado final'],
  ['css-transitions','css-transforms','css-accessibility'],
  [{q:'¿@keyframes from-to o porcentajes?',a:'from/to = 0%/100%. Porcentajes para pasos intermedios. Usa porcentajes para control total.'}]);

// ==========================================
// 25. Transforms
// ==========================================
add('css-transforms','Transforms','Transformaciones 2D y 3D de elementos.',
  'Las transformaciones CSS (<code>transform</code>) permiten rotar, escalar, inclinar y mover elementos sin afectar el flujo del documento. Son GPU-accelerated y ideales para animaciones.',
  'element {\n  transform: rotate() scale() translate() skew();\n}',
  [{flag:'rotate()',description:'Rotación: rotate(45deg)'},{flag:'scale()',description:'Escala: scale(1.5) o scale(2, 1)'},{flag:'translate()',description:'Movimiento: translate(50px, 20px)'},{flag:'skew()',description:'Inclinación: skew(10deg, 5deg)'},{flag:'matrix()',description:'Combinación matemática de todas las transformaciones'}],
  [{desc:'Transformaciones básicas',cmd:'.rotar { transform: rotate(45deg); }\n.escalar { transform: scale(1.5); }\n.mover { transform: translate(50px, 20px); }\n.inclinar { transform: skew(10deg, 5deg); }'},{desc:'Múltiples transformaciones',cmd:'.multi {\n  transform:\n    translate(50px, 50px)\n    rotate(45deg)\n    scale(1.2);\n}'},{desc:'Transform origin',cmd:'.elemento {\n  transform-origin: center center;  /* por defecto */\n  transform-origin: top left;\n  transform-origin: 50% 50%;\n  transform: rotate(45deg);\n}'},{desc:'Hover con transform',cmd:'.card {\n  transition: transform 0.3s ease;\n}\n\n.card:hover {\n  transform: translateY(-5px);\n}'},{desc:'Centrar con transform',cmd:'.centrado {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}'}],
  [{desc:'Scale en hover',cmd:'.boton {\n  transition: transform 0.2s ease;\n}\n\n.boton:hover {\n  transform: scale(1.05);\n}\n\n.boton:active {\n  transform: scale(0.95);\n}'},{desc:'Transformaciones 3D',cmd:'.card-3d {\n  transform-style: preserve-3d;\n  perspective: 1000px;\n}\n\n.card-3d:hover {\n  transform: rotateY(15deg) rotateX(5deg);\n}'}],
  [{error:'Transform no afecta layout',solution:'transform es decorativo. El espacio que ocupa no cambia. Usa margin/top/left para layout.'},{error:'Origen de transformación inesperado',solution:'transform-origin determina el punto de rotación. Por defecto es center center.'}],
  ['transform es GPU-accelerated, ideal para animaciones','No afecta el layout del documento','translate(-50%, -50%) es la forma más común de centrar'],
  ['css-transitions','css-animations','css-position'],
  [{q:'¿transform: translate o top/left?',a:'translate es GPU-accelerated y no causa reflow. top/left causan reflow. Prefiere transform para animaciones.'}]);

// ==========================================
// 26. Media Queries
// ==========================================
add('css-media-queries','Media Queries','Reglas condicionales según dispositivo o contexto.',
  'Las media queries permiten aplicar estilos solo cuando se cumplen condiciones: ancho del viewport, orientación, resolución, preferencias del usuario, etc. Son la base del diseño responsivo.',
  '@media (condición) {\n  selector {\n    propiedad: valor;\n  }\n}',
  [{flag:'max-width',description:'Ancho máximo del viewport'},{flag:'min-width',description:'Ancho mínimo del viewport'},{flag:'orientation',description:'Orientación: portrait, landscape'},{flag:'prefers-color-scheme',description:'Tema del sistema: light, dark'},{flag:'prefers-reduced-motion',description:'Reduce motion: reduce, no-preference'},{flag:'print',description:'Estilos para impresión'}],
  [{desc:'Breakpoint móvil-first',cmd:'/* Base: móvil */\n.container {\n  padding: 1rem;\n}\n\n/* Tablet */\n@media (min-width: 768px) {\n  .container {\n    padding: 2rem;\n  }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .container {\n    max-width: 1200px;\n    margin: 0 auto;\n  }\n}'},{desc:'Dark mode',cmd:'@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #1a1a2e;\n    --text: #e0e0e0;\n    --surface: #16213e;\n  }\n}\n\n@media (prefers-color-scheme: light) {\n  :root {\n    --bg: #ffffff;\n    --text: #333333;\n    --surface: #f5f5f5;\n  }\n}'},{desc:'Orientación',cmd:'@media (orientation: portrait) {\n  .layout {\n    flex-direction: column;\n  }\n}\n\n@media (orientation: landscape) {\n  .layout {\n    flex-direction: row;\n  }\n}'},{desc:'Print styles',cmd:'@media print {\n  nav, footer, .no-print {\n    display: none;\n  }\n\n  body {\n    font-size: 12pt;\n    color: black;\n    background: white;\n  }\n\n  a[href]::after {\n    content: " (" attr(href) ")";\n    font-size: 0.8em;\n  }\n}'}],
  [{desc:'Reduced motion',cmd:'@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}'},{desc:'Responsive images',cmd:'img {\n  max-width: 100%;\n  height: auto;\n}\n\n@media (min-width: 768px) {\n  .hero img {\n    max-height: 500px;\n    object-fit: cover;\n  }\n}'}],
  [{error:'Media queries no funcionan',solution:'Verifica que el meta viewport esté en el head. Asegúrate de que los breakpoints sean correctos.'},{error:'Mobile-first no funciona',solution:'Estilos base = móvil. Usa min-width para tablets/desktop. No max-width para mobile-first.'}],
  ['Mobile-first: usa min-width, no max-width','Siempre incluye meta viewport','@media (prefers-reduced-motion: reduce) es obligatorio para accesibilidad'],
  ['css-responsive','css-display','css-accessibility'],
  [{q:'¿Mobile-first o desktop-first?',a:'Mobile-first (min-width) es la práctica recomendada: base para móvil, escala hacia arriba. Más mantenible.'}]);

// ==========================================
// 27. CSS Variables
// ==========================================
add('css-variables','CSS Variables','Variables personalizadas para valores reutilizables.',
  'Las variables CSS (custom properties) permiten definir valores reutilizables con <code>--nombre</code> y acceder con <code>var(--nombre)</code>. Se definen típicamente en <code>:root</code> y se heredan. Son fundamentales para temas y diseño mantenible.',
  ':root {\n  --nombre-variante: valor;\n}\n\nelement {\n  propiedad: var(--nombre-variante);\n}',
  [{flag:'--nombre',description:'Define una variable CSS'},{flag:'var(--nombre)',description:'Usa el valor de la variable'},{flag:'var(--nombre, fallback)',description:'Valor por defecto si no existe'},{flag:':root',description:'Donde se definen las variables globales'}],
  [{desc:'Variables básicas',cmd:':root {\n  --color-primary: #007bff;\n  --spacing: 16px;\n  --radius: 8px;\n  --font-main: "Inter", sans-serif;\n}\n\n.boton {\n  background: var(--color-primary);\n  padding: var(--spacing);\n  border-radius: var(--radius);\n  font-family: var(--font-main);\n}'},{desc:'Variables con fallback',cmd:'.elemento {\n  color: var(--color-text, #333);\n  background: var(--color-bg, white);\n  font-size: var(--font-size, 16px);\n}'},{desc:'Variables con valores calculados',cmd:':root {\n  --spacing-xs: 4px;\n  --spacing-sm: 8px;\n  --spacing-md: 16px;\n  --spacing-lg: 32px;\n  --spacing-xl: 64px;\n}\n\n.card {\n  padding: var(--spacing-lg);\n  margin-bottom: var(--spacing-md);\n}'},{desc:'Temas con variables',cmd:':root {\n  --bg: #ffffff;\n  --text: #333333;\n  --primary: #007bff;\n}\n\n[data-theme="dark"] {\n  --bg: #1a1a2e;\n  --text: #e0e0e0;\n  --primary: #667eea;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n}'}],
  [{desc:'Variables scoped',cmd:'.card {\n  --card-padding: 1.5rem;\n  --card-bg: white;\n  padding: var(--card-padding);\n  background: var(--card-bg);\n}\n\n.card-dark {\n  --card-bg: #1a1a2e;\n}'},{desc:'Variables con calc()',cmd:':root {\n  --base: 16px;\n  --spacing: 1rem;\n}\n\n.header {\n  height: calc(var(--base) * 4);  /* 64px */\n  padding: var(--spacing);\n}'}],
  [{error:'Variable no funciona',solution:'Verifica que esté definida en :root o en un padre. Las variables se heredan, no saltan.'},{error:'var() con propiedades que no aceptan',solution:'No todas las propiedades aceptan var(). Algunas como display: none no funcionan con variables.'}],
  ['Define variables en :root para uso global','Las variables se heredan como cualquier propiedad CSS','Son excelentes para temas dark/light'],
  ['css-variables','css-color','css-responsive'],
  [{q:'¿CSS variables o preprocessadores?',a:'CSS variables funcionan en el navegador sin compilación. Sass/Less variables se compilan. CSS variables son más flexibles (pueden cambiar en runtime).'},{q:'¿Cómo cambiar tema con JS?',a:'document.documentElement.setAttribute("data-theme", "dark") o modifica las variables directamente.'}]);

// ==========================================
// 28. Units
// ==========================================
add('css-units','Units (px, rem, em, %)','Unidades de medida para propiedades CSS.',
  'CSS ofrece múltiples unidades de medida: <code>px</code> (fijas), <code>rem</code> (relativas al root), <code>em</code> (relativas al padre), <code>%</code> (porcentaje del padre), <code>vh/vw</code> (viewport), <code>clamp()</code> (valor fluido). Elegir la unidad correcta es clave para diseños responsivos.',
  'width: 100px;\nfont-size: 1.5rem;\nline-height: 1.5em;\nwidth: 50%;\nheight: 100vh;',
  [{flag:'px',description:'Píxeles absolutos (no escalan)'},{flag:'rem',description:'Relativo al root (html font-size)'},{flag:'em',description:'Relativo al font-size del padre'},{flag:'%',description:'Porcentaje del padre'},{flag:'vw / vh',description:'1% del viewport width/height'},{flag:'vmin / vmax',description:'1% del menor/mayor lado del viewport'},{flag:'ch',description:'Ancho del carácter "0"'},{flag:'clamp()',description:'Valor fluido entre min, preferred, max'}],
  [{desc:'px vs rem',cmd:'/* px: fijo, no escala */\n.fijo { font-size: 16px; }\n\n/* rem: escala con el root */\n.escala { font-size: 1rem; }\n\n/* Si html { font-size: 20px } */\n/* 1rem = 20px, 1.5rem = 30px */'},{desc:'em para espaciado',cmd:'.card {\n  padding: 1.5em;      /* Relativo al font-size del card */\n  margin-bottom: 1em;   /* Se adapta al tamaño de texto */\n}\n\n/* ventaja: si cambias font-size, el espaciado escala proporcionalmente */'},{desc:'Viewport units',cmd:'.hero {\n  height: 100vh;           /* Altura completa del viewport */\n  width: 100vw;            /* Ancho completo */\n}\n\n.full-screen {\n  width: 100vmin;          /* Cuadrado que cabe en el viewport */\n  height: 100vmin;\n}'},{desc:'clamp() para tipografía fluida',cmd:'h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n  /* mínimo: 1.5rem, preferido: 4vw, máximo: 3rem */\n}\n\n.container {\n  width: clamp(300px, 80%, 1200px);\n  margin: 0 auto;\n}'}],
  [{desc:'Unidades para diferentes contextos',cmd:'/* Font-size: rem */\nbody { font-size: 16px; }\nh1 { font-size: 2rem; }\n\n/* Espaciado: rem o em */\np { margin-bottom: 1em; }\n\n/* Layout: % o fr */\n.sidebar { width: 25%; }\n.main { flex: 1; }\n\n/* Alturas de viewport */\n.hero { height: 100vh; }'},{desc:'Responsive widths',cmd:'.container {\n  width: min(90%, 1200px);\n  margin: 0 auto;\n}\n\n/* Encaja en el viewport sin overflow */\n.elemento {\n  width: min(100%, 500px);\n  padding: max(1rem, 3vw);\n}'}],
  [{error:'Em en cascade em',solution:'em es relativo al padre, así que en cascada puede crecer exponencialmente. Usa rem para consistencia.'},{error:'100vh en móviles',solution:'100vh incluye la barra de direcciones en iOS. Usa 100dvh (dynamic viewport height) en su lugar.'}],
  ['rem para tipografía, % o fr para layout','clamp() crea tipografía fluida sin media queries','100dvh reemplaza a 100vh en dispositivos móviles modernos'],
  ['css-responsive','css-box-model','css-typography'],
  [{q:'¿rem o em?',a:'rem = relativo al root (consistente). em = relativo al padre (se hereda). Para font-size usa rem. Para espaciado puede ser em.'},{q:'¿Qué es clamp()?',a:'clamp(min, preferred, max). El navegador elige el preferred si cabe, si no usa min o max. Ej: font-size: clamp(1rem, 2vw, 2rem).' }]);

// ==========================================
// 29. Responsive Design
// ==========================================
add('css-responsive','Responsive Design','Diseño adaptable a diferentes tamaños de pantalla.',
  'El diseño responsivo asegura que una página se vea bien en todos los dispositivos: móviles, tablets y escritorio. Usa media queries, unidades relativas, flexbox/grid y técnicas modernas como container queries.',
  '/* Mobile-first */\n@media (min-width: 768px) { /* Tablet */ }\n@media (min-width: 1024px) { /* Desktop */ }',
  [{flag:'meta viewport',description:'Obligatorio para responsive: width=device-width'},{flag:'Media queries',description:'Aplicar estilos según el viewport'},{flag:'Unidades relativas',description:'rem, %, vw para escalar'},{flag:'Flexbox / Grid',description:'Layouts que se adaptan automáticamente'}],
  [{desc:'Layout responsivo con Grid',cmd:'.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 20px;\n  padding: 1rem;\n}'},{desc:'Sidebar responsive',cmd:'.layout {\n  display: flex;\n  flex-direction: column;\n}\n\n@media (min-width: 768px) {\n  .layout {\n    flex-direction: row;\n  }\n  .sidebar {\n    flex: 0 0 250px;\n  }\n  .content {\n    flex: 1;\n  }\n}'},{desc:'Breakpoints comunes',cmd:'/* Mobile: < 640px */\n/* Tablet: 640px - 1024px */\n/* Desktop: > 1024px */\n\n@media (min-width: 640px) { /* sm */ }\n@media (min-width: 768px) { /* md */ }\n@media (min-width: 1024px) { /* lg */ }\n@media (min-width: 1280px) { /* xl */ }'},{desc:'Imágenes responsive',cmd:'img {\n  max-width: 100%;\n  height: auto;\n}\n\n/* Con object-fit */\n.foto-cover {\n  width: 100%;\n  height: 300px;\n  object-fit: cover;\n}'},{desc:'Container queries (moderno)',cmd:'.card-container {\n  container-type: inline-size;\n}\n\n@container (min-width: 400px) {\n  .card {\n    display: flex;\n  }\n}\n\n@container (min-width: 700px) {\n  .card {\n    flex-direction: row;\n  }\n}'}],
  [{desc:'Textos responsive',cmd:'h1 {\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}\n\n.container {\n  width: min(90%, 1200px);\n  margin: 0 auto;\n  padding: clamp(1rem, 3vw, 2rem);\n}'},{desc:'Touch targets',cmd:'/* Mínimo 44x44px para touch */\n.boton {\n  min-height: 44px;\n  min-width: 44px;\n  padding: 12px 24px;\n}'},{desc:'Ocultar contenido en móvil',cmd:'.solo-desktop {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .solo-desktop {\n    display: block;\n  }\n  .solo-mobile {\n    display: none;\n  }\n}'}],
  [{error:'No usar meta viewport',solution:'Siempre incluye <meta name="viewport" content="width=device-width, initial-scale=1.0">.'},{error:'Medidas fijas en px',solution:'Usa rem, % o vw para que los elementos escalen con el viewport.'}],
  ['Siempre mobile-first con min-width','Usa clamp() para tipografía y espaciado fluido','Touch targets mínimo 44x44px para accesibilidad'],
  ['css-media-queries','css-flexbox','css-grid'],
  [{q:'¿Cuántos breakpoints?',a:'No hay número mágico. Diseña según el contenido, no los dispositivos. 3-4 breakpoints son suficientes para la mayoría.'}]);

// ==========================================
// 30. CSS Reset / Normalize
// ==========================================
add('css-reset','CSS Reset / Normalize','Resetea estilos del navegador para consistencia.',
  'Los navegadores tienen estilos por defecto inconsistentes. Un <strong>CSS Reset</strong> elimina todos los estilos, mientras que <strong>Normalize</strong> los hace consistentes. Ambos son esenciales para un proyecto limpio y predecible.',
  '/* Reset */\n* { margin: 0; padding: 0; box-sizing: border-box; }\n\n/* Normalize */\nbody { line-height: 1.5; -webkit-font-smoothing: antialiased; }',
  [{flag:'Reset',description:'Elimina todos los estilos del navegador'},{flag:'Normalize',description:'Hace los estilos consistentes entre navegadores'},{flag:'box-sizing: border-box',description:'Incluye padding y border en el width'},{flag:'prefers-reduced-motion',description:'Respeta preferencias de accesibilidad'}],
  [{desc:'CSS Reset mínimo',cmd:'*,\n*::before,\n*::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  min-height: 100vh;\n  line-height: 1.5;\n}\n\nimg {\n  display: block;\n  max-width: 100%;\n}'},{desc:'Reset más completo',cmd:'*,\n*::before,\n*::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nhtml {\n  -moz-text-size-adjust: none;\n  -webkit-text-size-adjust: none;\n  text-size-adjust: none;\n}\n\nbody {\n  min-height: 100vh;\n  line-height: 1.5;\n}\n\nh1, h2, h3, h4, h5, h6 {\n  overflow-wrap: break-word;\n}\n\np {\n  overflow-wrap: break-word;\n}\n\nimg, picture, video, canvas, svg {\n  display: block;\n  max-width: 100%;\n}\n\ninput, button, textarea, select {\n  font: inherit;\n}'},{desc:'Variables base y reset',cmd:':root {\n  --font-system: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;\n  --color-text: #1a1a2e;\n  --color-bg: #ffffff;\n  --max-width: 1200px;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  font-family: var(--font-system);\n  color: var(--color-text);\n  background: var(--color-bg);\n  line-height: 1.6;\n}'},{desc:'Reduced motion reset',cmd:'@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}'}],
  [{desc:'List styles reset',cmd:'ul, ol {\n  list-style: none;\n}\n\n/* O mantener viñetas: */\nul {\n  list-style: disc;\n  padding-left: 1.5rem;\n}'},{desc:'Links reset',cmd:'a {\n  color: inherit;\n  text-decoration: none;\n}\n\na:hover {\n  text-decoration: underline;\n}'},{desc:'Tabla reset',cmd:'table {\n  border-collapse: collapse;\n  border-spacing: 0;\n}\n\ntd, th {\n  padding: 0;\n  text-align: left;\n}'}],
  [{error:'Reset demasiado agresivo',solution:'Un reset completo rompe estilos útiles. Considera normalize o un reset parcial.'},{error:'Olvidar box-sizing',solution:'box-sizing: border-box es esencial. Inclúyelo siempre en tu reset.'}],
  ['Siempre usa un reset o normalize al inicio del proyecto','box-sizing: border-box es obligatorio','Incluye prefers-reduced-motion en tu reset por accesibilidad'],
  ['css-box-model','css-variables','css-accessibility'],
  [{q:'¿Reset o Normalize?',a:'Reset elimina estilos. Normalize los hace consistentes. Muchos proyectos usan una combinación de ambos.'},{q:'¿Cuál es el reset mínimo?',a:'box-sizing: border-box + margin:0 + padding:0 + line-height:1.5 + img{display:block; max-width:100%}.'}]);


// ==========================================
// Write JSON file
// ==========================================
fs.writeFileSync('C:/Users/Admon/Desktop/technology_stack/data/cheatsheets/css.json', JSON.stringify(data, null, 2));
console.log('Written ' + Object.keys(data).length + ' CSS cheatsheet entries');
