const fs = require('fs');
const f = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + f, 'utf8').split('\n');
if (lines[lines.length - 1] === '') lines.pop();
function longest(s) {
  const t = '#' + s.split('').join('#') + '#';
  const p = new Array(t.length).fill(0);
  let c = 0, r = 0, best = 0;
  for (let i = 0; i < t.length; i++) {
    if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
    while (i + p[i] + 1 < t.length && i - p[i] - 1 >= 0 && t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;
    if (i + p[i] > r) { c = i; r = i + p[i]; }
    if (p[i] > best) best = p[i];
  }
  return best;
}
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + f.replace(/\.in$/, '.out'), lines.map(longest).join('\n') + '\n');
