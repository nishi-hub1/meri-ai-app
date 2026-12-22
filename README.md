# Meri AI ❤️ (starter project)

## Kya karta hai
- Android Chrome-friendly web app / installable PWA starter
- Hindi typed chat to OpenAI Responses API
- Browser speech recognition (if supported) and Hindi text-to-speech
- Avatar photo with simple speaking animation (mouth movement is a visual effect, not true lip-sync)

## Setup
1. Install Node.js 20+.
2. In this folder run: `npm install`
3. Copy `.env.example` to `.env` and add your OpenAI API key.
4. Run: `npm start`
5. Open `http://localhost:3000`. For Android phone testing, deploy the app to an HTTPS host; microphone access generally requires HTTPS.
6. Put the avatar image at `public/avatar.png`.

## Important
- Never put your API key in frontend JavaScript or share it in chat.
- This starter does not contain your ChatGPT account/session. API usage is billed separately under your OpenAI API account.
- Speech recognition and available Hindi voices depend on browser/device. Some browsers send speech to their own recognition service.
- The mouth animation is a simple talking indicator. Accurate phoneme-level lip-sync and continuous two-way voice require a dedicated real-time audio/avatar pipeline.
