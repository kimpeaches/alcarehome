# A & L Loving Care Home — Website

"Where your loved ones feel at home."
A simple static website (HTML + CSS + a little JavaScript). No build step needed.

## Folder

```
al-loving-care-home/
├── index.html        ← all the page text
├── gallery.html      ← photo gallery page (51 photos, filter tabs, photo viewer)
├── css/styles.css    ← colors (top of file), layout, hover animations
├── js/main.js        ← scroll fade-ins, mobile menu, contact form
└── assets/images/    ← logo and photos
    └── gallery/      ← full/ (large photos) and thumbs/ (grid previews)
```

## Before going live

Search the project (Ctrl + Shift + F) and replace:
- `YOUR_ACCESS_KEY_HERE`: your Web3Forms key (get it free at https://web3forms.com using aandllovingcarehome@gmail.com, or whichever inbox should get inquiries)
- `[FACILITY LICENSE #]`: the RCFE license number (or delete the line)

## Preview
Right-click `index.html` in VS Code, then choose **Open with Live Server**.

## Publish on GitHub Pages
```bash
git init
git add .
git commit -m "First version of A & L website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/al-loving-care-home.git
git push -u origin main
```
Then on GitHub: **Settings › Pages** → Deploy from a branch → `main` / `(root)` → Save.
For a custom domain, add it under **Custom domain** and point your DNS to GitHub (A records 185.199.108.153 / .109 / .110 / .111 and a `www` CNAME to `YOUR-USERNAME.github.io`).

## Updating later
```bash
git add .
git commit -m "Describe what you changed"
git push
```

## Colors
Navy `#0E3A80`, deep navy `#0A2A5E`, gold gradient `--gold-grad`. All are set at the top of `css/styles.css`.
