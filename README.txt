# Birthday Surprise Website

A responsive, single-page birthday surprise site made with HTML, CSS and vanilla JavaScript.

## Run it
1. Extract the ZIP file.
2. Open `index.html` in a browser.
3. To publish it, upload `index.html`, `styles.css`, `script.js`, `message.css`, `message.js` (and your `photos` folder, if any) to the same GitHub Pages folder.

## Birthday message page
Open `message.js` and edit `LETTER` at the top: recipient, sender, title, paragraphs and photos.
To use real photos, create a `photos` folder next to `index.html` and set each `src`, for example `photos/1.jpg`.

## Flower photo gallery
Photos added with the camera button are saved only in that browser; the person you send the site to will not see them.
To include them with the website, copy the files into `photos` and fill in `FLOWER_PHOTOS` in `script.js` (the first entry is the large middle photo).

## Password screen
The PIN is `password` in `CONFIG` at the top of `script.js`. Tap a number on the rotary dial, drag it round to the stop, or type it on a keyboard.

## Personalize it
Open `script.js` and edit the CONFIG values near the top:
- `password`: the six-digit password (default `050103`)
- `name`: the birthday person's name
- `date`: the date shown on the greeting screen

The first screen currently uses a photo placeholder. To use a real photo, replace the `YOUR PHOTO` placeholder in `index.html` with an image element and set its `src` to your image file.
