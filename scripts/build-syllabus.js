import fs from 'node:fs';
import path from 'node:path';
import { ROOT, STRANDS, BOARDS, loadBrowserData, parseCSV, splitList, slug } from './lib.js';

const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/build-syllabus.js syllabus-src/cbse.csv [--allow-untagged]');
  process.exit(1);
}
const allowUntagged = process.argv.includes('--allow-untagged');

const data = loadBrowserData(['data/concepts.js', 'data/journeys.js']);
const conceptIds = new Set(Object.keys(data.BL_CONCEPTS || {}));
const journeyIds = new Set(Object.keys(data.BL_JOURNEYS || {}));

const records = parseCSV(fs.readFileSync(path.resolve(input), 'utf8'));
const errors = [];
const warnings = [];
const seen = new Set();
const byBoard = {};

records.forEach((r, i) => {
  const line = i + 2;
  const board = (r.board || '').toUpperCase();
  const cls = Number(r.class);
  const strand = (r.strand || '').toLowerCase();
  const chapter = (r.chapter || '').replace(/\s+/g, ' ');
  if (!BOARDS.includes(board)) errors.push(`line ${line}: board must be CBSE or ICSE, got "${r.board}"`);
  if (!Number.isInteger(cls) || cls < 1 || cls > 12) errors.push(`line ${line}: class must be 1-12, got "${r.class}"`);
  if (!STRANDS.includes(strand)) errors.push(`line ${line}: strand must be one of ${STRANDS.join('/')}, got "${r.strand}"`);
  if (!chapter) errors.push(`line ${line}: chapter is empty`);
  const concepts = splitList(r.concepts);
  concepts.forEach(c => { if (!conceptIds.has(c)) errors.push(`line ${line}: unknown concept "${c}" (see data/concepts.js)`); });
  if (!concepts.length) (allowUntagged ? warnings : errors).push(`line ${line}: "${chapter}" has no concepts`);
  const journey = (r.journey || '').trim();
  if (journey && !journeyIds.has(journey)) errors.push(`line ${line}: unknown journey "${journey}" (see data/journeys.js)`);
  const id = `${board.toLowerCase()}-${cls}-${strand}-${slug(chapter)}`;
  if (seen.has(id)) errors.push(`line ${line}: duplicate chapter ${id}`);
  seen.add(id);
  (byBoard[board] = byBoard[board] || []).push([cls, r.subject || strand, strand, chapter, r.notation || '', concepts, journey || null, (r.area || '').trim() || null]);
});

warnings.forEach(w => console.warn('warn:', w));
if (errors.length) {
  errors.forEach(e => console.error('error:', e));
  console.error(`\n${errors.length} error(s). Nothing written.`);
  process.exit(1);
}

for (const [board, rows] of Object.entries(byBoard)) {
  rows.sort((a, b) => a[0] - b[0] || STRANDS.indexOf(a[2]) - STRANDS.indexOf(b[2]));
  const lower = board.toLowerCase();
  const body = rows.map(r => '    ' + JSON.stringify(r)).join(',\n');
  const out = `(function () {
  const rows = [
${body}
  ];
  window.BL_SYLLABUS = window.BL_SYLLABUS || {};
  window.BL_SYLLABUS.${board} = {
    board: '${board}',
    source: ${JSON.stringify(`Official ${board} syllabus, built from ${path.basename(input)} on ${new Date().toISOString().slice(0, 10)}.`)},
    isSample: false,
    rows: rows.map(([cls, subject, strand, chapter, f, concepts, journey, area]) => ({
      id: \`${lower}-\${cls}-\${strand}-\${chapter.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}\`,
      board: '${board}', cls, subject, strand, chapter, f, concepts, journey: journey || null, area: area || null
    }))
  };
})();
`;
  const file = path.join(ROOT, 'data', 'syllabus', `${lower}.js`);
  fs.writeFileSync(file, out);
  const tagged = rows.filter(r => r[5].length).length;
  console.log(`${board}: ${rows.length} chapters (${tagged} tagged, ${rows.filter(r => r[6]).length} with journeys) -> ${path.relative(ROOT, file)}`);
}
