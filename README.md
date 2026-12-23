# Whiteboard

**Early Access.** You can use it already, but I am still building it. Things may change or break, so export a backup of your boards now and then.

A free canvas for notes, to-do lists, images, links and arrows. The built-in AI chat can spread its answers across the board as cards. Everything lives in one HTML file, with nothing to install.

![A board with notes, lists and arrows](screenshot.png)

## How to use it

Download `index.html` and open it in your browser. Double-click the board to add a note, and drag the dot on the edge of a card to connect it to another one. The interface is in German.

## AI chat (optional)

The chat works with a local model through LM Studio, or with Claude, ChatGPT and Gemini using your own API key.

## Your data

Boards and API keys are stored in your browser (`localStorage`). There is no server of mine behind it. Exported backups leave the API keys out.

The app does contact other services in these cases:

- Fonts are loaded from Google Fonts.
- When you add a link, its address goes to microlink.io for the preview, and its domain goes to Google for the icon. YouTube links load their preview image from YouTube.
- When you use a cloud AI, your messages go to the provider you picked.

## Kurz auf Deutsch

Eine freie Fläche für Notizen, Pfeile und Ideen mit eingebautem KI-Chat. `index.html` herunterladen, im Browser öffnen, loslegen. Das Whiteboard ist noch im Early Access, ich baue weiter daran.

## Copyright

© 2026 Zero. There is no open source licence yet. You are welcome to use the app and read the code. Please ask before you publish a changed version.

The app is not affiliated with Google, OpenAI, Anthropic or LM Studio. The Manrope font is loaded from Google Fonts and is under the SIL Open Font License.
