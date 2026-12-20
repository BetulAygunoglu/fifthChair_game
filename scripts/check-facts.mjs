// Guards the character "fact sheet" so cross-checking stays fair.
//
// Rule of the game: a real person's facts stay the same everywhere; the
// machine's facts quietly drift. For each character we keep ONE anchor fact:
//   truth - the name/place every record agrees on (phone, letter, ...)
//   slips - the wrong names/places the machine says out loud instead
//
// Human lines must never contain a slip, and must repeat the truth in the chat,
// on the phone, and in the letter or hiding clue. The machine's lines must
// contain both the truth and a slip, and its chat must carry one of them so
// the player has something to compare its probes against.
//
// Run with: npm run check:facts
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const SHEET = {
  mara: { anchor: "brother", truth: "Marcus", slips: ["Danny"] },
  elias: { anchor: "sister", truth: "Anna", slips: ["Priya"] },
  june: { anchor: "sister", truth: "Bea", slips: ["Lou"] },
  victor: { anchor: "daughter", truth: "Kate", slips: ["Megan"] },
  ren: { anchor: "mum's city", truth: "Leeds", slips: ["Bristol", "Manchester"] },
};
const IDS = Object.keys(SHEET);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(root, "src", "App.tsx"), "utf8");

function between(startMarker, endMarker) {
  const a = src.indexOf(startMarker);
  const b = src.indexOf(endMarker, a + 1);
  if (a < 0 || b < 0) throw new Error(`Cannot find ${startMarker} .. ${endMarker}`);
  return src.slice(a, b);
}
const charactersBlock = between("const CHARACTERS: Character[]", "const POOLS");
const poolsBlock = between("const POOLS:", "const TOPIC_AI");
const aiProbesBlock = between("const AI_PROBES", "/* Humans with equally");

function slice(block, startMarker, nextMarker) {
  const a = block.indexOf(startMarker);
  if (a < 0) throw new Error("Missing " + startMarker);
  const b = nextMarker ? block.indexOf(nextMarker, a + 1) : block.length;
  return block.slice(a, b < 0 ? block.length : b);
}
function neighbours(id) {
  const i = IDS.indexOf(id);
  return { next: IDS[i + 1] };
}

// Top-level fields of one Character object: { fieldName: rawText }.
function characterFields(id) {
  const { next } = neighbours(id);
  const seg = slice(
    charactersBlock,
    `\n    id: "${id}"`,
    next ? `\n    id: "${next}"` : null,
  );
  const marks = [...seg.matchAll(/\n    (\w+):/g)];
  const fields = {};
  marks.forEach((m, i) => {
    fields[m[1]] = seg.slice(m.index, marks[i + 1] ? marks[i + 1].index : seg.length);
  });
  return fields;
}
function poolText(id, which) {
  const { next } = neighbours(id);
  const seg = slice(poolsBlock, `\n  ${id}: {`, next ? `\n  ${next}: {` : null);
  const m = seg.match(new RegExp(`\\n    ${which}: \\[([\\s\\S]*?)\\n    \\],`));
  return m ? m[1] : "";
}
function aiProbeText(id) {
  const { next } = neighbours(id);
  return slice(aiProbesBlock, `\n  ${id}: {`, next ? `\n  ${next}: {` : null);
}
function topicHumanText(fields) {
  const t = fields.topic || "";
  return [...t.matchAll(/human:\s*\n?\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g)]
    .map((m) => m[1])
    .join("\n");
}

const has = (text, token) => new RegExp(`\\b${token}\\b`).test(text);
let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("   FAIL  " + msg);
};
const ok = (msg) => console.log("   ok    " + msg);

for (const id of IDS) {
  const { anchor, truth, slips } = SHEET[id];
  const f = characterFields(id);
  console.log(`\n${id}  (${anchor}: ${truth}; machine slips: ${slips.join(", ")})`);

  const humanChat = poolText(id, "h") + "\n" + topicHumanText(f);
  const humanGroups = {
    chat: humanChat,
    phone: f.phoneHuman || "",
    letter: f.letterHuman || "",
    hiding: f.hidingHuman || "",
  };
  const humanAll =
    Object.values(f)
      .filter((_, i) => /Human:/.test(Object.values(f)[i].slice(0, 40)))
      .join("\n") +
    "\n" +
    humanChat;

  // Human: never a slip.
  const humanSlips = slips.filter((s) => has(humanAll, s));
  if (humanSlips.length) fail(`human lines contain slip(s): ${humanSlips.join(", ")}`);
  else ok("human lines contain no slips");

  // Human: truth repeated in chat, phone, and letter-or-hiding.
  const where = {
    chat: has(humanGroups.chat, truth),
    phone: has(humanGroups.phone, truth),
    "letter or hiding":
      has(humanGroups.letter, truth) || has(humanGroups.hiding, truth),
  };
  for (const [place, found] of Object.entries(where))
    found ? ok(`human says "${truth}" in ${place}`) : fail(`human never says "${truth}" in ${place}`);

  // Human phone: every one of the 3 variants should carry the truth, since
  // the variant shown is random.
  const phoneVariants = (f.phoneHuman || "")
    .split("\n")
    .filter((l) => /^\s{6}["']/.test(l));
  const missing = phoneVariants.filter((l) => !has(l, truth)).length;
  missing === 0 && phoneVariants.length
    ? ok(`all ${phoneVariants.length} human phone variants carry "${truth}"`)
    : fail(`${missing} of ${phoneVariants.length} human phone variants lack "${truth}"`);

  // Machine: has both truth and a slip somewhere, and names one in chat.
  const aiAll = poolText(id, "a") + "\n" + aiProbeText(id);
  const aiChat = poolText(id, "a");
  has(aiAll, truth) ? ok(`machine records say "${truth}"`) : fail(`machine never says "${truth}"`);
  slips.some((s) => has(aiAll, s))
    ? ok("machine says a slip out loud")
    : fail("machine never says a slip");
  [truth, ...slips].some((t) => has(aiChat, t))
    ? ok("machine's chat names the anchor (players can compare against probes)")
    : fail("machine's chat never names the anchor");
}

console.log(failures ? `\n${failures} problem(s) found.` : "\nAll fact-sheet checks passed.");
process.exit(failures ? 1 : 0);
