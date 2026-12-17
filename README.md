# Celestial Vision & Motion

**Generate hyper-realistic cosmic images from a prompt, then turn any photo into a short cinematic video.** A small creative studio built on Google's Gemini 2.5 Flash Image model and the Veo 3.1 video model.

<!-- Add a screenshot of the image creator and a short GIF of an animated photo here -->
<!-- Live demo: add the AI Studio share link or a deployed URL here -->

## Features

- **Celestial Image Creator:** describe a scene and get a high-detail space image.
- **Veo Animator:** upload a photo, add a camera-motion prompt, choose 16:9 or 9:16, and get an animated video back.
- **Key check before video:** Veo needs a paid Google Cloud key, so the app asks you to pick one in AI Studio before you start, instead of failing mid-generation.

## Tech stack

React 19 · TypeScript · Vite · Google Gen AI SDK (`@google/genai`)

## Run it locally

Requires Node.js 20+ and a Gemini API key.

```bash
npm install
echo "GEMINI_API_KEY=your-key" > .env.local
npm run dev
```

## How it works

- `services/geminiService.ts` wraps the image and video calls, and polls the long-running Veo job every 8 seconds until the video is ready.
- `components/CelestialImageCreator.tsx` and `components/VeoAnimator.tsx` hold the two tools; `types.ts` keeps the shared generation state.

## What I learned

<!-- 2–3 lines in your own words: e.g. handling long-running video jobs, prompt design for camera motion -->
