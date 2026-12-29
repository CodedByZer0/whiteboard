# Whiteboard

**Early Access.** You can use it already, but I am still building it. Things may change or break, so export a backup of your boards now and then.

A free canvas for notes, to-do lists, images, links and arrows. An optional AI voice assistant turns spoken ideas into short cards and diagrams. Everything lives in one HTML file, with nothing to install.

![A board with notes, lists and arrows](screenshot.png)

## How to use it

Download `index.html` and open it in your browser. Double-click the board to add a note, and drag the dot on the edge of a card to connect it to another one. Drop the arrow on an empty spot to create a connected note. All keyboard shortcuts are listed in the settings. The interface is in German.

The search button (`Ctrl+F`) finds text in all boards. To select several cards, hold `Shift` and click them or drag a frame around them. On a phone, hold one card and then tap the others. You can move, color, copy or delete them together, or send them to another board.

## Install it on your phone (optional)

Host the files on a web address with `https`, for example with GitHub Pages, and open it in Chrome on your phone. Then choose "Add to Home screen". The app starts without the browser bar, works offline and loads the newest version whenever you are online. `sw.js`, `manifest.webmanifest` and the icons are only needed for this.

## AI voice assistant (optional)

Tap the microphone and talk about your idea. After each pause, the assistant adds short cards to the board and connects them. The voice tab shows which board and which cards it is working on. Each step can be undone with one click.

It works with Claude, ChatGPT or Gemini using your own API key, or with a local model through LM Studio or Ollama. Speech recognition is built into Chrome, Edge and Safari. In other browsers you can type instead.

## Sync between devices (optional)

Keep your phone and PC in step without a server of mine. Set it up once under settings with a GitHub token that has the `gist` scope, then scan the QR code with the other device. The app stores your boards in a secret gist in your own GitHub account, encrypted with a key that only the code contains. Treat the code like a password.

Changes from both devices are merged per card. If both change the same thing, the newer change wins. Settings and AI keys are not synced.

## Large boards

Boards with more than 400 cards only draw what is on screen, and below 40% zoom they switch to an overview with large titles. In a test, a board with one million cards and 50,000 images still moved at 60 frames per second.

Saving is the limit: The browser gives the app about 5 MB for all boards together, which is roughly 24,000 written cards. Images are stored separately and don't count. The app warns you when the space is full.

To test your own device, open `stresstest.html` on your web address. It uses made-up cards and never touches your boards.

## Your data

Boards are stored in your browser (`localStorage`, images in IndexedDB). There is no server of mine behind it. Exported backups include your images. API keys are stored in the same browser and are never part of a backup.

The app does contact other services in these cases:

- When you turn on sync, your encrypted boards and images go to your own GitHub account.
- When you use the AI assistant, what you say, the recent conversation, the names of your boards and the content of the affected board go to the provider you picked.
- Speech recognition is done by your browser. Chrome sends the audio to Google for this.
- When you add a link, its address goes to microlink.io for the preview, and its domain goes to Google for the icon. YouTube links load their preview image from YouTube.

## Kurz auf Deutsch

Eine freie Fläche für Notizen, Pfeile und Ideen, auf Wunsch mit KI-Sprachassistent. `index.html` herunterladen, im Browser öffnen, loslegen. Das Whiteboard ist noch im Early Access, ich baue weiter daran.

## Copyright

© 2026 Zero. There is no open source licence yet. You are welcome to use the app and read the code. Please ask before you publish a changed version.

The app is not affiliated with GitHub, Google, OpenAI, Anthropic, LM Studio or Ollama. The embedded Manrope font is by the Manrope Project Authors and is under the [SIL Open Font License](https://openfontlicense.org).
