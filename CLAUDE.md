# History of Dance: rules for Claude Code

- Read PLAN.md before any new work. The dance page template and style guide there are binding.
- Audience: a ballet and tap student aged 9 to 11. Respectful, specific, never babyish.
- No em dashes. Avoid unneeded hyphens. British spelling.
- Every video has a tier (village, stage, theatre). Never mark a video approved; only Marcin does.
- Search for footage in the dance's own language and script, not only English.
- Warn when a candidate is a famous adaptation (Nutcracker, Kilar, Offenbach, Zorba, Riverdance).
- Every iframe: youtube-nocookie.com, referrerpolicy="strict-origin-when-cross-origin", start and end set.
- Run scripts/check_videos.py before every deploy and report anything not "ok".
- Contested origins: say so in one sentence in the main text; detail in teacher notes with sources.
- Pictures: Wikimedia Commons public domain or CC only; store credit and licence.
- Test every page at tablet sizes in landscape and portrait before calling it done.

## Project notes

- Marcin is learning to code: explain each step in plain language.
- Videos are always shown through `src/components/VideoCard.astro`; never write a YouTube iframe by hand.
- Dance pages show only videos whose `approved` field holds a date. Unapproved clips may appear only on the test page, marked as such.
- Every page keeps `<meta name="robots" content="noindex">` (set in `src/layouts/Base.astro`).
- Links inside the site must start with `import.meta.env.BASE_URL`, because GitHub Pages serves the site from a subfolder.
- Commands: `npm run dev` (local preview), `npm run build`, `python3 scripts/check_videos.py` (needs `pip install pyyaml`; it also runs in the GitHub deploy workflow). The cloud environment "dance-history" allows YouTube, Wikipedia, Wikimedia Commons, wolnelektury.pl, tance.edu.pl, nimit.pl and ich.unesco.org; culture.pl refuses automated reading.
- Research briefs live in `research/NN-dance.md` (one per class). Write the brief first; build the page only after Marcin has answered its questions and approved clips.
- Never invent clip start times or "look for" prompts: Marcin sets them after watching.
