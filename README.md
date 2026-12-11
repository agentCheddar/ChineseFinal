# 大清 · The Qing Dynasty

Interactive history site for a Chinese final project. Plain HTML/CSS/JS, so there's no build step.

**Live site:** https://agentcheddar.github.io/ChineseFinal/

## Publish on GitHub Pages

1. On GitHub, open the repo → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*, branch **main**, folder **/ (root)**, and click **Save**.
3. After a minute or two the site is live at the URL above. Every push to `main` redeploys it.

The empty `.nojekyll` file tells Pages to serve the files as-is instead of running them through Jekyll.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works in most browsers.

## Editing

| What | Where |
| --- | --- |
| All section text | `index.html` (search for `[Placeholder]`) |
| Timeline entries | `index.html` → `.scrolly-steps`. Each `<article class="step">` has `data-type` (`leader` or `event`), `data-year`, `data-name`, `data-img` |
| Dynasty comparison table | `script.js` → `ASPECTS`, `QING`, `COMPARE` |
| Colors / fonts | `styles.css` → `:root` |

### Replacing placeholder images

Put images in an `images/` folder and swap each placeholder:

```html
<div class="ph" data-label="Portrait of Hong Xiuquan"></div>
<!-- becomes -->
<img src="images/hong-xiuquan.jpg" alt="Portrait of Hong Xiuquan">
```

For the sticky timeline image, replace `<div id="tl-img">` with an `<img id="tl-img">`, give each step a `data-src`, and set `tl.img.src = step.dataset.src` in `setActiveStep()` in `script.js`.
