# Study Buddy

An Expo chat app for studying with a model running on your computer. It sends questions and conversation history to LM Studio locally. No cloud API key is required.

## Run locally

1. Install dependencies with `npm ci`.
2. In LM Studio, download and load IBM Granite 4 Micro. Start the local server on port 1234. For the browser, enable CORS. Check that [the model list](http://localhost:1234/v1/models) includes the model.
3. Start the Android emulator and run `npx expo start`. Press **a** for Android or **w** for web.

The Android emulator connects to `10.0.2.2`. The browser connects to `localhost`. The app selects the first non-embedding model, so load Granite by itself for the assignment.

## Study modes

- **Explain** gives a short explanation and example.
- **Quiz me** asks a question and checks the next reply.
- **Fix my code** diagnoses a bug and suggests corrected code.
- **Compare** gives a similarity, a difference and an example.
- **Flashcards** creates question cards. Tap each card to reveal or hide its answer.

Changing modes keeps the conversation. Press **Clear** to start a new topic. Messages live in memory for the current session.

## Checks

Run `npx tsc --noEmit` and `node --test tests/cards.test.mjs` using Node 24 or newer.
