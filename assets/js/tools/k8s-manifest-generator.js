/** k8s-manifest-generator.js */
export function init() {
  let currentType = 'Deployment';

  const defaultData = {
    Deployment: {
      name: 'my-app', namespace: 'default', replicas: 3, image: 'nginx:latest',
      containerPort: 80, servicePort: 80, cpuRequest: '100m', cpuLimit: '500m',
      memRequest: '128Mi', memLimit: '256Mi', labels: { app: 'my-app' }
    },
    Service: {
      name: 'my-service', namespace: 'default', type: 'ClusterIP',
      selector: { app: 'my-app' }, ports: [{ port: 80, targetPort: 80, protocol: 'TCP' }]
    },
    ConfigMap: {
      name: 'my-config', namespace: 'default',
      data: { 'app.conf': 'key=value' }
    },
    Ingress: {
      name: 'my-ingress', namespace: 'default', className: 'nginx',
      host: 'example.com', path: '/', pathType: 'Prefix',
      serviceName: 'my-service', servicePort: 80, tls: false
    }
  };

  let data = JSON.parse(JSON.stringify(defaultData.Deployment));

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Kubernetes Manifest Generator</h1><p>Genera manifiestos Kubernetes listos para desplegar.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="form-group mb-6">
        <label class="form-label">Tipo de Recurso</label>
        <div class="flex flex-wrap gap-2">
          ${['Deployment', 'Service', 'ConfigMap', 'Ingress'].map(t => `<button class="btn btn-sm btn-primary" id="k8s-btn-${t}" onclick="k8sSetType('${t}')">${t}</button>`).join('')}
        </div>
      </div>
      <div id="k8s-form"></div>
      <div class="flex gap-3 mb-4 mt-6">
        <button class="btn btn-primary" onclick="k8sGenerate()">Generar YAML</button>
        <button class="btn btn-secondary" onclick="k8sCopy()">Copiar</button>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">Kubernetes Manifest</span>
          <button class="code-block-btn-copy" onclick="k8sCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="k8s-output" class="code-block-code"></code></pre>
      </div>
    </div>`;

  console.log('Kubernetes Manifest Generator initialized');

  window.k8sSetType = function(type) {
    currentType = type;
    data = JSON.parse(JSON.stringify(defaultData[type]));
    document.querySelectorAll('[id^="k8s-btn-"]').forEach(b => {
      b.className = 'btn btn-sm btn-outline';
    });
    document.getElementById(`k8s-btn-${type}`).className = 'btn btn-sm btn-primary';
    k8sRenderForm();
    k8sGenerate();
  };

  window.k8sRenderForm = function() {
    const form = document.getElementById('k8s-form');
    if (currentType === 'Deployment') {
      form.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="form-group"><label class="form-label">Nombre</label><input class="form-control" value="${data.name}" oninput="k8sUpdate('name',this.value)"></div>
          <div class="form-group"><label class="form-label">Namespace</label><input class="form-control" value="${data.namespace}" oninput="k8sUpdate('namespace',this.value)"></div>
          <div class="form-group"><label class="form-label">Réplicas</label><input type="number" class="form-control" value="${data.replicas}" min="0" oninput="k8sUpdate('replicas',parseInt(this.value)||0)"></div>
          <div class="form-group"><label class="form-label">Imagen del Contenedor</label><input class="form-control" value="${data.image}" oninput="k8sUpdate('image',this.value)"></div>
          <div class="form-group"><label class="form-label">Puerto del Contenedor</label><input type="number" class="form-control" value="${data.containerPort}" oninput="k8sUpdate('containerPort',parseInt(this.value)||0)"></div>
          <div class="form-group"><label class="form-label">CPU Request</label><input class="form-control" value="${data.cpuRequest}" oninput="k8sUpdate('cpuRequest',this.value)"></div>
          <div class="form-group"><label class="form-label">CPU Limit</label><input class="form-control" value="${data.cpuLimit}" oninput="k8sUpdate('cpuLimit',this.value)"></div>
          <div class="form-group"><label class="form-label">Memoria Request</label><input class="form-control" value="${data.memRequest}" oninput="k8sUpdate('memRequest',this.value)"></div>
          <div class="form-group"><label class="form-label">Memoria Limit</label><input class="form-control" value="${data.memLimit}" oninput="k8sUpdate('memLimit',this.value)"></div>
        </div>
        <div class="form-group"><label class="form-label">Labels (clave:valor separados por coma)</label><input class="form-control" value="app=${data.labels.app}" oninput="k8sUpdateLabels(this.value)"></div>`;
    } else if (currentType === 'Service') {
      form.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="form-group"><label class="form-label">Nombre</label><input class="form-control" value="${data.name}" oninput="k8sUpdate('name',this.value)"></div>
          <div class="form-group"><label class="form-label">Namespace</label><input class="form-control" value="${data.namespace}" oninput="k8sUpdate('namespace',this.value)"></div>
          <div class="form-group"><label class="form-label">Tipo</label><select class="form-control" onchange="k8sUpdate('type',this.value)">
            <option value="ClusterIP" ${data.type === 'ClusterIP' ? 'selected' : ''}>ClusterIP</option>
            <option value="NodePort" ${data.type === 'NodePort' ? 'selected' : ''}>NodePort</option>
            <option value="LoadBalancer" ${data.type === 'LoadBalancer' ? 'selected' : ''}>LoadBalancer</option>
          </select></div>
          <div class="form-group"><label class="form-label">Selector App</label><input class="form-control" value="${data.selector.app}" oninput="k8sUpdateSelector(this.value)"></div>
        </div>
        <div class="form-group"><label class="form-label">Puertos (puerto:targetPort:protocol, separados por coma)</label><input class="form-control" value="80:80:TCP" oninput="k8sUpdatePorts(this.value)"></div>`;
    } else if (currentType === 'ConfigMap') {
      form.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="form-group"><label class="form-label">Nombre</label><input class="form-control" value="${data.name}" oninput="k8sUpdate('name',this.value)"></div>
          <div class="form-group"><label class="form-label">Namespace</label><input class="form-control" value="${data.namespace}" oninput="k8sUpdate('namespace',this.value)"></div>
        </div>
        <div class="form-group"><label class="form-label">Datos (clave=valor, uno por línea)</label><textarea class="form-control" rows="5" oninput="k8sUpdateData(this.value)" style="font-family:var(--font-family-mono);font-size:13px;">app.conf=key=value</textarea></div>`;
    } else if (currentType === 'Ingress') {
      form.innerHTML = `
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="form-group"><label class="form-label">Nombre</label><input class="form-control" value="${data.name}" oninput="k8sUpdate('name',this.value)"></div>
          <div class="form-group"><label class="form-label">Namespace</label><input class="form-control" value="${data.namespace}" oninput="k8sUpdate('namespace',this.value)"></div>
          <div class="form-group"><label class="form-label">Class Name</label><input class="form-control" value="${data.className}" oninput="k8sUpdate('className',this.value)"></div>
          <div class="form-group"><label class="form-label">Host</label><input class="form-control" value="${data.host}" oninput="k8sUpdate('host',this.value)"></div>
          <div class="form-group"><label class="form-label">Path</label><input class="form-control" value="${data.path}" oninput="k8sUpdate('path',this.value)"></div>
          <div class="form-group"><label class="form-label">Path Type</label><select class="form-control" onchange="k8sUpdate('pathType',this.value)">
            <option value="Prefix" ${data.pathType === 'Prefix' ? 'selected' : ''}>Prefix</option>
            <option value="Exact" ${data.pathType === 'Exact' ? 'selected' : ''}>Exact</option>
            <option value="ImplementationSpecific" ${data.pathType === 'ImplementationSpecific' ? 'selected' : ''}>ImplementationSpecific</option>
          </select></div>
          <div class="form-group"><label class="form-label">Service Name</label><input class="form-control" value="${data.serviceName}" oninput="k8sUpdate('serviceName',this.value)"></div>
          <div class="form-group"><label class="form-label">Service Port</label><input type="number" class="form-control" value="${data.servicePort}" oninput="k8sUpdate('servicePort',parseInt(this.value)||0)"></div>
        </div>
        <div class="form-group"><label class="form-label">TLS</label><select class="form-control" onchange="k8sUpdate('tls',this.value==='true')">
          <option value="false" ${!data.tls ? 'selected' : ''}>No</option>
          <option value="true" ${data.tls ? 'selected' : ''}>Sí</option>
        </select></div>`;
    }
  };

  window.k8sUpdate = function(field, val) {
    data[field] = val;
    k8sGenerate();
  };

  window.k8sUpdateLabels = function(val) {
    const parts = val.split(',').map(p => p.trim());
    data.labels = {};
    parts.forEach(p => {
      const [k, v] = p.split('=');
      if (k) data.labels[k.trim()] = (v || '').trim();
    });
    k8sGenerate();
  };

  window.k8sUpdateSelector = function(val) {
    data.selector = { app: val };
    k8sGenerate();
  };

  window.k8sUpdatePorts = function(val) {
    data.ports = val.split(',').map(p => {
      const parts = p.trim().split(':');
      return { port: parseInt(parts[0]) || 80, targetPort: parseInt(parts[1]) || parseInt(parts[0]) || 80, protocol: parts[2] || 'TCP' };
    }).filter(p => p.port);
    k8sGenerate();
  };

  window.k8sUpdateData = function(val) {
    data.data = {};
    val.split('\n').forEach(line => {
      const eqIdx = line.indexOf('=');
      if (eqIdx > 0) {
        data.data[line.substring(0, eqIdx).trim()] = line.substring(eqIdx + 1);
      }
    });
    k8sGenerate();
  };

  window.k8sGenerate = function() {
    const lines = ['apiVersion: apps/v1', 'kind: ' + currentType, 'metadata:'];
    lines.push(`  name: ${data.name}`);
    if (data.namespace) lines.push(`  namespace: ${data.namespace}`);

    if (currentType === 'Deployment') {
      lines.push('spec:');
      lines.push(`  replicas: ${data.replicas}`);
      lines.push('  selector:');
      lines.push('    matchLabels:');
      Object.entries(data.labels || {}).forEach(([k, v]) => lines.push(`      ${k}: ${v}`));
      lines.push('  template:');
      lines.push('    metadata:');
      lines.push('      labels:');
      Object.entries(data.labels || {}).forEach(([k, v]) => lines.push(`        ${k}: ${v}`));
      lines.push('    spec:');
      lines.push('      containers:');
      lines.push(`      - name: ${data.name}`);
      lines.push(`        image: ${data.image}`);
      lines.push('        ports:');
      lines.push(`        - containerPort: ${data.containerPort}`);
      lines.push('        resources:');
      lines.push('          requests:');
      lines.push(`            cpu: "${data.cpuRequest}"`);
      lines.push(`            memory: "${data.memRequest}"`);
      lines.push('          limits:');
      lines.push(`            cpu: "${data.cpuLimit}"`);
      lines.push(`            memory: "${data.memLimit}"`);
    } else if (currentType === 'Service') {
      if (data.labels && Object.keys(data.labels).length) {
        lines.push('  labels:');
        Object.entries(data.labels).forEach(([k, v]) => lines.push(`    ${k}: ${v}`));
      }
      lines.push('spec:');
      lines.push(`  type: ${data.type}`);
      lines.push('  selector:');
      Object.entries(data.selector || {}).forEach(([k, v]) => lines.push(`    ${k}: ${v}`));
      lines.push('  ports:');
      (data.ports || []).forEach(p => {
        lines.push(`  - port: ${p.port}`);
        lines.push(`    targetPort: ${p.targetPort}`);
        if (p.protocol !== 'TCP') lines.push(`    protocol: ${p.protocol}`);
      });
    } else if (currentType === 'ConfigMap') {
      lines.push('data:');
      Object.entries(data.data || {}).forEach(([k, v]) => {
        lines.push(`  ${k}: |`);
        lines.push(`    ${v}`);
      });
    } else if (currentType === 'Ingress') {
      lines.push('  annotations:');
      lines.push(`    kubernetes.io/ingress.class: ${data.className}`);
      lines.push('spec:');
      if (data.tls) {
        lines.push('  tls:');
        lines.push('  - hosts:');
        lines.push(`    - ${data.host}`);
        lines.push('    secretName: tls-secret');
      }
      lines.push('  rules:');
      lines.push(`  - host: ${data.host}`);
      lines.push('    http:');
      lines.push('      paths:');
      lines.push(`      - path: ${data.path}`);
      lines.push(`        pathType: ${data.pathType}`);
      lines.push('        backend:');
      lines.push('          service:');
      lines.push(`            name: ${data.serviceName}`);
      lines.push('            port:');
      lines.push(`              number: ${data.servicePort}`);
    }

    document.getElementById('k8s-output').textContent = lines.join('\n');
  };

  window.k8sCopy = async function() {
    const text = document.getElementById('k8s-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  k8sRenderForm();
  k8sGenerate();
}
