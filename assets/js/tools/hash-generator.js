/**
 * hash-generator.js
 * SHA-256, SHA-512 y MD5 usando Web Crypto API + MD5 puro.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Hash Generator</h1><p>Genera hashes SHA-256, SHA-512 y MD5 directamente en tu navegador.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Texto a hashear</label>
        <textarea id="hash-input" class="form-control" rows="4" placeholder="Ingresa el texto aquí..."></textarea>
      </div>
      <div class="flex gap-3 mb-6 flex-wrap">
        <button class="btn btn-primary" onclick="hashGen('SHA-256')">SHA-256</button>
        <button class="btn btn-outline" onclick="hashGen('SHA-512')">SHA-512</button>
        <button class="btn btn-outline" onclick="hashGen('MD5')">MD5</button>
      </div>
      <div class="form-group">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Resultado <span id="hash-algo-badge" class="badge badge-primary ml-2 hidden"></span></label>
          <button class="btn btn-sm btn-secondary" onclick="copyHash()">Copiar</button>
        </div>
        <textarea id="hash-output" class="form-control" rows="3" readonly style="font-family:var(--font-family-mono);font-size:13px;word-break:break-all;"></textarea>
      </div>
    </div>`;

  // Simple MD5 implementation (RFC 1321)
  window.md5 = function(str) {
    function safeAdd(x, y) { const lsw=(x&0xffff)+(y&0xffff); return (((x>>16)+(y>>16)+(lsw>>16))<<16)|(lsw&0xffff); }
    function bitRotate(num, cnt) { return (num<<cnt)|(num>>>(32-cnt)); }
    function md5cmn(q,a,b,x,s,t) { return safeAdd(bitRotate(safeAdd(safeAdd(a,q),safeAdd(x,t)),s),b); }
    function md5ff(a,b,c,d,x,s,t) { return md5cmn((b&c)|((~b)&d),a,b,x,s,t); }
    function md5gg(a,b,c,d,x,s,t) { return md5cmn((b&d)|(c&(~d)),a,b,x,s,t); }
    function md5hh(a,b,c,d,x,s,t) { return md5cmn(b^c^d,a,b,x,s,t); }
    function md5ii(a,b,c,d,x,s,t) { return md5cmn(c^(b|(~d)),a,b,x,s,t); }
    function md5cycle(x,k) {
      let a=x[0],b=x[1],c=x[2],d=x[3];
      a=md5ff(a,b,c,d,k[0],7,-680876936); d=md5ff(d,a,b,c,k[1],12,-389564586); c=md5ff(c,d,a,b,k[2],17,606105819); b=md5ff(b,c,d,a,k[3],22,-1044525330);
      a=md5ff(a,b,c,d,k[4],7,-176418897); d=md5ff(d,a,b,c,k[5],12,1200080426); c=md5ff(c,d,a,b,k[6],17,-1473231341); b=md5ff(b,c,d,a,k[7],22,-45705983);
      a=md5ff(a,b,c,d,k[8],7,1770035416); d=md5ff(d,a,b,c,k[9],12,-1958414417); c=md5ff(c,d,a,b,k[10],17,-42063); b=md5ff(b,c,d,a,k[11],22,-1990404162);
      a=md5ff(a,b,c,d,k[12],7,1804603682); d=md5ff(d,a,b,c,k[13],12,-40341101); c=md5ff(c,d,a,b,k[14],17,-1502002290); b=md5ff(b,c,d,a,k[15],22,1236535329);
      a=md5gg(a,b,c,d,k[1],5,-165796510); d=md5gg(d,a,b,c,k[6],9,-1069501632); c=md5gg(c,d,a,b,k[11],14,643717713); b=md5gg(b,c,d,a,k[0],20,-373897302);
      a=md5gg(a,b,c,d,k[5],5,-701558691); d=md5gg(d,a,b,c,k[10],9,38016083); c=md5gg(c,d,a,b,k[15],14,-660478335); b=md5gg(b,c,d,a,k[4],20,-405537848);
      a=md5gg(a,b,c,d,k[9],5,568446438); d=md5gg(d,a,b,c,k[14],9,-1019803690); c=md5gg(c,d,a,b,k[3],14,-187363961); b=md5gg(b,c,d,a,k[8],20,1163531501);
      a=md5gg(a,b,c,d,k[13],5,-1444681467); d=md5gg(d,a,b,c,k[2],9,-51403784); c=md5gg(c,d,a,b,k[7],14,1735328473); b=md5gg(b,c,d,a,k[12],20,-1926607734);
      a=md5hh(a,b,c,d,k[5],4,-378558); d=md5hh(d,a,b,c,k[8],11,-2022574463); c=md5hh(c,d,a,b,k[11],16,1839030562); b=md5hh(b,c,d,a,k[14],23,-35309556);
      a=md5hh(a,b,c,d,k[1],4,-1530992060); d=md5hh(d,a,b,c,k[4],11,1272893353); c=md5hh(c,d,a,b,k[7],16,-155497632); b=md5hh(b,c,d,a,k[10],23,-1094730640);
      a=md5hh(a,b,c,d,k[13],4,681279174); d=md5hh(d,a,b,c,k[0],11,-358537222); c=md5hh(c,d,a,b,k[3],16,-722521979); b=md5hh(b,c,d,a,k[6],23,76029189);
      a=md5hh(a,b,c,d,k[9],4,-640364487); d=md5hh(d,a,b,c,k[12],11,-421815835); c=md5hh(c,d,a,b,k[15],16,530742520); b=md5hh(b,c,d,a,k[2],23,-995338651);
      a=md5ii(a,b,c,d,k[0],6,-198630844); d=md5ii(d,a,b,c,k[7],10,1126891415); c=md5ii(c,d,a,b,k[14],15,-1416354905); b=md5ii(b,c,d,a,k[5],21,-57434055);
      a=md5ii(a,b,c,d,k[12],6,1700485571); d=md5ii(d,a,b,c,k[3],10,-1894986606); c=md5ii(c,d,a,b,k[10],15,-1051523); b=md5ii(b,c,d,a,k[1],21,-2054922799);
      a=md5ii(a,b,c,d,k[8],6,1873313359); d=md5ii(d,a,b,c,k[15],10,-30611744); c=md5ii(c,d,a,b,k[6],15,-1560198380); b=md5ii(b,c,d,a,k[13],21,1309151649);
      a=md5ii(a,b,c,d,k[4],6,-145523070); d=md5ii(d,a,b,c,k[11],10,-1120210379); c=md5ii(c,d,a,b,k[2],15,718787259); b=md5ii(b,c,d,a,k[9],21,-343485551);
      x[0]=safeAdd(a,x[0]); x[1]=safeAdd(b,x[1]); x[2]=safeAdd(c,x[2]); x[3]=safeAdd(d,x[3]);
    }
    function md5blks(s) { const md5blks=[],length=s.length; for(let i=0;i<length+64;i+=64){md5blks[i>>2]=0;}; for(let i=0;i<length;i++){md5blks[i>>2]|=s.charCodeAt(i)<<((i%4)*8);} md5blks[length>>2]|=0x80<<((length%4)*8); md5blks[(((length+64)>>9)<<4)+14]=length*8; return md5blks; }
    const blks=md5blks(str); let x=[1732584193,-271733879,-1732584194,271733878]; for(let i=0;i<blks.length;i+=16){const o=x.slice();md5cycle(x,blks.slice(i,i+16));x[0]+=o[0];x[1]+=o[1];x[2]+=o[2];x[3]+=o[3];}
    return x.map(n=>n.toString(16).padStart(8,'0').split('').reverse().join('')).join('');
  };

  window.hashGen = async function(algo) {
    const text = document.getElementById('hash-input').value;
    const out = document.getElementById('hash-output');
    const badge = document.getElementById('hash-algo-badge');
    if (!text) { out.value = 'Ingresa texto primero.'; return; }
    try {
      let result;
      if (algo === 'MD5') {
        result = window.md5(text);
      } else {
        const enc = new TextEncoder().encode(text);
        const buf = await crypto.subtle.digest(algo, enc);
        result = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
      }
      out.value = result;
      badge.textContent = algo;
      badge.classList.remove('hidden');
    } catch(e) { out.value = 'Error generando hash.'; }
  };

  window.copyHash = async function() {
    const v = document.getElementById('hash-output').value;
    if(v) await navigator.clipboard.writeText(v);
  };
}
