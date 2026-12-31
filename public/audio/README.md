# Optional Audio Assets

Drop your own licensed/original audio files into this folder to override the built-in Web Audio API and Speech Synthesis fallbacks:

- `bg-music.mp3` — Soft ambient instrumental background music (looped automatically after tapping the wax seal).
- `voice-wish.mp3` — Warm New Year 2027 voiceover greeting (played when the main greeting card reveals).

If either file is not present, the app gracefully falls back to:
1. A warm, synthesized Web Audio API ambient pad & celesta chime soundtrack.
2. Browser `speechSynthesis` personalized greeting (*"Happy New Year 2027, [Name]"*).

No errors or broken playback will ever occur if these files are omitted.
