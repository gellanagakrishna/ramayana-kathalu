// Validate all parts and wire new part files into index.html.
// Usage: node tools/add-part.mjs        (checks everything, adds missing <script> tags, bumps ?v=)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const ctx = { window: {} };
vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });

load("js/roadmap.js");
load("js/stories.js");
const partDir = path.join(root, "js/parts");
const partFiles = fs.existsSync(partDir) ? fs.readdirSync(partDir).filter((f) => /^\d+\.js$/.test(f)).sort() : [];
partFiles.forEach((f) => load(`js/parts/${f}`));

const stories = ctx.window.STORIES;
const errors = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
const ids = new Set();
for (const s of stories) {
  const at = `part ${s.id}`;
  need(!ids.has(s.id), `${at}: duplicate id`); ids.add(s.id);
  for (const k of ["book", "title", "titleEn", "sargas", "emoji", "next"]) need(typeof s[k] === "string" && s[k], `${at}: missing ${k}`);
  need(Array.isArray(s.listen?.te) && s.listen.te.length >= 10, `${at}: listen.te needs 10+ paragraphs`);
  need(Array.isArray(s.listen?.en) && s.listen.en.length >= 3, `${at}: listen.en needs 3+ paragraphs`);
  need(s.little?.lines?.length >= 4 && s.little.chant && s.little.lesson && s.little.lessonEn, `${at}: little incomplete`);
  const b = s.big || {};
  need(b.summary && b.summaryEn && b.characters?.length >= 3, `${at}: big summary/characters incomplete`);
  need(b.verse?.source && b.verse?.text && b.verse?.meaning && b.verse?.meaningEn, `${at}: verse incomplete`);
  need(b.lesson?.title && b.lesson?.te && b.lesson?.en && b.lesson?.today, `${at}: lesson incomplete`);
  const d = s.india || {};
  need(d.places?.length >= 2 && d.festivals?.length && d.culture?.length && d.versions?.length && d.original && d.later, `${at}: india incomplete`);
  const a = s.activity || {};
  need(a.quiz?.length === 3 && a.craft?.title && a.craft?.text && a.dinner?.te && a.dinner?.en, `${at}: activity incomplete`);
  need(ctx.window.ROADMAP.some((r) => r.id === s.id), `${at}: not in roadmap`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

// Wire part files into index.html and bump the cache version.
const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const marker = "  <!-- PARTS:";
let changed = false;
for (const f of partFiles) {
  if (!html.includes(`js/parts/${f}`)) {
    html = html.replace(marker, `  <script src="js/parts/${f}?v=1"></script>\n${marker}`);
    changed = true;
  }
}
const v = Math.max(...[...html.matchAll(/\?v=(\d+)/g)].map((m) => +m[1])) + 1;
html = html.replace(/\?v=\d+/g, `?v=${v}`);
fs.writeFileSync(indexPath, html);

const written = [...ids].sort((x, y) => x - y);
const next = ctx.window.ROADMAP.find((r) => !ids.has(r.id));
console.log(`OK: ${written.length} parts valid (${written.join(", ")}). index.html ${changed ? "updated" : "unchanged"}, assets ?v=${v}.`);
console.log(next ? `Next to write: part ${next.id} — ${next.titleEn} (${next.sargas})` : "All roadmap parts are written.");
