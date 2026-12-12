// Run from any directory with node scripts/validate-staging.cjs.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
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
// Evaluate only the data and index-building part of the production app. That
// applies the same Kids edits and promotions that players see, not raw staging
// files or saved counts. Read all inputs from a single immutable Git commit.
let playable;
function loadPlayable() {
  const git = (...args) => execFileSync('git', ['-C', root, ...args],
    {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']});
  const revision = git('rev-parse', '--verify', 'origin/main^{commit}').trim();
  const files = new Set(git('ls-tree', '--name-only', revision).trim().split('\n'));
  const context = vm.createContext({localStorage: {getItem: () => null}});
  for (const file of ['questions.js', 'trivia-shortlist.js', 'kids-clues-001.js',
    'kids-clues-002.js', 'kids-easy-edits.js']) {
    if (files.has(file)) vm.runInContext(git('show', revision + ':' + file), context, {filename: file});
  }
  const app = git('show', revision + ':app.js');
  const end = app.indexOf('function swapClue(');
  if (end < 0) throw new Error('Cannot locate the playable Kids index builder');
  const rows = vm.runInContext(app.slice(0, end) + '\n;Object.values(clueIndex.kids).flat()', context);
  if (!Array.isArray(rows) || !rows.length) throw new Error('The playable Kids index is empty');
  return {revision, rows};
}
function checkWholeGame(bank, candidate) {
  const distinct = target.map(() => new Map([...alphabet].map(letter => [letter, new Set()])));
  const add = (answer, tier) => {
    const key = answer.toUpperCase().replace(/[^A-Z]/g, '');
    if (key) distinct[tier].get(key[0]).add(key);
  };
  for (const [answer, ...clues] of bank) {
    for (let tier = 0; tier < target.length; tier++) if (clues[tier]) add(answer, tier);
  }
  for (const [answer, tier] of candidate) add(answer, tier);
  return {
    belowMinimum: distinct.map(map => [...alphabet].filter(letter => map.get(letter).size < minPerLetter).join('')),
    minPerTier: distinct.map(map => Math.min(...[...map.values()].map(answers => answers.size))),
  };
}
const totals = [0, 0, 0];
for (const name of fs.readdirSync(staging).filter(name => /^original-batch-\d+\.json$/.test(name)).sort()) {
  const batch = JSON.parse(fs.readFileSync(path.join(staging, name)));
  const counts = [0, 0, 0];
  const initials = counts.map(() => new Map());
  const seenAnswers = new Map();
  const problems = [];
  const scope = batch.coverageScope ?? 'per_batch';
  let wholeGame;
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
  if (scope !== 'per_batch' && scope !== 'whole_game') {
    problems.push(name + ' has an unsupported coverageScope: ' + scope);
  }
  if (complete && scope === 'per_batch' && belowMinimum.some(Boolean)) {
    problems.push(name + ' needs at least three distinct answers per starting letter per tier: ' + JSON.stringify(belowMinimum));
  }
  if (complete && scope === 'whole_game' && problems.length === 0) {
    try {
      playable ??= loadPlayable();
      wholeGame = {baseline: playable.revision, ...checkWholeGame(playable.rows, batch.rows)};
      if (wholeGame.belowMinimum.some(Boolean)) {
        problems.push(name + ' combined playable bank needs at least three distinct answers per starting letter per tier: ' + JSON.stringify(wholeGame.belowMinimum));
      }
    } catch (err) {
      problems.push(name + ' cannot verify whole-game coverage against origin/main: ' + err.message);
    }
  }
  console.log(JSON.stringify({name, counts, missing, belowMinimum, wholeGame, problems}));
  if (problems.length) process.exitCode = 1;
}
console.log(JSON.stringify({totals}));
