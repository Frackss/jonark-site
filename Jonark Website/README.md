# jonark — made by hand

A static website remake of jonark.cargo.site, ready to host on GitHub Pages.

## Setup

### 1. Download your images

Create an `images/` folder and save each file at the listed URL:

| Save as | Download from |
|---|---|
| `images/jonark-logo.png` | https://freight.cargo.site/w/600/q/90/i/E2868808352052625290212348999982/jonark.png |
| `images/vessel.jpg` | https://freight.cargo.site/w/1600/q/90/i/F2868754371456122858393712408878/Screenshot-2026-04-01-at-6.29.32-PM.png |
| `images/our-mission.png` | https://freight.cargo.site/w/600/q/90/i/M2868830686337332069609710762286/ourmission.png |
| `images/the-vessel.png` | https://freight.cargo.site/w/800/q/90/i/C2868815447316032081485734820142/the-vessel.png |
| `images/nyc.jpg` | https://freight.cargo.site/w/940/q/90/i/X2868789047018443319102715410734/4bfa5cc0ffc2d7b0937bc81bcad04741.jpg |

### 2. Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload all files, keeping the `images/` folder
3. Go to **Settings → Pages**
4. Set source: **Deploy from a branch**, branch: `main`, folder: `/(root)`
5. Your site will be live at `https://yourusername.github.io/your-repo-name/`

## File structure

```
/
├── index.html
├── shop.html
├── about.html
├── style.css
├── clock.js
├── README.md
└── images/
    ├── jonark-logo.png
    ├── vessel.jpg
    ├── our-mission.png
    ├── the-vessel.png
    └── nyc.jpg
```

## Notes

- Font: Space Mono (Google Fonts) — a close open-source match to Cargo's proprietary Diatype.
- The footer clock updates live every second via clock.js.
- The shop page has a scrolling orange marquee for the free insert promo.
- Fully responsive for mobile.
