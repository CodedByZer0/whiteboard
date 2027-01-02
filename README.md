# Agel

**Early Access.** You can use it already, but I am still building it. Things may change or break, so export a backup of your boards now and then.

Agel is a whiteboard: a free canvas for notes, to-do lists, images, links and arrows. An optional AI assistant talks with you about your ideas and suggests cards and diagrams. Everything lives in one HTML file, with nothing to install.

![A board with notes, lists and arrows](screenshot.png)

## How to use it

Download `index.html` and open it in your browser. Double-click the board to add a note, and drag the dot on the edge of a card to connect it to another one. Drop the arrow on an empty spot to create a connected note. All keyboard shortcuts are listed in the settings. The interface is in German.

The search button (`Ctrl+F`) finds text in all boards. To select several cards, hold `Shift` and click them or drag a frame around them. On a phone, hold one card and then tap the others. You can move, color, copy or delete them together, or send them to another board.

## Themes and design editor

The settings offer 130 color themes, light and dark. The app remembers one of each, so the light/dark button switches between your two favorites. The editor next to them changes colors, sizes, corners, shadows, font, toolbar position, board pattern and arrows, and you see every change on your board right away. Changing a built-in theme creates your own copy.

You can share a design as a short code. Experts can add their own CSS. It is undone after 15 seconds unless you confirm it, and CSS inside a shared code is never applied by itself. The design applies to this device only.

## Install it on your phone (optional)

Host the files on a web address with `https`, for example with GitHub Pages, and open it in Chrome on your phone. Then choose "Add to Home screen". The app starts in full screen without the browser bar, works offline and loads the newest version whenever you are online. `sw.js`, `manifest.webmanifest` and the icons are only needed for this.

## Share and print

Tap the share button (top bar on a computer, next to undo on a phone) to turn a board into an image or an A4 PDF. You can take the whole board, only the cards you can see, or only the selected ones. Then share it with another app such as WhatsApp, save it, or print it. A large board can be split into several pages so that it stays readable, and a dark board can be exported in light colours to save ink. The file is created on your device and is not uploaded anywhere. Boards with more than 2,000 cards are exported in parts: the visible or the selected cards.

## AI assistant (optional)

Tap the microphone in the top bar to open the assistant. Then type an idea, or tap the microphone in the input field and say it. The browser only asks for microphone access at that point. It can be a finished idea or just a rough vision like "I want to open a small café". A small window shows the assistant writing card after card. It may ask a question, which you can answer with a tap or in your own words. Drag the edge of the panel to resize it. The assistant suggests notes, to-do lists, columns, photos, links and sub-boards, and connects them.

The assistant already writes cards while you are still speaking. It can also edit, recolour, check off, connect, disconnect and delete cards, and rename the board.

New cards, edits and deletions wait for your OK. Renaming the board and removing connections happen at once and can be undone. Suggestions lie on the board as faded cards with a dashed frame, and changes to your own cards are only marked. Accept (✓) or discard (✕) them one by one or all at once, in the assistant or on the board. You can also say "übernehmen" or "verwerfen". Accepting is one step that you can undo. Open suggestions are not part of your boards, so they never reach sync or backups.

Tap the sound wave in the input field to talk with the assistant. It answers out loud, then listens again by itself. Tap the wave to interrupt it, or "Beenden" to stop. You can pick a voice in the settings.

Photos come from Wikimedia Commons. An accepted photo keeps its author, license and a link to the source. Check the license before you publish a board. The assistant only looks for photos when you ask for one, and you can turn them off in the settings.

It works with Claude, ChatGPT, Gemini, OpenRouter, Mistral, Groq, DeepSeek or Grok using your own API key, with a local model through LM Studio or Ollama, or with any other service that has an OpenAI-compatible API and allows requests from the browser. Speech recognition is built into Chrome, Edge and Safari. In other browsers you can type instead.

## Sync between devices (optional)

Keep your phone and PC in step without a server of mine. Set it up once under settings with a GitHub token that has the `gist` scope, then scan the QR code with the other device. The app stores your boards in a secret gist in your own GitHub account, encrypted with a key that only the code contains. Treat the code like a password.

Changes from both devices are merged per card. If both change the same thing, the newer change wins. Settings and AI keys are not synced.

## Large boards

Boards with more than 400 cards only draw what is on screen, and below 40% zoom they switch to an overview with large titles. In a test, a board with one million cards and 50,000 images still moved at 60 frames per second.

Boards are split into tiles in the browser's database (IndexedDB), and only changed tiles are saved. Up to 20,000 cards in total everything stays loaded. Above that, only the open board is loaded, and on a very large board only the tiles around your view. The limit is the free space your browser allows. The app warns you when it is full.

Above 20,000 cards a few things work differently:

- Device sync pauses, and nothing is deleted on either side.
- "Select all" selects only the cards in view.
- The assistant sees only the cards near your view.
- Backups are written line by line as `.jsonl`. They load the same way as the normal `.json` backups.

To test your own device, open `stresstest.html` on your web address. It uses made-up cards and never touches your boards.

## Automatic backups

In Chrome and Edge, open the settings and choose "Täglich in einen Ordner sichern". The app then writes one backup file a day into that folder, as long as it is open and something has changed. It keeps the last 10 backup days plus the newest backup of each of the last 12 months, and it never deletes other files. The browser may ask for permission again from time to time.

Other browsers can't write to a folder. There the app reminds you once a week, and one click downloads the backup. You can change or turn off the reminder.

When you load a backup, you can bring back a single board as a copy or replace everything. Backups in the large `.jsonl` format can only replace everything.

## Your data

Boards and images are stored in your browser (IndexedDB). Clearing the browser's site data deletes them, so keep backups. If you used an older version, its boards are moved over on the first start and the old copy stays untouched in `localStorage`. There is no server of mine behind it. Exported backups include your images. API keys are stored in the same browser and are never part of a backup.

The app does contact other services in these cases:

- When you turn on sync, your encrypted boards and images go to your own GitHub account.
- When you use the AI assistant, what you say (also while you are still speaking, unless you turn that off in the settings), the recent conversation, the names of your boards and the content of the affected board go to the provider you picked.
- When the assistant suggests a photo, its search words go to Wikimedia Commons, and the photo is loaded from there.
- Some browser voices send the text to be spoken to the maker of the browser.
- Speech recognition is done by your browser. Chrome sends the audio to Google for this.
- When you add a link or accept a suggested one, its address goes to microlink.io for the preview, and its domain goes to Google for the icon. YouTube links load their preview image from YouTube.

## Kurz auf Deutsch

Agel ist ein Whiteboard: eine freie Fläche für Notizen, Pfeile und Ideen, auf Wunsch mit KI-Assistent, der Vorschläge macht und mit dir spricht. `index.html` herunterladen, im Browser öffnen, loslegen. Agel ist noch im Early Access, ich baue weiter daran.

## Copyright

© 2026 Zero. There is no open source licence yet. You are welcome to use the app and read the code. Please ask before you publish a changed version.

The app is not affiliated with GitHub, Google, OpenAI, Anthropic, OpenRouter, Mistral, Groq, DeepSeek, xAI, Wikimedia, LM Studio or Ollama. The embedded Manrope font is by the Manrope Project Authors and is under the [SIL Open Font License](https://openfontlicense.org).
