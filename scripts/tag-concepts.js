import fs from 'node:fs';
import path from 'node:path';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { loadBrowserData, parseCSV, toCSV, splitList, COLUMNS } from './lib.js';

const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/tag-concepts.js syllabus-src/cbse.csv  (writes syllabus-src/cbse.tagged.csv)');
  process.exit(1);
}

const data = loadBrowserData(['data/concepts.js']);
const concepts = data.BL_CONCEPTS;
const ids = Object.keys(concepts);
const catalogue = ids.map(id => `- ${id}: ${concepts[id].name} (${concepts[id].form}). ${concepts[id].idea || ''}`).join('\n');

const Tagging = z.object({
  rows: z.array(z.object({
    index: z.number().int(),
    concepts: z.array(z.string()),
    notation: z.string()
  }))
});

const SYSTEM = `You tag school syllabus chapters (CBSE and ICSE, Classes 1 to 12, Maths, Physics, Chemistry, Biology) with concept ids for BridgeLearn.
A concept tag means the chapter actually uses that idea, so a student can be reminded of it from another subject or an earlier class.

Concept catalogue (use only these ids):
${catalogue}

Rules:
- Return 0 to 3 concept ids per chapter. Use an empty list when nothing fits; never invent an id.
- Prefer precision: only tag a concept the chapter clearly relies on.
- "notation" is the chapter's key formula or symbol in under 30 characters (e.g. "y = mx + c", "F = m × a"), or "" if none.
- Return one entry per input index.`;

const client = new Anthropic();
const records = parseCSV(fs.readFileSync(path.resolve(input), 'utf8'));
const todo = records.map((r, i) => ({ r, i })).filter(({ r }) => !splitList(r.concepts).length);
console.log(`${records.length} rows, ${todo.length} need tags`);

const BATCH = 40;
for (let start = 0; start < todo.length; start += BATCH) {
  const chunk = todo.slice(start, start + BATCH);
  const list = chunk.map(({ r, i }) => `${i}. ${r.board} Class ${r.class} ${r.subject} [${r.strand}]: ${r.chapter}`).join('\n');
  const response = await client.messages.parse({
    model: 'claude-opus-5-5',
    max_tokens: 16000,
    system: SYSTEM,
    messages: [{ role: 'user', content: `Tag these chapters:\n${list}` }],
    output_config: { effort: 'low', format: zodOutputFormat(Tagging) }
  });
  if (response.stop_reason === 'refusal' || !response.parsed_output) {
    console.warn(`batch at ${start}: no result (${response.stop_reason}), left untagged`);
    continue;
  }
  for (const t of response.parsed_output.rows) {
    const rec = records[t.index];
    if (!rec) continue;
    const valid = t.concepts.filter(c => ids.includes(c));
    rec.concepts = valid.join(';');
    if (!rec.notation && t.notation) rec.notation = t.notation;
    rec.review = 'check';
  }
  console.log(`tagged ${Math.min(start + BATCH, todo.length)} / ${todo.length}`);
}

const out = path.resolve(input).replace(/\.csv$/i, '') + '.tagged.csv';
fs.writeFileSync(out, toCSV(records, [...COLUMNS, 'review']));
console.log(`Wrote ${out}. Review every row marked "check", then run: node scripts/build-syllabus.js ${path.relative(process.cwd(), out)}`);
