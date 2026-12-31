// Luxury audio engine with MP3 playback support and seamless Web Audio API / SpeechSynthesis fallbacks.

const BG_MUSIC_PATH = "/audio/bg-music.mp3";

interface ChordVoicing {
  notes: number[]; // Frequencies in Hz
}

// Serene late-night luxury chord progression (Dmaj9 -> Bm9 -> Gmaj9 -> A6sus4)
const CHORD_PROGRESSION: ChordVoicing[] = [
  { notes: [146.83, 220.0, 277.18, 329.63, 369.99] }, // Dmaj9
  { notes: [123.47, 185.0, 220.0, 277.18, 293.66] }, // Bm9
  { notes: [98.0, 146.83, 185.0, 220.0, 246.94] },   // Gmaj9
  { notes: [110.0, 164.81, 220.0, 246.94, 293.66] }  // A6sus4
];

// Delicate celesta/chime pentatonic tones
const CHIME_NOTES = [587.33, 659.25, 739.99, 880.0, 1108.73, 1174.66];

class MidnightAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgAudioEl: HTMLAudioElement | null = null;
  private isMuted = false;
  private bgStarted = false;
  private synthActive = false;
  private chordTimer: number | null = null;
  private chimeTimer: number | null = null;
  private chordIndex = 0;
  private bgProbeResult: boolean | null = null;
  private isSpeaking = false;
  private speechToken = 0;
  private nextSentenceTimer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 0.38;
        this.masterGain.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private async probeAsset(path: string, cached: boolean | null): Promise<boolean> {
    if (cached !== null) return cached;
    try {
      const response = await fetch(path, { method: "HEAD", cache: "force-cache" });
      if (!response.ok) return false;
      const contentType = response.headers.get("content-type") || "";
      return contentType.includes("audio") || contentType.includes("octet-stream");
    } catch {
      return false;
    }
  }

  public unlockAndStartMusic(): void {
    this.ensureContext();
    if (this.bgStarted) {
      this.applyMuteState();
      return;
    }
    this.bgStarted = true;

    void this.startBackgroundTrack();
  }

  private async startBackgroundTrack(): Promise<void> {
    const hasFile = await this.probeAsset(BG_MUSIC_PATH, this.bgProbeResult);
    this.bgProbeResult = hasFile;

    if (hasFile) {
      try {
        const audio = new Audio(BG_MUSIC_PATH);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = this.isMuted ? 0 : 0.34;
        this.bgAudioEl = audio;
        await audio.play();
        return;
      } catch {
        this.bgAudioEl = null;
      }
    }

    this.startAmbientSynth();
  }

  private startAmbientSynth(): void {
    if (this.synthActive) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.synthActive = true;

    // Trigger opening harmonic swell immediately, then cycle gently every 7.5s
    this.playPadChord(CHORD_PROGRESSION[this.chordIndex]);
    this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;

    this.chordTimer = window.setInterval(() => {
      if (!this.synthActive) return;
      this.playPadChord(CHORD_PROGRESSION[this.chordIndex]);
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
    }, 7500);

    // Subtle shimmering high chime accents
    this.chimeTimer = window.setInterval(() => {
      if (!this.synthActive || this.isMuted) return;
      if (Math.random() > 0.35) {
        const freq = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
        this.playChime(freq, 0.045, 3.6);
      }
    }, 4200);
  }

  private playPadChord(voicing: ChordVoicing): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const duration = 9.0;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 3.8);
    filter.frequency.exponentialRampToValueAtTime(460, now + duration);
    filter.Q.value = 0.7;

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.exponentialRampToValueAtTime(0.14, now + 2.8);
    chordGain.gain.setValueAtTime(0.12, now + 5.6);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    voicing.notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      // Slight lush detune for orchestral warmth
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * (2.5 + idx * 0.6), now);

      const noteGain = ctx.createGain();
      noteGain.gain.value = idx === 0 ? 0.32 : 0.16;

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  public playChime(freq = 880, volume = 0.08, decay = 2.4): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    const harmonic = ctx.createOscillator();
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.22;

    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + decay + 0.05);
    harmonic.stop(now + decay + 0.05);
  }

  public playSealOpenSpark(): void {
    if (this.isMuted) return;
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playChime(n, 0.065, 2.8), idx * 120);
    });
  }

  public playLanternChime(): void {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playChime(n, 0.055, 3.0), idx * 150);
    });
  }

  public playCardFlipChime(): void {
    if (this.isMuted) return;
    this.playChime(739.99, 0.055, 1.8);
    window.setTimeout(() => this.playChime(1108.73, 0.055, 2.4), 110);
  }

  private duckBackground(duck: boolean): void {
    this.isSpeaking = duck;
    if (this.isMuted) return;
    if (this.bgAudioEl) {
      this.bgAudioEl.volume = duck ? 0.1 : 0.34;
    }
    if (this.ctx && this.masterGain) {
      const target = duck ? 0.12 : 0.38;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.22);
    }
  }

  private getPreferredHindiVoice(): SpeechSynthesisVoice | undefined {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return undefined;
    return (
      voices.find((v) => v.lang.toLowerCase() === "hi-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
      voices.find((v) => /hindi/i.test(v.name)) ||
      voices.find((v) => v.lang.toLowerCase() === "en-in")
    );
  }

  public playVoiceWish(recipientName: string): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || this.isMuted) return;

    this.stopVoice();
    const myToken = ++this.speechToken;

    // Split the full personalized wish into short sentences so speechSynthesis never cuts off midway
    const sentences = [
      `Dear ${recipientName}, आपको और आपकी पूरी family को Happy New Year 2027!`,
      "बीते साल ने कुछ खुशियाँ दीं, कुछ challenges भी, और बहुत कुछ सिखाया।",
      "दुआ है कि नया साल आपकी सारी tension दूर करे और खुशियाँ double कर दे।",
      "आप healthy रहें, आपकी family मुस्कुराती रहे, और आपका हर dream पूरा हो।",
      "ए जी डिजिटल स्टूडियो की तरफ़ से आप सभी को नव वर्ष की ढेर सारी शुभकामनाएँ!",
      "यादें आपकी, ज़िम्मेदारी हमारी।"
    ];

    const synth = window.speechSynthesis;
    this.duckBackground(true);

    const speakSentence = (index: number) => {
      if (this.speechToken !== myToken || this.isMuted) {
        this.duckBackground(false);
        return;
      }

      if (index >= sentences.length) {
        this.duckBackground(false);
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(sentences[index]);
        utterance.lang = "hi-IN";
        utterance.rate = 0.92;
        utterance.pitch = 1.0;
        utterance.volume = 0.95;

        const voice = this.getPreferredHindiVoice();
        if (voice) utterance.voice = voice;

        utterance.onend = () => {
          if (this.speechToken !== myToken || this.isMuted) {
            this.duckBackground(false);
            return;
          }
          // Brief natural breath pause between short sentences
          this.nextSentenceTimer = window.setTimeout(() => {
            speakSentence(index + 1);
          }, 180);
        };

        utterance.onerror = () => {
          if (this.speechToken !== myToken || this.isMuted) {
            this.duckBackground(false);
            return;
          }
          // Skip cleanly if a single sentence errored unless muted/cancelled
          this.nextSentenceTimer = window.setTimeout(() => {
            speakSentence(index + 1);
          }, 120);
        };

        synth.speak(utterance);
      } catch {
        this.duckBackground(false);
      }
    };

    // Wait briefly if voices list hasn't hydrated yet on Android/Chrome
    if (synth.getVoices().length === 0) {
      let started = false;
      const startOnce = () => {
        if (started || this.speechToken !== myToken || this.isMuted) return;
        started = true;
        synth.onvoiceschanged = null;
        speakSentence(0);
      };
      synth.onvoiceschanged = startOnce;
      window.setTimeout(startOnce, 250);
    } else {
      speakSentence(0);
    }
  }

  public stopVoice(): void {
    this.speechToken += 1;
    if (this.nextSentenceTimer !== null) {
      window.clearTimeout(this.nextSentenceTimer);
      this.nextSentenceTimer = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore in restricted WebViews
      }
    }
    this.duckBackground(false);
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) {
      this.stopVoice();
    } else if (!this.bgStarted) {
      this.unlockAndStartMusic();
    }
    this.applyMuteState();
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private applyMuteState(): void {
    if (this.bgAudioEl) {
      this.bgAudioEl.volume = this.isMuted ? 0 : this.isSpeaking ? 0.1 : 0.34;
      if (this.isMuted) {
        this.bgAudioEl.pause();
      } else {
        this.bgAudioEl.play().catch(() => {});
      }
    }
    if (this.ctx && this.masterGain) {
      const target = this.isMuted ? 0 : this.isSpeaking ? 0.12 : 0.38;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
      if (this.isMuted && this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      } else if (!this.isMuted && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }
  }

  public dispose(): void {
    if (this.chordTimer !== null) window.clearInterval(this.chordTimer);
    if (this.chimeTimer !== null) window.clearInterval(this.chimeTimer);
    this.chordTimer = null;
    this.chimeTimer = null;
    this.synthActive = false;
    this.stopVoice();
    if (this.bgAudioEl) {
      this.bgAudioEl.pause();
      this.bgAudioEl = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.bgStarted = false;
  }
}

export const midnightAudio = new MidnightAudioEngine();
