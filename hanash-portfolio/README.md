# Hanash Wanis A F · Portfolio

A fast, static portfolio website (plain HTML/CSS/JS, no build step). All content lives in **one file: `data.js`**.

## Files

| File | Purpose |
|---|---|
| `data.js` | ✏️ All your content (the only file you edit) |
| `index.html`, `style.css`, `script.js` | Layout, design, animations |
| `assets/photo.jpg` | Your profile photo (replace with a new one of the same name) |
| `vercel.json` | Vercel config |

## Preview locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (one-time, ~5 minutes)

1. Create a new **public** repo on GitHub named `portfolio`, e.g. `github.com/hanashwanis/portfolio`.
2. Upload everything in this folder (drag and drop in the GitHub web UI → *Add file → Upload files*), then commit.
3. Go to [vercel.com](https://vercel.com) → **Sign up with GitHub** → *Add New → Project* → import `portfolio`.
4. Framework preset: **Other**. Leave build/output settings empty. Click **Deploy**.
5. You get a public link like `https://portfolio-xxxx.vercel.app`. In *Settings → Domains* you can shorten it (e.g. `hanash-wanis.vercel.app`).

## Updating it later (only you can)

Only your GitHub account can push changes, so only you can edit the site.

1. Open `data.js` in your repo on GitHub → click the ✏️ pencil icon.
2. Edit text, or copy an existing `{ ... }` block to add a new project, internship or certificate.
3. Click **Commit changes**. Vercel redeploys automatically within about 30 seconds.

### Things to fill in
- **Valentius Kryptix**: add your role and what you're doing (`experience[0].points`).
- **Technonauts** and **NoviTech AI** internships: add dates and bullet points.
- **Projects**: paste GitHub / live demo URLs into `code` and `demo` for each project; the buttons appear automatically.

### Privacy note
Your phone number is intentionally not shown on the public site (it attracts spam). Your email is shown. To add the phone, add a `phone` entry and a line in `script.js`, or just mention it in your résumé.
