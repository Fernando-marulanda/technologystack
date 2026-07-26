/** docker-compose-generator.js */
export function init() {
  let services = [];
  let networks = [];
  let volumes = [];
  let svcIdCounter = 0;
  let netIdCounter = 0;
  let volIdCounter = 0;

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Docker Compose Generator</h1><p>Genera archivos docker-compose.yml al instante.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary btn-sm" onclick="dcAddService()">+ Servicio</button>
        <button class="btn btn-outline btn-sm" onclick="dcAddNetwork()">+ Red</button>
        <button class="btn btn-outline btn-sm" onclick="dcAddVolume()">+ Volumen</button>
      </div>

      <div id="dc-services-section" class="mb-6">
        <h3 class="form-label mb-2">Servicios</h3>
        <div id="dc-services"></div>
      </div>

      <div id="dc-networks-section" class="mb-6">
        <h3 class="form-label mb-2">Redes</h3>
        <div id="dc-networks"></div>
      </div>

      <div id="dc-volumes-section" class="mb-6">
        <h3 class="form-label mb-2">Volúmenes</h3>
        <div id="dc-volumes"></div>
      </div>

      <div class="flex gap-3 mb-4">
        <button class="btn btn-primary" onclick="dcGenerate()">Generar YAML</button>
        <button class="btn btn-secondary" onclick="dcCopy()">Copiar</button>
        <button class="btn btn-outline" onclick="dcDownload()">Descargar</button>
      </div>

      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">docker-compose.yml</span>
          <button class="code-block-btn-copy" onclick="dcCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="dc-output" class="code-block-code"></code></pre>
      </div>
    </div>`;

  console.log('Docker Compose Generator initialized');

  window.dcAddService = function() {
    const id = svcIdCounter++;
    services.push({
      id, name: `service-${services.length + 1}`, image: 'nginx:alpine',
      ports: '', volumes: '', envVars: '', dependsOn: '', command: ''
    });
    dcRenderAll();
  };

  window.dcAddNetwork = function() {
    const id = netIdCounter++;
    networks.push({ id, name: `network-${networks.length + 1}`, driver: 'bridge' });
    dcRenderAll();
  };

  window.dcAddVolume = function() {
    const id = volIdCounter++;
    volumes.push({ id, name: `volume-${volumes.length + 1}` });
    dcRenderAll();
  };

  window.dcRemoveService = function(id) {
    services = services.filter(s => s.id !== id);
    dcRenderAll();
  };

  window.dcRemoveNetwork = function(id) {
    networks = networks.filter(n => n.id !== id);
    dcRenderAll();
  };

  window.dcRemoveVolume = function(id) {
    volumes = volumes.filter(v => v.id !== id);
    dcRenderAll();
  };

  window.dcUpdateService = function(id, field, val) {
    const s = services.find(s => s.id === id);
    if (s) { s[field] = val; dcGenerate(); }
  };

  window.dcUpdateNetwork = function(id, field, val) {
    const n = networks.find(n => n.id === id);
    if (n) { n[field] = val; dcGenerate(); }
  };

  window.dcUpdateVolume = function(id, field, val) {
    const v = volumes.find(v => v.id === id);
    if (v) { v[field] = val; dcGenerate(); }
  };

  window.dcRenderAll = function() {
    const svcContainer = document.getElementById('dc-services');
    const netContainer = document.getElementById('dc-networks');
    const volContainer = document.getElementById('dc-volumes');

    if (!services.length) {
      svcContainer.innerHTML = '<p class="text-muted">No hay servicios. Haz clic en "+ Servicio" para agregar uno.</p>';
    } else {
      svcContainer.innerHTML = services.map((s, idx) => `
        <div class="glass-panel p-4 mb-3">
          <div class="flex justify-between items-center mb-3">
            <span class="badge">Servicio ${idx + 1}</span>
            <button class="btn btn-sm btn-outline" style="color:var(--color-error);" onclick="dcRemoveService(${s.id})">✕ Eliminar</button>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div class="form-group"><label class="form-label">Nombre</label><input class="form-control" value="${s.name}" oninput="dcUpdateService(${s.id},'name',this.value)"></div>
            <div class="form-group"><label class="form-label">Imagen</label><input class="form-control" value="${s.image}" placeholder="nginx:alpine" oninput="dcUpdateService(${s.id},'image',this.value)"></div>
            <div class="form-group"><label class="form-label">Puertos (host:container)</label><input class="form-control" value="${s.ports}" placeholder="8080:80" oninput="dcUpdateService(${s.id},'ports',this.value)"></div>
            <div class="form-group"><label class="form-label">Volúmenes</label><input class="form-control" value="${s.volumes}" placeholder="./data:/app/data" oninput="dcUpdateService(${s.id},'volumes',this.value)"></div>
            <div class="form-group"><label class="form-label">Variables de Entorno</label><input class="form-control" value="${s.envVars}" placeholder="KEY=value,OTHER=val" oninput="dcUpdateService(${s.id},'envVars',this.value)"></div>
            <div class="form-group"><label class="form-label">Depende de</label><input class="form-control" value="${s.dependsOn}" placeholder="service1" oninput="dcUpdateService(${s.id},'dependsOn',this.value)"></div>
            <div class="form-group" style="grid-column:span 2;"><label class="form-label">Comando (opcional)</label><input class="form-control" value="${s.command}" placeholder="nginx -g 'daemon off;'" oninput="dcUpdateService(${s.id},'command',this.value)"></div>
          </div>
        </div>`).join('');
    }

    if (!networks.length) {
      netContainer.innerHTML = '';
    } else {
      netContainer.innerHTML = networks.map((n, idx) => `
        <div class="flex gap-3 items-center mb-2">
          <span class="badge">Red ${idx + 1}</span>
          <input class="form-control" style="flex:1;" value="${n.name}" placeholder="network-name" oninput="dcUpdateNetwork(${n.id},'name',this.value)">
          <select class="form-control" style="width:140px;" onchange="dcUpdateNetwork(${n.id},'driver',this.value)">
            <option value="bridge" ${n.driver === 'bridge' ? 'selected' : ''}>bridge</option>
            <option value="host" ${n.driver === 'host' ? 'selected' : ''}>host</option>
            <option value="overlay" ${n.driver === 'overlay' ? 'selected' : ''}>overlay</option>
            <option value="none" ${n.driver === 'none' ? 'selected' : ''}>none</option>
          </select>
          <button class="btn btn-sm btn-outline" style="color:var(--color-error);" onclick="dcRemoveNetwork(${n.id})">✕</button>
        </div>`).join('');
    }

    if (!volumes.length) {
      volContainer.innerHTML = '';
    } else {
      volContainer.innerHTML = volumes.map((v, idx) => `
        <div class="flex gap-3 items-center mb-2">
          <span class="badge">Vol ${idx + 1}</span>
          <input class="form-control" style="flex:1;" value="${v.name}" placeholder="volume-name" oninput="dcUpdateVolume(${v.id},'name',this.value)">
          <button class="btn btn-sm btn-outline" style="color:var(--color-error);" onclick="dcRemoveVolume(${v.id})">✕</button>
        </div>`).join('');
    }

    dcGenerate();
  };

  window.dcGenerate = function() {
    const lines = ['version: "3.8"', ''];

    if (services.length) {
      lines.push('services:');
      services.forEach(s => {
        lines.push(`  ${s.name}:`);
        lines.push(`    image: ${s.image}`);
        if (s.ports) {
          const portList = s.ports.split(',').map(p => p.trim()).filter(Boolean);
          lines.push('    ports:');
          portList.forEach(p => lines.push(`      - "${p}"`));
        }
        if (s.envVars) {
          const envList = s.envVars.split(',').map(e => e.trim()).filter(Boolean);
          lines.push('    environment:');
          envList.forEach(e => {
            const eqIdx = e.indexOf('=');
            if (eqIdx > 0) {
              const key = e.substring(0, eqIdx).trim();
              const val = e.substring(eqIdx + 1).trim();
              lines.push(`      ${key}: "${val}"`);
            }
          });
        }
        if (s.volumes) {
          const volList = s.volumes.split(',').map(v => v.trim()).filter(Boolean);
          lines.push('    volumes:');
          volList.forEach(v => lines.push(`      - ${v}`));
        }
        if (s.dependsOn) {
          const depList = s.dependsOn.split(',').map(d => d.trim()).filter(Boolean);
          lines.push('    depends_on:');
          depList.forEach(d => lines.push(`      - ${d}`));
        }
        if (s.command) {
          lines.push(`    command: ${s.command}`);
        }
      });
    }

    if (networks.length) {
      lines.push('');
      lines.push('networks:');
      networks.forEach(n => {
        lines.push(`  ${n.name}:`);
        if (n.driver && n.driver !== 'bridge') {
          lines.push(`    driver: ${n.driver}`);
        }
      });
    }

    if (volumes.length) {
      lines.push('');
      lines.push('volumes:');
      volumes.forEach(v => {
        lines.push(`  ${v.name}:`);
      });
    }

    document.getElementById('dc-output').textContent = lines.join('\n');
  };

  window.dcCopy = async function() {
    const text = document.getElementById('dc-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  window.dcDownload = function() {
    const text = document.getElementById('dc-output').textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/yaml' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'docker-compose.yml';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  dcRenderAll();
}
