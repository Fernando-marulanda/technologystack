/** api-mock-generator.js */
export function init() {
  const FIELD_TYPES = [
    { value: 'name', label: 'Nombre' },
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Teléfono' },
    { value: 'address', label: 'Dirección' },
    { value: 'number', label: 'Número' },
    { value: 'boolean', label: 'Booleano' },
    { value: 'date', label: 'Fecha' },
    { value: 'lorem', label: 'Lorem Ipsum' },
    { value: 'uuid', label: 'UUID' },
    { value: 'url', label: 'URL' },
    { value: 'company', label: 'Empresa' },
    { value: 'jobTitle', label: 'Cargo' },
    { value: 'color', label: 'Color' },
    { value: 'word', label: 'Palabra' },
    { value: 'sentence', label: 'Oración' }
  ];

  const FIRST_NAMES = ['María','Juan','Pedro','Ana','Luis','Carmen','Carlos','Laura','Miguel','Sofía','Diego','Valentina','Andrés','Camila','Roberto','Isabella','Fernando','Lucía','José','Elena','Martín','Paula','Ricardo','Marta','Alejandro','Gabriela','Francisco','Daniela','Antonio','Carolina'];
  const LAST_NAMES = ['García','López','Martínez','González','Rodríguez','Fernández','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Cruz','Morales','Reyes','Ortiz','Gutiérrez','Chávez','Ruiz','Vargas','Castillo','Jiménez','Moreno','Romero','Herrera','Medina','Aguilar','Vega'];
  const STREET_TYPES = ['Calle','Avenida','Boulevard','Carrera','Diagonal','Transversal'];
  const STREET_NAMES = ['Sierra','Sol','Luna','Mar','Río','Bosque','Jardín','Parque','Plaza','Arena','Piedra','Flor','Estrella','Monte','Valle'];
  const CITIES = ['Ciudad de México','Bogotá','Lima','Buenos Aires','Santiago','Madrid','Barcelona','Bogotá','Medellín','Guadalajara','Monterrey','Quito','Caracas','La Paz','Asunción','San José','Panamá','Santo Domingo','Habana','Montevideo'];
  const COMPANIES = ['TechCorp','InnoSoft','DataFlow','CloudNine','PixelPerfect','CodeLab','NetStar','DevHub','ByteSize','CyberLink','AgileWorks','SmartSys','QuantumLeap','BrightPath','FutureTech','DeepMind','OpenAI','MetaLab','AlphaWave','OmegaTech'];
  const JOB_TITLES = ['Desarrollador Frontend','Desarrollador Backend','Ingeniero DevOps','Diseñador UX','Product Manager','Data Scientist','Arquitecto de Software','QA Engineer','Scrum Master','Tech Lead','CTO','DevRel','Site Reliability Engineer','Security Analyst','Cloud Architect'];
  const WORDS = ['sistema','aplicación','desarrollo','plataforma','tecnología','innovación','solución','algoritmo','framework','biblioteca','base datos','interfaz','protocolo','servidor','cliente','terminal','función','variable','método','clase','módulo','paquete','repositorio','deploy','testing','agile','scrum','pipeline','container','microservicio'];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">API Mock Generator</h1>
      <p>Genera datos mock realistas para APIs de prueba.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="flex justify-between items-center mb-4">
        <label class="form-label mb-0">Esquema de campos</label>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-outline" onclick="addMockField()">+ Campo</button>
          <button class="btn btn-sm btn-outline" onclick="clearFields()">Limpiar</button>
        </div>
      </div>
      <div id="mock-fields"></div>
      <div class="grid gap-4 mt-4" style="grid-template-columns:200px auto;">
        <div class="form-group mb-0">
          <label class="form-label">Registros a generar</label>
          <select id="mock-count" class="form-control">
            <option value="1">1</option><option value="5" selected>5</option>
            <option value="10">10</option><option value="25">25</option>
            <option value="50">50</option><option value="100">100</option>
          </select>
        </div>
        <div class="flex items-end">
          <button class="btn btn-primary" onclick="generateMockData()">Generar Datos</button>
        </div>
      </div>
      <div id="mock-output" class="mt-6" style="display:none;">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Resultado JSON</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="copyMockData()">Copiar</button>
            <button class="btn btn-sm btn-outline" onclick="downloadMockData()">Descargar</button>
          </div>
        </div>
        <pre id="mock-json" class="code-block-pre" style="font-size:12px;max-height:400px;overflow:auto;"></pre>
      </div>
    </div>`;

  function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rndInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function padZ(n) { return n.toString().padStart(2, '0'); }

  function generateValue(type) {
    const firstName = rnd(FIRST_NAMES);
    const lastName = rnd(LAST_NAMES);
    const num = rndInt(1, 9999);

    switch (type) {
      case 'name': return `${firstName} ${lastName}`;
      case 'email': return `${firstName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.${lastName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}${rndInt(1,99)}@ejemplo.com`;
      case 'phone': return `+${rndInt(1,99)} ${rndInt(100,999)}-${rndInt(1000,9999)}`;
      case 'address': return `${rnd(STREET_TYPES)} ${rnd(STREET_NAMES)} ${num}, ${rnd(CITIES)}`;
      case 'number': return rndInt(1, 10000);
      case 'boolean': return Math.random() > 0.5;
      case 'date': {
        const d = new Date(rndInt(2020, 2026), rndInt(0, 11), rndInt(1, 28));
        return d.toISOString().split('T')[0];
      }
      case 'lorem': {
        const count = rndInt(5, 20);
        const arr = [];
        for (let i = 0; i < count; i++) arr.push(rnd(WORDS));
        return arr.join(' ');
      }
      case 'uuid': {
        const hex = '0123456789abcdef';
        const s = (n) => { let r = ''; for (let i = 0; i < n; i++) r += hex[rndInt(0, 15)]; return r; };
        return `${s(8)}-${s(4)}-4${s(3)}-${['8','9','a','b'][rndInt(0,3)]}${s(3)}-${s(12)}`;
      }
      case 'url': return `https://www.ejemplo.com/${firstName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}-${lastName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;
      case 'company': return rnd(COMPANIES);
      case 'jobTitle': return rnd(JOB_TITLES);
      case 'color': return `#${rndInt(0,0xFFFFFF).toString(16).padStart(6,'0')}`;
      case 'word': return rnd(WORDS);
      case 'sentence': {
        const count = rndInt(6, 15);
        const arr = [];
        for (let i = 0; i < count; i++) arr.push(rnd(WORDS));
        return arr[0].charAt(0).toUpperCase() + arr.slice(0).join(' ') + '.';
      }
      default: return null;
    }
  }

  window.addMockField = function (fieldName, fieldType) {
    const container = document.getElementById('mock-fields');
    const typeOptions = FIELD_TYPES.map(t =>
      `<option value="${t.value}" ${t.value === fieldType ? 'selected' : ''}>${t.label}</option>`
    ).join('');
    const row = document.createElement('div');
    row.className = 'flex gap-2 mb-2 items-center';
    row.innerHTML = `
      <input class="form-control mock-field-name" placeholder="nombre_campo" value="${fieldName || ''}" style="flex:1;font-size:13px;">
      <select class="form-control mock-field-type" style="flex:1;font-size:13px;">${typeOptions}</select>
      <button class="btn btn-sm btn-outline" onclick="this.closest('.flex').remove()" title="Eliminar">✕</button>`;
    container.appendChild(row);
  };

  window.clearFields = function () {
    document.getElementById('mock-fields').innerHTML = '';
  };

  window.generateMockData = function () {
    const rows = document.querySelectorAll('#mock-fields .flex');
    const count = parseInt(document.getElementById('mock-count').value);
    const outputEl = document.getElementById('mock-output');
    const jsonEl = document.getElementById('mock-json');

    if (rows.length === 0) {
      alert('Agrega al menos un campo al esquema.');
      return;
    }

    const fields = [];
    rows.forEach(row => {
      const name = row.querySelector('.mock-field-name')?.value.trim();
      const type = row.querySelector('.mock-field-type')?.value;
      if (name) fields.push({ name, type });
    });

    if (fields.length === 0) {
      alert('Los campos deben tener un nombre válido.');
      return;
    }

    const data = [];
    for (let i = 0; i < count; i++) {
      const item = {};
      fields.forEach(f => { item[f.name] = generateValue(f.type); });
      data.push(item);
    }

    jsonEl.textContent = JSON.stringify(count === 1 ? data[0] : data, null, 2);
    outputEl.style.display = 'block';
  };

  window.copyMockData = async function () {
    const el = document.getElementById('mock-json');
    if (el) await navigator.clipboard.writeText(el.textContent);
  };

  window.downloadMockData = function () {
    const el = document.getElementById('mock-json');
    if (!el) return;
    const blob = new Blob([el.textContent], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mock-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  addMockField('nombre', 'name');
  addMockField('email', 'email');
  addMockField('telefono', 'phone');
  addMockField('direccion', 'address');
  addMockField('activo', 'boolean');

  console.log('API Mock Generator initialized');
}
