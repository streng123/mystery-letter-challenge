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
const target = [400, 400, 200];
const expectedSize = target.reduce((sum, count) => sum + count, 0);
const completedStatuses = new Set(['reviewed', 'editorial_reviewed']);
const minPerLetter = 3;
const lengthWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen', 'twenty'];
const totals = [0, 0, 0];
for (const name of fs.readdirSync(staging).filter(name => /^original-batch-\d+\.json$/.test(name)).sort()) {
  const batch = JSON.parse(fs.readFileSync(path.join(staging, name)));
  const counts = [0, 0, 0];
  const initials = counts.map(() => new Map());
  const seenAnswers = new Map();
  const problems = [];
  if (!Array.isArray(batch.rows)) {
    console.log(JSON.stringify({name, problems: [name + ' has no rows array']}));
    process.exitCode = 1;
    continue;
  }
  if (!Array.isArray(batch.target) || batch.target.join() !== target.join()) {
    problems.push(name + ' must declare the 400/400/200 target');
  }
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
    const initial = answer[0];
    initials[difficulty].set(initial, (initials[difficulty].get(initial) || 0) + 1);
    if (seenAnswers.has(answer)) problems.push(location + ' repeats answer ' + answer + ' from ' + seenAnswers.get(answer));
    seenAnswers.set(answer, location);
    const key = normalize(clue);
    if (!key) problems.push(location + ' has no letters or digits in its clue');
    // Check explicit length hints (e.g. “six-letter word”), not numbers in examples.
    for (const [, length] of clue.toLowerCase().matchAll(/\b([a-z]+|[0-9]+)[ -]letter\b/g)) {
      const n = /^\d+$/.test(length) ? Number(length) : lengthWords.indexOf(length);
      if (n >= 0 && n !== answer.length) problems.push(location + ' gives the wrong letter count');
    }
    if (seen.has(key)) problems.push(location + ' repeats ' + seen.get(key));
    if (existing.has(key)) problems.push(location + ' matches an existing app clue');
    seen.set(key, location);
  }
  const missing = initials.map(set => [...alphabet].filter(c => !set.has(c)).join(''));
  const belowMinimum = initials.map(map => [...alphabet].filter(c => (map.get(c) || 0) < minPerLetter).join(''));
  const complete = completedStatuses.has(batch.status) || batch.rows.length >= expectedSize;
  if (complete && (batch.rows.length !== expectedSize || counts.join() !== target.join())) {
    problems.push(name + ' must contain exactly 1,000 clues split 400/400/200');
  }
  if (complete && belowMinimum.some(Boolean)) {
    problems.push(name + ' needs at least three distinct answers per starting letter per tier: ' + JSON.stringify(belowMinimum));
  }
  console.log(JSON.stringify({name, counts, missing, belowMinimum, problems}));
  if (problems.length) process.exitCode = 1;
}
console.log(JSON.stringify({totals}));
