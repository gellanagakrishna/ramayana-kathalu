// Validate all parts of every book and wire new part files into index.html.
// Usage: node tools/add-part.mjs        (checks everything, adds missing <script> tags, bumps ?v=)
//
// Books and where their part files live:
//   ramayana     js/stories.js (parts 1–5) + js/parts/NN.js
//   mahabharata  js/mahabharata/NN.js   (each file: window.STORIES.push({ bookId: "mahabharata", ... }))
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const ctx = { window: {} };
vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });

const PART_DIRS = ["js/parts", "js/mahabharata"];

load("js/books.js");
load("js/roadmap.js");
load("js/roadmap-mahabharata.js");
load("js/stories.js");
const partFiles = [];
for (const dir of PART_DIRS) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).filter((f) => /^\d+\.js$/.test(f)).sort()) {
    load(`${dir}/${f}`);
    partFiles.push(`${dir}/${f}`);
  }
}

const books = ctx.window.BOOKS.map((b) => b.id);
const roadmap = ctx.window.ROADMAP.map((r) => Object.assign({ bookId: "ramayana" }, r));
const stories = ctx.window.STORIES.map((s) => Object.assign({ bookId: "ramayana" }, s));
const errors = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
const seen = new Set();
for (const s of stories) {
  const at = `${s.bookId} part ${s.id}`;
  need(books.includes(s.bookId), `${at}: unknown bookId`);
  need(!seen.has(`${s.bookId}:${s.id}`), `${at}: duplicate id`); seen.add(`${s.bookId}:${s.id}`);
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
  need(roadmap.some((r) => r.bookId === s.bookId && r.id === s.id), `${at}: not in roadmap`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

// `node tools/add-part.mjs --export-te` prints the Telugu listen text of every part as JSON
// (used by tools/make-audio.py to record the Telugu audio).
if (process.argv.includes("--export-te")) {
  const clean = (t) => t.replace(/\[[^\]]*\]/g, " ").replace(/[“”"]/g, "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/\s+/g, " ").trim();
  const out = stories.map((s) => ({ key: `${s.bookId}:${s.id}`, book: s.bookId, id: s.id, paras: s.listen.te.map(clean) }));
  process.stdout.write(JSON.stringify(out));
  process.exit(0);
}

// Wire part files into index.html and bump the cache version.
const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const marker = "  <!-- PARTS:";
let changed = false;
for (const f of partFiles) {
  if (!html.includes(`${f}?`)) {
    html = html.replace(marker, `  <script src="${f}?v=1"></script>\n${marker}`);
    changed = true;
  }
}
const v = Math.max(...[...html.matchAll(/\?v=(\d+)/g)].map((m) => +m[1])) + 1;
html = html.replace(/\?v=\d+/g, `?v=${v}`);
fs.writeFileSync(indexPath, html);

console.log(`OK: ${stories.length} parts valid. index.html ${changed ? "updated" : "unchanged"}, assets ?v=${v}.`);
for (const book of books) {
  const plan = roadmap.filter((r) => r.bookId === book);
  if (!plan.length) continue;
  const have = stories.filter((s) => s.bookId === book).map((s) => s.id).sort((x, y) => x - y);
  const next = plan.find((r) => !have.includes(r.id));
  console.log(`  ${book}: ${have.length}/${plan.length} written` + (next ? `; next: part ${next.id} — ${next.titleEn} (${next.sargas})` : "; complete"));
}
