# Roadmap and how to continue

The full plan is in [`js/roadmap.js`](js/roadmap.js): 30 parts covering the whole Valmiki Ramayana
(Bala → Yuddha Kanda, plus one gentle closing part from the Uttara Kanda for Lava and Kusha).

## Books
- Ramayana: plan in `js/roadmap.js`, parts in `js/stories.js` + `js/parts/NN.js`.
- Mahabharata: plan in `js/roadmap-mahabharata.js`, parts in `js/mahabharata/NN.js`; each part sets `bookId: "mahabharata"`, `book: "వ్యాస మహాభారతం · <parva>"`, and `sargas` holds the parva/chapters.
- A new book: add it to `js/books.js`, add a roadmap file and a parts folder, and add the folder to `PART_DIRS` in `tools/add-part.mjs`.

## To add the next part
1. Run `node tools/add-part.mjs`. It prints which part to write next.
2. Create `js/parts/NN.js` (two digits, e.g. `06.js`) containing `window.STORIES.push({ ... });`
   with the same shape as the parts in `js/stories.js`. Copy one as a template.
3. Run `node tools/add-part.mjs` again. It validates every part, adds the `<script>` tag to
   `index.html`, and bumps the `?v=` cache version.
4. Commit and push to `main`. GitHub Pages deploys automatically.

## Writing rules (from the original request)
- Audience: children aged 8 and 3 listening with parents, in a Telugu family living in the US.
- Simple spoken Telugu, like a grandparent telling a story; explain any hard word straight away.
  Every Telugu section has an English version.
- `listen.te`: a 5–7 minute narration with short sentences, "…" pauses, sound words (ఢమ ఢమ, గల గల),
  and voice cues in `[square brackets]`. Open with "అనగనగా…". End with a one-line recap, then
  "రేపు ఏమి జరిగిందో వినుదాం!". No lists or symbols inside the narration.
- `little`: 4–6 short lines, one chant to say together, one simple lesson.
- `big`: a summary, characters (one fun trait each), **one real verse from Valmiki's text**
  (never invent verses; if unsure of the exact verse number, cite only the sarga), and a lesson
  with an example for school or home.
- `india`: real places (state and what kids would see), festivals, Telugu culture, and other
  versions. Mark clearly which details come from Valmiki's text and which from later or folk
  tradition.
- `activity`: 3 quiz questions (Easy → Medium → Harder), one craft, one dinner question.
- Stay faithful to the text. Keep battles and sad scenes gentle: describe courage, not violence.

## Telugu audio
After writing a part, run `python tools/make-audio.py` to record its Telugu audio (one MP3 per paragraph), then `node tools/add-part.mjs`, then commit the new `audio/` files with the part.
