# Updating the guide

The guide is one HTML page, `index.html`, plus its screenshots in
`images/`. GitHub Pages serves it as it is from `main`, folder `/ (root)`.

## Change the words

Each chapter is a `<section id="…">` in `index.html`. Edit the text in place.
To add a chapter, copy a section, give it a new `id`, and add a matching link
to the sidebar (`<aside>`) and to the chip row (`<nav class="chips">`).

Keep to the house style: plain, short, task-based sentences for shop staff,
and no shop or owner names.

## Retake the screenshots

The screenshots come from the clickable UI reference (the mock-up HTML).
You need Node with Playwright, and Python with Pillow.

```sh
cd tools
UI_HTML=/path/to/ui-reference.html OUT=shots node cap.js        # every screen
UI_HTML=/path/to/ui-reference.html OUT=shots node cap.js listings,review   # some
python3 draw.py            # optional: shots/chk-*.png show where the callouts land
```

`cap.js` signs in as the Owner, opens each screen, hides demo-only items, and
saves `shots/<name>.png` plus `shots/marks.json`, which holds each numbered
callout's box (as percentages) and its caption. To change a caption or what a
callout points at, edit that screen's list in `cap.js`.

Each screen has a dark and a light picture, because the guide has a
light/dark switch. Take the light set with `MODE=light` (for example
`MODE=light OUT=shots-light node cap.js`); the callout boxes are the same.

Then convert each PNG to `images/<name>.webp` (dark) or `images/<name>-light.webp` (light), and copy the boxes from
`marks.json` into that screen's `<figure class="shot">` in `index.html`.
Each callout is a `span.hl` (the box), a `span.mk` (the number), and a legend
line with the same `data-m` value.
