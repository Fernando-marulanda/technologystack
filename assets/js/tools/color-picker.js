/** color-picker.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Color Picker</h1><p>Explora colores y convierte entre HEX, RGB y HSL.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div style="text-align:center;margin-bottom:24px;">
        <input type="color" id="color-picker-input" value="#3B82F6" oninput="updateColor(this.value)" style="width:120px;height:120px;border:none;background:none;cursor:pointer;border-radius:50%;">
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="form-group"><label class="form-label">HEX</label><input id="c-hex" class="form-control form-control-sans" oninput="fromHex(this.value)" style="font-family:var(--font-family-mono);"></div>
        <div class="form-group"><label class="form-label">RGB</label><input id="c-rgb" class="form-control form-control-sans" readonly style="font-family:var(--font-family-mono);"></div>
        <div class="form-group"><label class="form-label">HSL</label><input id="c-hsl" class="form-control form-control-sans" readonly style="font-family:var(--font-family-mono);"></div>
      </div>
      <div id="color-preview" style="height:80px;border-radius:12px;margin-top:16px;transition:background 0.3s;"></div>
    </div>`;
  function hexToRgb(hex) { const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16); return {r,g,b}; }
  function rgbToHsl(r,g,b) { r/=255;g/=255;b/=255; const max=Math.max(r,g,b),min=Math.min(r,g,b); let h,s,l=(max+min)/2; if(max===min){h=s=0;}else{const d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);h=max===r?(g-b)/d+(g<b?6:0):max===g?(b-r)/d+2:(r-g)/d+4;h/=6;}return{h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)}; }
  window.updateColor = (hex) => {
    const {r,g,b} = hexToRgb(hex);
    const {h,s,l} = rgbToHsl(r,g,b);
    document.getElementById('c-hex').value = hex.toUpperCase();
    document.getElementById('c-rgb').value = `rgb(${r},${g},${b})`;
    document.getElementById('c-hsl').value = `hsl(${h},${s}%,${l}%)`;
    document.getElementById('color-preview').style.backgroundColor = hex;
    document.getElementById('color-picker-input').value = hex;
  };
  window.fromHex = (val) => { if(/^#[0-9A-Fa-f]{6}$/.test(val)) window.updateColor(val); };
  window.updateColor('#3B82F6');
}
