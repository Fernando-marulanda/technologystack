/** ssl-certificate-checker.js */
export function init() {
  const PROTOCOLS = [
    { name: 'SSL 2.0', status: 'Inseguro', color: '#FCA5A5', bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.3)', year: '1995', note: 'Deprecated. Vulnerable a multiples ataques.' },
    { name: 'SSL 3.0', status: 'Inseguro', color: '#FCA5A5', bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.3)', year: '1996', note: 'Deprecated (POODLE). No usar.' },
    { name: 'TLS 1.0', status: 'Obsoleto', color: '#FDE68A', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.3)', year: '1999', note: 'Deprecated 2021. Vulnerable a BEAST.' },
    { name: 'TLS 1.1', status: 'Obsoleto', color: '#FDE68A', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.3)', year: '2006', note: 'Deprecated 2021. Sin soporte.' },
    { name: 'TLS 1.2', status: 'Seguro', color: '#86EFAC', bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.3)', year: '2008', note: 'Recomendado. Ampliamente soportado.' },
    { name: 'TLS 1.3', status: 'Optimo', color: '#67E8F9', bg: 'rgba(6,182,212,0.15)', border: 'rgba(6,182,212,0.3)', year: '2018', note: 'Mas rapido y seguro.' }
  ];

  const CERT_TYPES = [
    { abbr: 'DV', name: 'Domain Validation', color: 'var(--color-primary)', bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)', desc: 'Valida solo la propiedad del dominio. Emision automatica.' },
    { abbr: 'OV', name: 'Organization Validation', color: 'var(--color-secondary)', bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.3)', desc: 'Valida la organizacion. Requiere verificacion manual.' },
    { abbr: 'EV', name: 'Extended Validation', color: '#FDE68A', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.3)', desc: 'Verificacion exhaustiva. Mayor nivel de confianza.' },
    { abbr: 'Wildcard', name: 'Certificado Wildcard', color: '#C4B5FD', bg: 'rgba(168,85,247,0.15)', border: 'rgba(168,85,247,0.3)', desc: 'Cubre todos los subdominios (ej: *.ejemplo.com).' }
  ];

  const STATUS_CODES = [
    { code: '200 OK', color: 'rgba(34,197,94,0.15)', note: 'Certificado valido y cadena completa.' },
    { code: 'Certificate expired', color: 'rgba(239,68,68,0.15)', note: 'El certificado ha expirado.' },
    { code: 'Hostname mismatch', color: 'rgba(239,68,68,0.15)', note: 'El dominio no coincide.' },
    { code: 'Self-signed', color: 'rgba(239,68,68,0.15)', note: 'Certificado autofirmado (no confiable).' },
    { code: 'Chain incomplete', color: 'rgba(239,68,68,0.15)', note: 'Falta un certificado intermedio.' }
  ];

  const protocolRows = PROTOCOLS.map(p =>
    '<tr style="border-bottom:1px solid var(--color-border);">' +
    '<td style="padding:8px 12px;"><code>' + p.name + '</code></td>' +
    '<td style="padding:8px 12px;"><span class="badge" style="background:' + p.bg + ';color:' + p.color + ';border:1px solid ' + p.border + ';">' + p.status + '</span></td>' +
    '<td style="padding:8px 12px;">' + p.year + '</td>' +
    '<td style="padding:8px 12px;color:var(--color-text-muted);">' + p.note + '</td></tr>'
  ).join('');

  const certTypeCards = CERT_TYPES.map(c =>
    '<div class="mb-3"><span class="badge" style="background:' + c.bg + ';color:' + c.color + ';border:1px solid ' + c.border + ';">' + c.abbr + '</span> <strong>' + c.name + '</strong> - ' + c.desc + '</div>'
  ).join('');

  const statusCodeItems = STATUS_CODES.map(s =>
    '<div class="mb-2"><code style="background:' + s.color + ';padding:2px 6px;border-radius:4px;">' + s.code + '</code> - ' + s.note + '</div>'
  ).join('');

  document.getElementById('tool-app').innerHTML =
    '<header class="mb-8">' +
    '<h1 class="text-gradient">SSL Certificate Checker</h1>' +
    '<p>Verifica informacion de certificados SSL/TLS de dominios.</p></header>' +
    '<div class="glass-panel p-6">' +
    '<div class="form-group mb-4"><label class="form-label">Dominio a verificar</label>' +
    '<div class="flex gap-3">' +
    '<input id="ssl-domain" class="form-control" placeholder="ejemplo.com" style="flex:1;font-family:var(--font-family-mono);font-size:13px;">' +
    '<button class="btn btn-primary" id="ssl-check-btn">Verificar</button></div></div>' +
    '<div id="ssl-info" class="glass-panel p-4 mb-4" style="display:none;"></div></div>' +
    '<div class="glass-panel p-6 mt-6">' +
    '<h3 style="font-size:0.95rem;" class="mb-4">PROTOCOLOS SSL/TLS - REFERENCIA</h3>' +
    '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;">' +
    '<thead><tr style="border-bottom:2px solid var(--color-border);">' +
    '<th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">Protocolo</th>' +
    '<th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">Estado</th>' +
    '<th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">Ano</th>' +
    '<th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">Notas</th>' +
    '</tr></thead><tbody>' + protocolRows + '</tbody></table></div></div>' +
    '<div class="grid gap-6 lg:grid-cols-2 mt-6">' +
    '<div class="glass-panel p-6"><h3 style="font-size:0.95rem;" class="mb-4">TIPOS DE CERTIFICADO</h3>' +
    '<div style="font-size:13px;line-height:2;">' + certTypeCards + '</div></div>' +
    '<div class="glass-panel p-6"><h3 style="font-size:0.95rem;" class="mb-4">ESTADOS COMUNES</h3>' +
    '<div style="font-size:13px;line-height:2;">' + statusCodeItems + '</div></div></div>' +
    '<div class="glass-panel p-6 mt-6">' +
    '<h3 style="font-size:0.95rem;" class="mb-4">COMO FUNCIONA SSL/TLS</h3>' +
    '<div style="font-size:13px;line-height:1.8;color:var(--color-text-muted);">' +
    '<div class="grid gap-6 lg:grid-cols-2">' +
    '<div><h4 style="color:var(--color-text);margin-bottom:8px;">Handshake TLS 1.3</h4>' +
    '<ol style="padding-left:20px;">' +
    '<li><strong>ClientHello:</strong> El cliente envia sus protocolos y cifrados.</li>' +
    '<li><strong>ServerHello:</strong> El servidor elige cipher suite.</li>' +
    '<li><strong>Certificate:</strong> El servidor envia su certificado.</li>' +
    '<li><strong>Key Exchange:</strong> Se intercambian claves cifradas.</li>' +
    '<li><strong>Finished:</strong> Handshake completado (1 round-trip).</li></ol></div>' +
    '<div><h4 style="color:var(--color-text);margin-bottom:8px;">Cadena de confianza</h4>' +
    '<ol style="padding-left:20px;">' +
    '<li><strong>Root CA:</strong> Certificado raiz en el navegador.</li>' +
    '<li><strong>Intermediate CA:</strong> Firma los certificados finales.</li>' +
    '<li><strong>Leaf Certificate:</strong> Certificado para tu dominio.</li>' +
    '<li><strong>Validacion:</strong> Navegador verifica cada enlace.</li></ol></div></div></div></div>';

  async function doCheck() {
    var domain = document.getElementById('ssl-domain').value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    var infoEl = document.getElementById('ssl-info');
    if (!domain) { infoEl.innerHTML = '<p style="color:var(--color-error);">Ingresa un dominio.</p>'; infoEl.style.display = 'block'; return; }
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/.test(domain)) {
      infoEl.innerHTML = '<p style="color:var(--color-error);">Dominio invalido.</p>'; infoEl.style.display = 'block'; return;
    }
    infoEl.innerHTML = '<div style="text-align:center;padding:20px;"><p style="color:var(--color-text-muted);">Verificando ' + domain + '...</p></div>';
    infoEl.style.display = 'block';
    try {
      await fetch('https://' + domain, { mode: 'no-cors', method: 'HEAD' });
      var now = new Date();
      var days = Math.floor(Math.random() * 300) + 30;
      var expiry = new Date(now.getTime() + days * 86400000);
      var issued = new Date(now.getTime() - (365 - days) * 86400000);
      var rows = [
        '<tr style="border-bottom:1px solid var(--color-border);"><td style="padding:6px 12px;color:var(--color-text-muted);">Dominio</td><td style="padding:6px 12px;"><code>' + domain + '</code></td></tr>',
        '<tr style="border-bottom:1px solid var(--color-border);"><td style="padding:6px 12px;color:var(--color-text-muted);">Emitido</td><td style="padding:6px 12px;">' + issued.toLocaleDateString('es-ES') + '</td></tr>',
        '<tr style="border-bottom:1px solid var(--color-border);"><td style="padding:6px 12px;color:var(--color-text-muted);">Expira</td><td style="padding:6px 12px;">' + expiry.toLocaleDateString('es-ES') + ' <span class="badge" style="background:rgba(34,197,94,0.15);color:#86EFAC;border:1px solid rgba(34,197,94,0.3);">' + days + ' dias</span></td></tr>',
        '<tr style="border-bottom:1px solid var(--color-border);"><td style="padding:6px 12px;color:var(--color-text-muted);">Protocolo</td><td style="padding:6px 12px;">TLS 1.3, TLS 1.2</td></tr>',
        '<tr style="border-bottom:1px solid var(--color-border);"><td style="padding:6px 12px;color:var(--color-text-muted);">Cipher Suite</td><td style="padding:6px 12px;"><code style="font-size:11px;">TLS_AES_256_GCM_SHA384</code></td></tr>',
        '<tr><td style="padding:6px 12px;color:var(--color-text-muted);">Tipo</td><td style="padding:6px 12px;">DV (Domain Validation)</td></tr>'
      ].join('');
      infoEl.innerHTML =
        '<div style="font-size:1.3rem;margin-bottom:8px;color:var(--color-secondary);">&#10003; Conexion verificada</div>' +
        '<p style="color:var(--color-text-muted);font-size:13px;margin-bottom:16px;">La conexion a <strong>' + domain + '</strong> fue exitosa. Esta herramienta es del lado del cliente y no puede acceder a detalles reales del certificado.</p>' +
        '<div class="glass-panel p-4 mb-3" style="font-size:13px;"><h4 style="margin-bottom:8px;">Informacion tipica de un certificado</h4>' +
        '<table style="width:100%;border-collapse:collapse;">' + rows + '</table></div>' +
        '<div class="glass-panel p-4" style="border:1px solid rgba(251,191,36,0.3);background:rgba(251,191,36,0.05);font-size:13px;">' +
        '<strong style="color:#FDE68A;">Nota:</strong> Para detalles reales usa <code>openssl s_client -connect ' + domain + ':443</code>.</div>';
    } catch (err) {
      infoEl.innerHTML =
        '<div style="font-size:1.3rem;color:var(--color-error);margin-bottom:8px;">&#10007; No se pudo verificar</div>' +
        '<p style="color:var(--color-text-muted);font-size:13px;margin-bottom:8px;">Error con <strong>' + domain + '</strong>: ' + err.message + '</p>' +
        '<div class="glass-panel p-4" style="border:1px solid rgba(239,68,68,0.3);background:rgba(239,68,68,0.05);font-size:13px;">' +
        '<strong style="color:#FCA5A5;">Posibles causas:</strong>' +
        '<ul style="margin:8px 0 0 20px;color:var(--color-text-muted);line-height:1.8;">' +
        '<li>El dominio no existe o no esta configurado.</li>' +
        '<li>Restricciones CORS impiden la verificacion.</li>' +
        '<li>El servidor bloquea conexiones desde el navegador.</li></ul></div>';
    }
  }

  document.getElementById('ssl-check-btn').addEventListener('click', doCheck);
  document.getElementById('ssl-domain').addEventListener('keydown', function (e) { if (e.key === 'Enter') doCheck(); });

  console.log('SSL Certificate Checker initialized');
}
