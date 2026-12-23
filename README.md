# bim9connect_website

Website for BIM9_Connect — https://bim9connect.us (GitHub Pages, custom domain in `CNAME`).

Plain static site, no build step: push to `main` and GitHub Pages publishes it.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page (all sections and texts) |
| `assets/css/style.css` | Styles — colours and fonts are the variables at the top |
| `assets/js/main.js` | Tool list (`TOOLS`), tabs and search, video player, contact form |
| `assets/icons/` | Ribbon icons, copied from the add-in (`Resources/Icons`) |
| `assets/img/og-image.png` | Picture shown when the link is shared (1200 × 630) |
| `404.html`, `robots.txt`, `sitemap.xml` | Not-found page and search-engine files |

## Releasing a new version

1. Search `index.html` for the old version (e.g. `v4.0.5`) and replace every match — hero badge, download section, footer, and `softwareVersion` in the JSON-LD block.
2. If the installer file name or release tag changed, update the download link in the `#download` section (`data-track="download"`).
3. If tools were added, renamed or removed on the ribbon, update `TOOLS` in `assets/js/main.js` (one entry per card, `c` = number of commands on a grouped card, `pro: true` = licensed tool on a free panel), the ribbon replica in `index.html`, and the tool counts (84 / 12 / 10 / 15 / 8 / 39: all / Pipe / MEP / Modify / Coordination / Document) in the texts.

## Adding a video

Copy one `<div class="vcard">…</div>` in the `#videos` section and change the YouTube id in `data-video` and in the thumbnail URL. To show a "Watch the video" link on a tool card, add `v: '<youtube id>'` to that tool in `TOOLS`.
