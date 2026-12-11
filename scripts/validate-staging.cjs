// Run from any directory with node scripts/validate-staging.cjs.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const staging = path.join(root, 'question-staging');
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const existing = new Set();
for (const dir of ['', 'dev']) {
  const context = vm.createContext({});
  for (const [file, list] of [
    ['questions.js', '[...bank, ...kidsBank, ...adultBank]'],
    ['trivia-shortlist.js', 'triviaShortlist'],
    ['imported-trivia.js', 'importedTrivia'],
  ]) {
    const location = path.join(root, dir, file);
    if (!fs.existsSync(location)) continue;
    const rows = vm.runInContext(fs.readFileSync(location, 'utf8') + '\n;' + list, context);
    for (const row of rows) {
      for (const clue of file === 'questions.js' ? row.slice(1) : row.slice(1, 2)) {
        if (clue) existing.add(normalize(clue));
      }
    }
  }
}
const seen = new Map();
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const totals = [0, 0, 0];
for (const name of fs.readdirSync(staging).filter(name => /^original-batch-\d+\.json$/.test(name)).sort()) {
  const batch = JSON.parse(fs.readFileSync(path.join(staging, name)));
  const counts = [0, 0, 0];
  const initials = counts.map(() => new Set());
  const problems = [];
  for (const [i, row] of batch.rows.entries()) {
    const location = name + ' row ' + (i + 1);
    if (!Array.isArray(row) || row.length !== 3 || typeof row[0] !== 'string' ||
        !/^[A-Z]+$/.test(row[0]) || ![0, 1, 2].includes(row[1]) ||
        typeof row[2] !== 'string' || !row[2].trim()) {
      problems.push(location + ' has invalid fields');
      continue;
    }
    const [answer, difficulty, clue] = row;
    counts[difficulty]++;
    totals[difficulty]++;
    initials[difficulty].add(answer[0]);
    const key = normalize(clue);
    if (seen.has(key)) problems.push(location + ' repeats ' + seen.get(key));
    if (existing.has(key)) problems.push(location + ' matches an existing app clue');
    seen.set(key, location);
  }
  const missing = initials.map(set => [...alphabet].filter(c => !set.has(c)).join(''));
  if (batch.rows.length === 1000 && (counts.join() !== '400,400,200' || missing.some(Boolean))) {
    problems.push(name + ' fails target split or per-difficulty alphabet coverage');
  }
  console.log(JSON.stringify({name, counts, missing, problems}));
  if (problems.length) process.exitCode = 1;
}
console.log(JSON.stringify({totals}));
