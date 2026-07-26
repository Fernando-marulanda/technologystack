const fs = require('fs');
const content = fs.readFileSync('scripts/gen-javascript-cheatsheets.js', 'utf8');
const lines = content.split('\n');
let braceCount = 0;
let parenCount = 0;
let bracketCount = 0;
let inStr = false;
let strChar = '';
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length; j++) {
        const c = line[j];
        if (inStr) {
            if (c === '\\') { j++; continue; }
            if (c === strChar) inStr = false;
        } else {
            if (c === "'" || c === '"') { inStr = true; strChar = c; }
            else if (c === '{') braceCount++;
            else if (c === '}') braceCount--;
            else if (c === '(') parenCount++;
            else if (c === ')') parenCount--;
            else if (c === '[') bracketCount++;
            else if (c === ']') bracketCount--;
        }
    }
    if (braceCount < 0) console.log('Brace underflow at line ' + (i+1) + ': ' + braceCount);
    if (parenCount < 0) console.log('Paren underflow at line ' + (i+1) + ': ' + parenCount);
    if (bracketCount < 0) console.log('Bracket underflow at line ' + (i+1) + ': ' + bracketCount);
}
console.log('Final: braces=' + braceCount + ' parens=' + parenCount + ' brackets=' + bracketCount);
