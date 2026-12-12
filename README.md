# Maria Subhan — Portfolio

React + Vite + React Three Fiber + Framer Motion. Light (ivory/gold/silver) and dark (black/silver/indigo) themes — use the sun/moon button in the navbar.

## Run locally
1. `npm install`
2. `npm run dev` → open the printed localhost address
3. `npm run build` creates the production folder `dist`

## Deploy on Vercel (free)
1. Put this folder on GitHub (new repository → upload / push; `node_modules` and `dist` are git-ignored).
2. vercel.com → Add New → Project → import that repository. Framework preset: **Vite** (auto-detected). Click Deploy.
3. `vercel.json` already makes the project pages (`/projects/...`) work on refresh.
4. Optional: add your own domain under Project → Settings → Domains.

## Is there a database?
No — none is needed.
- All content (projects, skills, experience, links) lives in `src/data/*.js` and `src/config/site.js`. Edit, push to GitHub, Vercel redeploys.
- **Contact form:** messages are forwarded to your email by FormSubmit (formsubmit.co), no server or database. The first message you (or anyone) sends triggers a one-time activation email from FormSubmit to `mariasubhan789@gmail.com` — open it and click Activate (check Spam). After that every message arrives in your inbox.
- Want a real database/backend later? Set `VITE_API_URL` (see `.env.example`) and the form will POST to `${VITE_API_URL}/api/contact`.

## Where things are
- `src/config/site.js` — name, email, links, intro text
- `src/data/projects.js` — projects (each has a `github` link; set it to the repo URL)
- `public/pic.jpg` — your portrait (replace with your original photo, same name)
- `public/Maria-Subhan-CV.pdf` — your CV (replace to update the Download button)
- `public/projects/*.svg` — concept illustrations; swap for real screenshots any time (change `image` in `projects.js`)
- `src/styles/base.css` — colour tokens for both themes
