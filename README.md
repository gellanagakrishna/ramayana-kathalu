# రామాయణ కథలు · Ramayana Stories for Kids

Valmiki Ramayana told in simple Telugu (with English) for children ages 3–8 and their families.

**Live site:** https://gellanagakrishna.github.io/ramayana-kathalu/

## What's in each part
- 🎧 **వినండి / Listen**: choose how to hear the story:
  - 🔊 **The app reads it aloud**: Telugu or English text-to-speech, with the current paragraph highlighted
  - 📖 **I'll tell it**: storyteller mode for a parent, with big text one paragraph at a time, 🎭 voice tips, Next/Back (tap, → or Space), and a full-screen option
- 👧 **3 ఏళ్ళు**: a short version, a chant to say together, and one simple lesson
- 📖 **8 ఏళ్ళు**: summary, characters, one verse from the original text with its meaning, and a lesson
- 🗺️ **భారతదేశం**: real places, festivals, Telugu culture, and other versions of the story, marked as original text or later/folk tradition
- 🎨 **ఆటలు**: quiz with tap-to-reveal answers, a craft, and a dinner-table question

## Parts so far
1. రామాయణం ఎలా పుట్టింది? · How the Ramayana Began (Bala Kanda, sargas 1–4)
2. నలుగురు రాకుమారుల జననం · Birth of the Four Princes (Bala Kanda, sargas 5–18)
3. విశ్వామిత్రుడితో అడవికి · Into the Forest with Vishwamitra (Bala Kanda, sargas 18–30)
4. మిథిలకు ప్రయాణం: గంగ, అహల్య · The Road to Mithila: Ganga and Ahalya (Bala Kanda, sargas 31–51)
5. శివ ధనుస్సు, సీతారామ కల్యాణం · Shiva's Bow and Sita–Rama's Wedding (Bala Kanda, sargas 51–77)

The full plan of 30 parts and how to add the next one are in [ROADMAP.md](ROADMAP.md).

## Adding a new part
Parts 1–5 are in [`js/stories.js`](js/stories.js); later parts each live in `js/parts/NN.js`. See [ROADMAP.md](ROADMAP.md) for the steps (`node tools/add-part.mjs` validates the parts and wires them in).

## Read-aloud tip
Telugu read-aloud needs a Telugu voice on the device. Android/Chrome usually has one; on Windows add Telugu under *Settings → Time & language → Speech*.

## Run locally
```
python -m http.server 8000
```
Then open http://localhost:8000. It's a plain static site with no build step, deployed by GitHub Pages from `main`.
