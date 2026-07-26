/** ip-lookup.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">IP Information</h1>
      <p>Muestra información básica de tu dirección IP.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="mb-4">
        <button id="btn-fetch-ip" class="btn btn-primary ripple">Obtener IP Pública</button>
        <button id="btn-local-ip" class="btn btn-secondary ripple">IPs Locales</button>
      </div>
      <div id="ip-public" class="glass-panel p-4 mb-4" style="min-height:60px;">
        <span style="color:var(--color-text-muted);">Haz clic en "Obtener IP Pública" para consultar tu dirección IP.</span>
      </div>
      <div id="ip-local" class="glass-panel p-4 mb-4" style="min-height:60px;">
        <span style="color:var(--color-text-muted);">Haz clic en "IPs Locales" para detectar tus direcciones de red local.</span>
      </div>
      <div class="glass-panel p-4">
        <h3 style="font-size:0.9rem;" class="mb-3">REFERENCIA RÁPIDA</h3>
        <div style="font-size:13px;line-height:2;">
          <div class="flex justify-between" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:2px 0;"><span style="color:var(--color-text-muted);">IPv4 (formato)</span><strong>192.168.1.1</strong></div>
          <div class="flex justify-between" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:2px 0;"><span style="color:var(--color-text-muted);">IPv6 (formato)</span><strong>2001:0db8:85a3::8a2e:0370:7334</strong></div>
          <div class="flex justify-between" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:2px 0;"><span style="color:var(--color-text-muted);">Rango privado</span><strong>10.0.0.0 – 10.255.255.255</strong></div>
          <div class="flex justify-between" style="padding:2px 0;"><span style="color:var(--color-text-muted);">Rango local</span><strong>192.168.0.0 – 192.168.255.255</strong></div>
        </div>
      </div>
    </div>`;

  const ipPublic = document.getElementById('ip-public');
  const ipLocal = document.getElementById('ip-local');
  const btnFetch = document.getElementById('btn-fetch-ip');
  const btnLocal = document.getElementById('btn-local-ip');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  btnFetch.addEventListener('click', async function () {
    ipPublic.innerHTML = '<span style="color:var(--color-text-muted);">Obteniendo IP pública...</span>';
    try {
      const res = await fetch('https://api.ipify.org?format=json');
      const data = await res.json();
      ipPublic.innerHTML = `
        <div class="grid gap-4" style="grid-template-columns:1fr 1fr;">
          <div class="glass-panel p-4" style="text-align:center;">
            <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px;">DIRECCIÓN IP</div>
            <div style="font-size:1.5rem;font-weight:700;" class="text-gradient">${esc(data.ip)}</div>
            <div class="mt-2"><span class="badge" style="background:rgba(99,102,241,0.2);color:#A5B4FC;font-size:11px;">IPv4</span></div>
          </div>
          <div class="glass-panel p-4">
            <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px;">INFO</div>
            <div style="font-size:13px;line-height:2;">
              <div><span style="color:var(--color-text-muted);">IP:</span> <strong>${esc(data.ip)}</strong></div>
              <div><span style="color:var(--color-text-muted);">Tipo:</span> <strong>${data.ip.includes(':') ? 'IPv6' : 'IPv4'}</strong></div>
              <div><span style="color:var(--color-text-muted);">Fuente:</span> <strong>api.ipify.org</strong></div>
            </div>
            <button class="btn btn-sm btn-outline ripple mt-2" onclick="navigator.clipboard.writeText('${esc(data.ip)}')">Copiar IP</button>
          </div>
        </div>`;
    } catch (e) {
      ipPublic.innerHTML = '<span style="color:#FCA5A5;">Error al obtener la IP: ' + esc(e.message) + '</span>';
    }
  });

  btnLocal.addEventListener('click', function () {
    ipLocal.innerHTML = '<span style="color:var(--color-text-muted);">Detectando IPs locales...</span>';
    const ips = [];
    const pc = new (window.RTCPeerConnection || window.mozRTCPeerConnection || window.webkitRTCPeerConnection)({ iceServers: [] });
    pc.createDataChannel('');
    pc.createOffer().then(function (offer) { pc.setLocalDescription(offer); });
    pc.onicecandidate = function (event) {
      if (!event || !event.candidate || !event.candidate.candidate) return;
      const match = event.candidate.candidate.match(/(\d+\.\d+\.\d+\.\d+)/);
      if (match && ips.indexOf(match[1]) === -1) ips.push(match[1]);
    };
    setTimeout(function () {
      pc.close();
      if (ips.length === 0) {
        ipLocal.innerHTML = '<span style="color:var(--color-text-muted);">No se detectaron direcciones IP locales (puede deberse a permisos del navegador).</span>';
      } else {
        ipLocal.innerHTML = `
          <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px;">DIRECCIONES LOCALES DETECTADAS</div>
          <div class="grid gap-2" style="grid-template-columns:1fr 1fr;">
            ${ips.map(ip => `
              <div class="glass-panel p-3" style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <div style="font-size:13px;font-weight:600;">${esc(ip)}</div>
                  <div style="font-size:11px;color:var(--color-text-muted);">Local</div>
                </div>
                <button class="btn btn-sm btn-outline ripple" onclick="navigator.clipboard.writeText('${esc(ip)}')">Copiar</button>
              </div>
            `).join('')}
          </div>`;
      }
    }, 2000);
  });

  console.log('IP Lookup initialized');
}