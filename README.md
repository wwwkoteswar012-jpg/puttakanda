# You Have Me, Too 🫂

A handcrafted, interactive 12-chapter digital friendship storybook created especially for **Shambhavi (Putta Kanda)**, from **Your Kote**.

Built cleanly with semantic **HTML5**, **Tailwind CSS**, **Custom CSS**, **Vanilla JavaScript**, and lightweight **SVG illustrations** — with zero tracking, zero analytics, and zero external backend dependencies.

---

## Project Structure

```text
putta-kanda-website/
├── index.html          # All 12 storybook chapters and semantic layout
├── style.css           # Pastel palette, typography, responsive layout & CSS animations
├── script.js           # Chapter navigation, envelope, promise cards, hug, audio & gallery logic
├── README.md           # Documentation & private sharing guide
└── assets/
    ├── illustrations/  # Lightweight decorative SVG artwork
    ├── screenshots/    # Optional folder for real Instagram / WhatsApp screenshots
    ├── icons/          # SVG favicon and UI icons
    └── music/          # Local instrumental background audio (friendship-theme.wav)
```

---

## 1. How to Run the Website Locally

You can run the website locally using any lightweight static server (recommended so audio and relative assets load smoothly):

### Option A — Using Python (built-in)
From inside `putta-kanda-website/`:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option B — Using Node.js
From inside `putta-kanda-website/`:
```bash
npx serve .
```

### Option C — VS Code Live Server
Open the `putta-kanda-website/` folder in VS Code and click **Go Live** using the *Live Server* extension.

---

## 2. How to Edit Personal Messages

All chapter text lives directly inside `index.html`, clearly separated by comment banners:
- `CHAPTER 1 — WELCOME SCREEN` (`#chapter-1`)
- `CHAPTER 2 — WHY I CREATED THIS WEBSITE` (`#chapter-2`)
- `CHAPTER 3 — MYSURU: WHERE OUR BEAUTIFUL FRIENDSHIP BEGAN` (`#chapter-3`)
- ...up through `CHAPTER 12 — FINAL MESSAGE AND FRIENDSHIP HUG` (`#chapter-12`).

To edit any paragraph, heading, quote, or promise card, update the text directly inside the corresponding `<section id="chapter-X">` block in `index.html`.

---

## 3. How to Add Actual Conversation Screenshots

1. Place your image files (`.png`, `.jpg`, `.jpeg`, `.webp`) inside `assets/screenshots/`.
2. Open `script.js` and edit `OPTIONAL_ASSETS` near the top of the file:

```js
const OPTIONAL_ASSETS = {
  instagramScreenshots: [
    { src: 'assets/screenshots/instagram-1.png', alt: 'Our funny Instagram chat' },
  ],
  careScreenshots: [
    { src: 'assets/screenshots/care-1.png', alt: 'Your comforting messages' },
  ],
};
```

- If these arrays are empty or an image file is missing, empty gallery areas remain hidden automatically with zero broken image icons.

---

## 4. How to Add or Change Optional Background Music

A gentle, original royalty-free instrumental loop is already included at `assets/music/friendship-theme.wav`.

To replace it with your own instrumental audio file:
1. Save your `.mp3`, `.wav`, or `.ogg` file inside `assets/music/` (make sure you have permission to use the audio).
2. Update the `<source>` tag inside `index.html` near the bottom (`#bg-music-audio`):
   ```html
   <audio id="bg-music-audio" preload="metadata" loop>
     <source src="assets/music/your-song.mp3" type="audio/mpeg" />
   </audio>
   ```
3. You can adjust the gentle default volume (`0.22`) in `script.js` via `DEFAULT_MUSIC_VOLUME`.
- Music **never autoplays**; it only starts when the visitor clicks **Music: Off**.
- If the audio file is removed or missing, the music control hides gracefully.

---

## 5. How to Change Colours and Animations

### Colours
Edit the CSS variables at the top of `style.css` (`:root`) and matching Tailwind tokens in `index.html`:
- `--lavender`: `#E8DDF5`
- `--skyblue`: `#DCEAF7`
- `--cream`: `#FFF4DF`
- `--softyellow`: `#F8E5A9`
- `--purple`: `#75648F`

### Animations
- All animations are defined cleanly in `style.css` (envelope opening, coffee steam, clock rotation, travel glide, confetti, and chapter transitions).
- Visitors who enable **Reduce Motion** in their device or browser settings (`prefers-reduced-motion: reduce`) automatically receive a calm, static, fully readable experience.

---

## 6. How to Deploy & Share Privately

> **Important Privacy Note:**
> This website contains personal reflections and private messages. **Public hosting on an unauthenticated public URL may expose personal messages to anyone who discovers or receives the link.** Prefer private or access-controlled sharing wherever possible.

### Safer Private Sharing Options
1. **Password-Protected Static Hosting**:
   - **Cloudflare Pages + Cloudflare Access** (restrict access to Shambhavi's email only).
   - **Netlify** (Password Protection on paid plan, or private team preview).
   - **Vercel** with Deployment Protection / authentication enabled.
2. **Private ZIP / Offline Sharing**:
   - Zip the `putta-kanda-website/` folder and send it privately; she can run it locally or open it via a local static server without putting anything on the public internet.
3. **Unlisted Private Deployment Reminder**:
   - `index.html` includes `<meta name="robots" content="noindex, nofollow" />` to discourage search engine indexing, though search directives alone are **not** access control — use real access control if hosting online.
