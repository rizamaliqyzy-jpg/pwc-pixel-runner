# 🎮 Pixel Runner

A retro pixel-art endless runner inspired by Chrome's offline T-Rex game. Pick a character (or design your own), then jump and duck your way through an endless desert.

No backend, no API, no accounts — just pure HTML, CSS, and vanilla JavaScript.

![Made with HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Made with CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Made with JS](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Features

- 🕹️ **10 named heroes** — Akbayan, Leyla, Balkis, Amal, Donya, Marzhan, Ruslan, Vaha, Tima, Aldi (each with unique pixel art)
- 🎨 **Custom character creator** — design your own hero with separate skin, hair, top, bottom, shoes, and accent colors plus 8 body silhouettes
- 💾 **Local progress** — high scores and custom characters persist via `localStorage`
- 📈 **Increasing difficulty** — speed and bird probability ramp with score
- 🐦 **Two obstacle types** — cacti (jump) and birds (duck or jump over)
- 📱 **Mobile friendly** — touch controls appear on small screens
- 🌌 **CRT vibes** — scanlines, parallax mountains, twinkling stars, particle dust

## The Heroes

| Name | Description |
|------|-------------|
| **Akbayan** | Short, round-ish, curly hair, in a skirt |
| **Leyla** | Tall, wavy hair, in jeans |
| **Balkis** | Long and skinny, sunglasses, holding a vape, in jeans |
| **Amal** | Plump, in a dress |
| **Donya** | Shortish, straight hair, sunglasses, shorts and a t-shirt |
| **Marzhan** | Short, wavy hair, in jeans and a top |
| **Ruslan** | Mid height, muscular, t-shirt and trousers |
| **Vaha** | Shortish, bulked, buzzcut |
| **Tima** | Shortish, suit, facial hair |
| **Aldi** | Tall, bulked, dress shirt and trousers |

## Controls

| Key       | Action                  |
|-----------|-------------------------|
| `Space` / `↑` | Jump (hold for higher) |
| `↓`       | Duck                    |
| `P`       | Pause                   |
| Tap canvas | Jump (mobile)          |

## Getting Started

This is a static site — no build step, no dependencies.

### Option 1: Just open it
Double-click `index.html`. Done.

> Note: most modern browsers run it fine from `file://`, but a local server is recommended (Google Fonts and `localStorage` behavior are most consistent over HTTP).

### Option 2: Local server
```bash
# with Python
python3 -m http.server 8000

# or with Node
npx serve .
```
Then open `http://localhost:8000`.

### Option 3: Deploy free
Drop the folder onto any of these (no config needed):
- **GitHub Pages** — push to a repo and enable Pages in settings
- **Netlify** — drag-and-drop the folder at [app.netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — `vercel` from the project root
- **Cloudflare Pages** — connect the repo

## Project Structure

```
pixel-runner/
├── index.html          # All screens (menu, select, create, game, how-to)
├── css/
│   └── style.css       # Retro arcade styling, CRT effects, layout
└── js/
    ├── characters.js   # Preset roster + color palette
    ├── sprite.js       # Pixel-grid character renderer (4 body shapes)
    ├── game.js         # Game engine: physics, obstacles, scoring, drawing
    └── main.js         # Screen navigation, creator UI, input handling
```

## How the Sprite System Works

Characters are stored as plain JS objects with a template name and color slots:

```js
{
  id: 'akbayan',
  name: 'AKBAYAN',
  template: 'akbayan',  // picks the silhouette: hair shape, body proportions, outfit type
  skin:    '#f4c89a',
  hair:    '#3a1f0e',
  top:     '#ffd23f',   // shirt / dress upper
  bottom:  '#7c2d8a',   // skirt / jeans / trousers
  shoes:   '#2d1b1b',
  accent:  '#ff3864'    // belt / tie / vape glow / etc.
}
```

Each template in `js/sprite.js` has 4 poses (`idle`, `run1`, `run2`, `duck`) defined as 16×22 ASCII grids. The renderer maps each character's color slots to fill colors (`S` = skin, `H` = hair, `T` = top, `B` = bottom, `F` = shoes, `A` = accent, `M` = mouth/beard, `K` = black outline) and paints rectangles onto the canvas.

Want to add a new character? Either:
1. Pick an existing template and just give it new colors (add to `PRESET_CHARACTERS` in `js/characters.js`)
2. Add a brand-new silhouette by adding a new entry to `TEMPLATES` in `js/sprite.js` with all four pose grids

## Customization Ideas

- Add a new obstacle type in `game.js` → `spawnObstacle()`
- Tweak difficulty in the `CFG` object at the top of `game.js`
- Add new color swatches in `js/characters.js` → `PALETTE`
- Add a new preset hero in `PRESET_CHARACTERS`

## License

MIT — do whatever you like with it.
