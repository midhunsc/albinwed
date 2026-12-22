# Christian Wedding Invitation Website

A mobile-first, timeless Christian wedding invitation website built in pure static HTML, CSS, and JavaScript — styled in an **Alabaster Ivory, Botanical Sage & Champagne Gold** cathedral theme, ready for one-click deployment on **GitHub Pages**.

## ✨ Features

- **Christian Wedding Aesthetic**: Delicate Cross & olive-branch SVG motifs, Bible verse header (*Mark 10:9*), cathedral-arch event cards, and a serene ivory/sage/gold palette.
- **Single-File Customization**: Edit everything (names, Bible verse, couple photo, wedding date, venues, Google Maps links, and phone numbers) inside `config.js`.
- **Live Countdown Timer**: Counts down to **Saturday, 30 January 2027** with a one-tap **Save the Date (`.ics`)** calendar download.
- **Smooth Animations**: Preloader, scroll progress bar, Ken Burns hero zoom, subtle scroll parallax, and scroll-reveal cards.
- **Zero-Build GitHub Pages Deployment**: No Node.js, bundlers, or build steps required.

---

## 🛠 How to Customize

Open **`config.js`** and edit the fields you want to change:

1. **Couple Names**: Update `groomName`, `brideName`, and `shortNames`.
2. **Bible Verse**: Update `bibleVerse` and `bibleReference` at the top (and `footerVerse` / `footerReference` at the bottom).
3. **Couple Photo**:
   - Place your real couple photo in the `assets/` folder (e.g., `assets/couple.jpg`).
   - In `config.js`, change `couplePhoto: "assets/couple.svg"` to `couplePhoto: "assets/couple.jpg"`.
   - *Tip*: A vertical portrait photo with some clean space above your heads frames best behind the invitation title!
4. **Google Maps Links & Venues**:
   - In `config.js` under `events`, replace each `mapUrl` with your exact Google Maps share link (e.g. `https://maps.app.goo.gl/...`).
   - You can keep both **Holy Matrimony** and **Wedding Reception**, or remove one card if you only need a single event.
5. **Contact Phone Numbers**: Update the `contacts` array in `config.js`.

---

## 🚀 Easy Deployment on GitHub Pages

### Option A: Automatic Deploy via GitHub Actions (Included)
1. Create a new **public** repository on GitHub (e.g., `wedding-invitation`).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (or **Deploy from a branch → `main` / `(root)`**).
4. Within ~1 minute, your live invitation URL will be ready at:
   `https://<your-username>.github.io/<your-repo>/`

### Preview Locally
Simply double-click `index.html`, or run a quick local server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.
