# Teacher Vibes

The site at teachervibes.org: Tom's AI projects for science teaching.

Plain HTML pages, built with Vite.

- `index.html`: homepage
- `recall-starters/index.html`: how Recall Starters works
- `simulations/index.html`: all the simulations
- `public/simulations/`: the simulations themselves, one self-contained page each. These are copies of Tom's Claude artifacts, so a change to an artifact needs copying here too
- `src/site.css`: styles for every page
- `src/films.js`: starts and stops the animations
- `public/media/`: pictures and animations

Run `npm install`, then `npm run dev` to work on it, or `npm run build` to build it into `dist`.

`public/simulations/language-models/merges.txt` is the GPT-2 token list published by OpenAI (https://github.com/openai/gpt-2, modified MIT licence).

## The old site

The resource-sharing site that was here before is kept on the `old-site` branch. Its data is still in the Supabase project `teacher-artifacts`.
