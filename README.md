# Whiteboard

**Early Access.** You can use it already, but I am still building it. Things may change or break, so export a backup of your boards now and then.

A free canvas for notes, to-do lists, images, links and arrows. Everything lives in one HTML file, with nothing to install.

![A board with notes, lists and arrows](screenshot.png)

## How to use it

Download `index.html` and open it in your browser. Double-click the board to add a note, and drag the dot on the edge of a card to connect it to another one. The interface is in German.

## Your data

Boards are stored in your browser (`localStorage`, images in IndexedDB). There is no server of mine behind it. Exported backups include your images.

The app does contact other services in these cases:

- Fonts are loaded from Google Fonts.
- When you add a link, its address goes to microlink.io for the preview, and its domain goes to Google for the icon. YouTube links load their preview image from YouTube.

## Kurz auf Deutsch

Eine freie Fläche für Notizen, Pfeile und Ideen. `index.html` herunterladen, im Browser öffnen, loslegen. Das Whiteboard ist noch im Early Access, ich baue weiter daran.

## Copyright

© 2026 Zero. There is no open source licence yet. You are welcome to use the app and read the code. Please ask before you publish a changed version.

The app is not affiliated with Google. The Manrope font is loaded from Google Fonts and is under the SIL Open Font License.
