/**
 * password-generator.js
 * Generador criptográficamente seguro en navegador.
 */

export function init() {
  const outPwd = document.getElementById('pwd-output');
  const btnGen = document.getElementById('btn-generate-pwd');
  const btnCopy = document.getElementById('btn-copy-pwd');
  
  const rngLength = document.getElementById('pwd-length');
  const lblLength = document.getElementById('pwd-length-display');
  
  const optUpper = document.getElementById('opt-uppercase');
  const optLower = document.getElementById('opt-lowercase');
  const optNum = document.getElementById('opt-numbers');
  const optSym = document.getElementById('opt-symbols');

  const CHAR_SETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    num: '0123456789',
    sym: '!@#$%^&*()_+~`|}{[]:;?><,./-='
  };

  function generatePassword() {
    let length = parseInt(rngLength.value);
    let charset = '';
    let password = '';

    // Garantizar al menos un caracter de las opciones seleccionadas
    const mandatoryChars = [];

    if (optUpper.checked) {
      charset += CHAR_SETS.upper;
      mandatoryChars.push(CHAR_SETS.upper);
    }
    if (optLower.checked) {
      charset += CHAR_SETS.lower;
      mandatoryChars.push(CHAR_SETS.lower);
    }
    if (optNum.checked) {
      charset += CHAR_SETS.num;
      mandatoryChars.push(CHAR_SETS.num);
    }
    if (optSym.checked) {
      charset += CHAR_SETS.sym;
      mandatoryChars.push(CHAR_SETS.sym);
    }

    if (charset === '') {
      outPwd.value = 'Selecciona una opción';
      return;
    }

    const randomVals = new Uint32Array(length);
    crypto.getRandomValues(randomVals);

    // Añadir un caracter garantizado por cada set para cumplir la policy
    mandatoryChars.forEach((set, i) => {
      password += set[randomVals[i] % set.length];
    });

    // Llenar el resto
    for (let i = mandatoryChars.length; i < length; i++) {
      password += charset[randomVals[i] % charset.length];
    }

    // Shuffle simple (Fisher-Yates invertido)
    let pwdArray = password.split('');
    for (let i = pwdArray.length - 1; i > 0; i--) {
      const j = randomVals[i] % (i + 1);
      [pwdArray[i], pwdArray[j]] = [pwdArray[j], pwdArray[i]];
    }

    outPwd.value = pwdArray.join('');
  }

  // Listeners
  if(rngLength && lblLength) {
    rngLength.addEventListener('input', (e) => {
      lblLength.textContent = e.target.value;
      generatePassword();
    });
  }

  [optUpper, optLower, optNum, optSym].forEach(opt => {
    if(opt) opt.addEventListener('change', generatePassword);
  });

  if(btnGen) btnGen.addEventListener('click', generatePassword);
  
  if(btnCopy) {
    btnCopy.addEventListener('click', async () => {
      if(!outPwd.value || outPwd.value === 'Selecciona una opción') return;
      await navigator.clipboard.writeText(outPwd.value);
      const original = btnCopy.textContent;
      btnCopy.textContent = '¡Copiado!';
      setTimeout(() => btnCopy.textContent = original, 2000);
    });
  }

  // Init
  generatePassword();
}
