# Risa's Birthday: Your Ticket to Los Cabos

Standalone static copy of the interactive invitation. Plain HTML, CSS and JavaScript: no build step, no dependencies, no login.

```
index.html          the invitation (all 7 slides)
assets/styles.css   the dark boarding-pass design
assets/app.js       slide flow, choices, itinerary, confetti
assets/*.jpg        all photos (stored locally, nothing is hotlinked)
README.md           this file
```

All paths are relative, so it works at a GitHub Pages project URL such as `https://<user>.github.io/<repo>/`.

## Try it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ in a browser.

## Upload to GitHub

1. On GitHub, create a new repository (for example `risa-birthday`). Public repositories can use GitHub Pages on free accounts.
2. Unzip this folder and upload its contents ( `index.html`, `README.md` and the `assets` folder) to the root of the repository, either with **Add file > Upload files** on github.com or with git:

   ```bash
   git init
   git add .
   git commit -m "Risa's birthday invitation"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

   `index.html` must sit at the root of the repository, not inside another folder.

## Turn on GitHub Pages

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait a minute or two and reload the Pages settings. The live link appears there: `https://<user>.github.io/<repo>/`.

## Notes

- Anyone who has the link can open the site. GitHub Pages has no built-in password.
- At the end, Risa sees her three picks and is asked to screenshot that screen and send it to David on iMessage. The site does not send anything by itself.
