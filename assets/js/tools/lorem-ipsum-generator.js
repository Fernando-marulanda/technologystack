/**
 * lorem-ipsum-generator.js
 * Genera texto de relleno personalizado para diseños.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  const LOREM_LATIN = [
    'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum',
    'sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo nemo ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt',
    'neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid ex ea commodi consequatur',
    'quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem eum fugiat quo voluptas nulla pariatur at vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident',
  ];

  const LOREM_ENGLISH = [
    'technology drives innovation forward through continuous development and iteration of digital solutions that transform how we interact with the world around us providing seamless experiences for users across every platform and device',
    'modern software development requires careful consideration of scalability performance and maintainability while delivering features that meet evolving user expectations in an increasingly connected digital landscape',
    'effective communication between teams and stakeholders ensures that projects stay aligned with business objectives while maintaining the technical excellence needed to build robust and reliable systems',
    'data-driven decision making leverages analytics and insights to guide product development helping organizations understand user behavior and optimize their digital offerings for maximum impact and engagement',
    'the future of web development lies in progressive enhancement accessibility and performance optimization creating inclusive experiences that work seamlessly across all devices and connection speeds',
  ];

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function generateParagraph(pool, wordCount) {
    const words = pool.split(' ');
    const selected = [];
    for (let i = 0; i < wordCount; i++) {
      selected.push(words[rnd(0, words.length - 1)]);
    }
    const text = selected.join(' ');
    return text.charAt(0).toUpperCase() + text.slice(1) + '.';
  }

  function generateText(type, paragraphs, wordsPerParagraph) {
    let pool;
    if (type === 'latin') pool = LOREM_LATIN.join(' ');
    else if (type === 'english') pool = LOREM_ENGLISH.join(' ');
    else pool = LOREM_LATIN.join(' ');

    const result = [];
    for (let i = 0; i < paragraphs; i++) {
      result.push(generateParagraph(pool, wordsPerParagraph));
    }
    return result.join('\n\n');
  }

  function getWordCount(text) {
    return text.trim().split(/\s+/).filter(w => w.length > 0).length;
  }

  function getCharCount(text) {
    return text.length;
  }

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Lorem Ipsum Generator</h1>
      <p>Genera texto de relleno personalizado para diseños.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-3 mb-6">
        <div class="form-group">
          <label class="form-label">Tipo</label>
          <select id="lig-type" class="form-control form-control-sans">
            <option value="latin">Latín (estándar)</option>
            <option value="english">Inglés (tecnología)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Párrafos</label>
          <input type="number" id="lig-paragraphs" class="form-control" value="3" min="1" max="50">
        </div>
        <div class="form-group">
          <label class="form-label">Palabras/párrafo</label>
          <input type="number" id="lig-words" class="form-control" value="30" min="5" max="200">
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" id="lig-generate">Generar</button>
        <button class="btn btn-secondary" id="lig-copy">Copiar</button>
        <button class="btn btn-outline" id="lig-download">Descargar .txt</button>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Resultado</label>
        <textarea id="lig-output" class="form-control" rows="12" readonly style="line-height:1.8;"></textarea>
      </div>
      <div class="flex gap-4" style="font-size:12px;color:var(--color-text-muted);">
        <span id="lig-word-count">Palabras: 0</span>
        <span id="lig-char-count">Caracteres: 0</span>
        <span id="lig-para-count">Párrafos: 0</span>
      </div>
    </div>`;

  const typeSelect = document.getElementById('lig-type');
  const paragraphsInput = document.getElementById('lig-paragraphs');
  const wordsInput = document.getElementById('lig-words');
  const generateBtn = document.getElementById('lig-generate');
  const output = document.getElementById('lig-output');
  const copyBtn = document.getElementById('lig-copy');
  const downloadBtn = document.getElementById('lig-download');
  const wordCountEl = document.getElementById('lig-word-count');
  const charCountEl = document.getElementById('lig-char-count');
  const paraCountEl = document.getElementById('lig-para-count');

  if (!generateBtn || !output) return;

  function doGenerate() {
    const type = typeSelect.value;
    const paragraphs = Math.max(1, Math.min(50, parseInt(paragraphsInput.value) || 3));
    const wordsPerPara = Math.max(5, Math.min(200, parseInt(wordsInput.value) || 30));
    const text = generateText(type, paragraphs, wordsPerPara);
    output.value = text;

    const wc = getWordCount(text);
    const cc = getCharCount(text);
    wordCountEl.textContent = `Palabras: ${wc}`;
    charCountEl.textContent = `Caracteres: ${cc}`;
    paraCountEl.textContent = `Párrafos: ${paragraphs}`;
  }

  generateBtn.addEventListener('click', doGenerate);

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(output.value);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => { copyBtn.textContent = 'Copiar'; }, 2000);
  });

  downloadBtn.addEventListener('click', () => {
    const blob = new Blob([output.value], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lorem-ipsum.txt';
    a.click();
    URL.revokeObjectURL(url);
  });

  doGenerate();
  console.log('Lorem Ipsum Generator initialized');
}
