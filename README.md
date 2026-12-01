# RaVone

The RaVone portfolio site for website development, apps, and practical AI training.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify and build

```bash
npm run lint
npm run typecheck
npm run build
```

The project is a standalone Next.js app and can be deployed to Vercel by importing this repository.

## Fingol AI chat

Fingol helps prospective clients clarify a website, app, AI-training, or customer-support project. Chat messages are sent to Google Gemini to generate replies; visitors are told not to include passwords or sensitive information. The chat helps prepare a project brief but does not submit an enquiry automatically.

For local development, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to a Google Gemini API key. The key is used only by the server and must not be added to client-side code or committed to Git.

For production, add `GEMINI_API_KEY` under **Vercel → Project Settings → Environment Variables** for the environments you use, then redeploy. Set an appropriate usage limit for the Google AI project to control API spending.
