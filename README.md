# The Midnight Experience 2027

A luxury, mobile-first, 100% free interactive New Year 2027 wishing experience built with Next.js (TypeScript). Crafted in Royal Matte Black (`#07070A`), Metallic Gold (`#D4AF37` / `#F5D061`), and Soft Ivory (`#F8F5F0`), optimized for WhatsApp sharing and in-app browsers.

## Features
- **Dynamic URL Personalization (`?name=...`):** Greets any recipient by name (defaults gracefully to *Dear Friend*).
- **Create Your Own Link Modal:** Type any name, generate a personalized `?name=` link, copy to clipboard, or share directly on WhatsApp.
- **Royal Wax-Seal Envelope Entry:** Matte-black and gold envelope with pulsing wax seal, 3D opening animation, and seamless audio unlock.
- **Ambient Music & Voice Wish System:**
  - Supports optional `/audio/bg-music.mp3` and `/audio/voice-wish.mp3` files in `public/audio/`.
  - Includes a built-in Web Audio API ambient pad & chime synthesizer fallback and a personalized browser `speechSynthesis` voice greeting fallback.
  - Floating mute/unmute & voice replay controls in the top-right corner.
- **Live Countdown to 2027:** Counts down to January 1, 2027 00:00:00 (local time) with a subtle **Celebrate Now** preview toggle that transitions into the **Welcome 2027** celebration state.
- **Interactive Golden Fireworks Canvas:** Tap anywhere on the night sky for smooth, golden fireworks and ambient floating stardust.
- **Sky Lantern Wish:** Write a 2027 wish or goal and watch a glowing golden sky lantern drift upward into the night sky (saved privately on the visitor's device via `localStorage`).
- **Reveal Your 2027 Word Card:** 3D flip card revealing an inspiring 2027 theme word and quote.
- **WhatsApp-Ready Open Graph Previews:** Built-in dynamic 1200×630 Open Graph preview image via `src/app/opengraph-image.tsx`.

## Optional Audio Files
To use your own licensed audio tracks, add them to `public/audio/`:
- `public/audio/bg-music.mp3`
- `public/audio/voice-wish.mp3`

If omitted, the built-in ambient synthesizer and personalized voice fallback run cleanly with zero errors.

## Local Development
```powershell
npm install
npm run dev
```
Open `http://localhost:3000` (or test personalization at `http://localhost:3000/?name=Rahul`).

## Production Verification
```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy to Netlify
1. Push this repository to GitHub.
2. Log in to Netlify and choose **Add new site → Import an existing project**.
3. Select the repository (`netlify.toml` is already configured with `npm run build`).
4. Optionally add `NEXT_PUBLIC_SITE_URL` in **Site configuration → Environment variables** with your Netlify URL (e.g., `https://yoursite.netlify.app`) for canonical Open Graph URLs.
5. Deploy. Share links in the format `https://yoursite.netlify.app/?name=Rahul`.

## Privacy & Cost
This experience is 100% free with no ads, accounts, tracking, or payment gates. Wishes entered for the sky lantern remain locally on the visitor's device.
