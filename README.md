# You Have Me, Too 🫂 (React Edition)

A handcrafted, interactive 12-chapter digital friendship storybook created especially for **Shambhavi (Putta Kanda)**, from **Your Kote**.

Built with **React**, **Vite**, **Tailwind CSS**, custom CSS animations, and lightweight SVG illustrations — with zero tracking, zero analytics, and zero external backend dependencies.

---

## Project Structure

```text
putta-kanda-website/
├── index.html                   # Vite entry HTML
├── package.json                 # React, Vite, Tailwind CSS & scripts
├── vite.config.js               # Vite + React + Tailwind plugin configuration
├── server.js                    # Lightweight production static server for `npm start`
├── README.md                    # Documentation & deployment guide
├── public/
│   └── assets/
│       ├── icons/               # favicon.svg, music-note.svg, sparkle.svg, hug.svg
│       ├── illustrations/       # flowers-corner.svg, friendship-stars.svg, mysuru-skyline.svg
│       ├── music/               # friendship-theme.wav
│       └── screenshots/         # Optional folder for real Instagram / WhatsApp screenshots
└── src/
    ├── main.jsx                 # React entry point
    ├── App.jsx                  # Storybook state, chapter routing, keyboard nav & animations
    ├── index.css                # Tailwind CSS theme tokens, paper cards & keyframes
    ├── data/
    │   └── chapters.js          # Structured copy, promises, traits & optional screenshot config
    └── components/
        ├── AmbientSky.jsx       # Floating stars backdrop
        ├── ChapterNav.jsx       # Previous / clickable progress dots / Next footer navigation
        ├── MusicControl.jsx     # Floating non-autoplaying background music toggle
        ├── OptionalGallery.jsx  # Graceful optional screenshot renderer
        ├── illustrations/
        │   └── ChapterArt.jsx   # Lightweight animated SVG components
        └── chapters/            # Chapter01Welcome.jsx .. Chapter12FinalHug.jsx
```

---

## 1. How to Run Locally

```bash
npm install
npm run dev
```
Then open the local URL printed by Vite (usually `http://localhost:5173`).

To test the production build locally:
```bash
npm run build
npm start
```

---

## 2. How to Edit Personal Messages

- Narrative paragraphs live inside `src/components/chapters/Chapter01Welcome.jsx` through `Chapter12FinalHug.jsx`.
- Promises, Mysuru memory cards, appreciation items, traits, friendship ingredients, and original messages live inside `src/data/chapters.js`.

---

## 3. How to Add Actual Conversation Screenshots

1. Save your screenshot images (`.png`, `.jpg`, `.jpeg`, `.webp`) inside `public/assets/screenshots/`.
2. Open `src/data/chapters.js` and register them inside `OPTIONAL_ASSETS`:

```js
export const OPTIONAL_ASSETS = {
  instagramScreenshots: [
    { src: '/assets/screenshots/instagram-1.png', alt: 'Our funny Instagram chat' },
  ],
  careScreenshots: [
    { src: '/assets/screenshots/care-1.png', alt: 'Comforting message from Putta Kanda' },
  ],
};
```

Empty or missing screenshots remain hidden automatically.

---

## 4. How to Add or Change Optional Background Music

A gentle royalty-free instrumental loop is included at `public/assets/music/friendship-theme.wav`.

To replace it:
1. Place your audio file inside `public/assets/music/`.
2. Update the `<source>` path and MIME type inside `src/components/MusicControl.jsx`.
3. Adjust `DEFAULT_MUSIC_VOLUME` in `src/data/chapters.js` if needed.

Music never autoplays and hides gracefully if the audio file is removed.

---

## 5. How to Deploy on Render (or Static Hosts)

### Option A — Render Static Site (Recommended)
- **Root Directory**: *(leave blank)*
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`

### Option B — Render Web Service
If deploying via Render Web Service (using `server.js`):
- **Root Directory**: *(leave blank)*
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

---

## 6. Privacy & Private Sharing

> **Important Privacy Note:**
> This project contains personal letters and private messages. **Public hosting on an unauthenticated public URL may expose personal messages to anyone who has or finds the link.** Prefer private or access-controlled sharing (such as Cloudflare Pages + Cloudflare Access, password-protected hosting, or local sharing) wherever possible.
