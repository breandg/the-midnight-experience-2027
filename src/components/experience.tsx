"use client";

import { useCallback, useEffect, useState } from "react";
import { Link2, Mic, RotateCcw, Sparkles, Volume2, VolumeX } from "lucide-react";
import FireworksCanvas from "@/components/FireworksCanvas";
import NameEntryScreen from "@/components/NameEntryScreen";
import EnvelopeEntry from "@/components/EnvelopeEntry";
import CountdownSection from "@/components/CountdownSection";
import SkyLanternSection from "@/components/SkyLanternSection";
import WordCardSection from "@/components/WordCardSection";
import StudioFooterSection from "@/components/StudioFooterSection";
import ShareLinkModal from "@/components/ShareLinkModal";
import { midnightAudio } from "@/lib/audio";
import { DEFAULT_RECIPIENT, sanitizeName, triggerFireworkBurst } from "@/lib/constants";

type EntryStage = "loading" | "name" | "envelope" | "revealed";

export default function Experience() {
  const [recipientName, setRecipientName] = useState<string>(DEFAULT_RECIPIENT);
  const [stage, setStage] = useState<EntryStage>("loading");
  const [envelopeOpening, setEnvelopeOpening] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [celebrating, setCelebrating] = useState<boolean>(false);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [showTapHint, setShowTapHint] = useState<boolean>(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incoming = params.get("name")?.trim();

    if (incoming) {
      setRecipientName(sanitizeName(incoming));
      setStage("envelope");
    } else {
      setStage("name");
    }

    return () => {
      midnightAudio.dispose();
    };
  }, []);

  const cardRevealed = stage === "revealed";

  useEffect(() => {
    if (!cardRevealed) return;
    const hideHint = () => setShowTapHint(false);
    const timer = window.setTimeout(hideHint, 6500);
    document.addEventListener("pointerdown", hideHint, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", hideHint);
    };
  }, [cardRevealed]);

  const handleNameSubmit = useCallback((enteredName: string) => {
    const safe = sanitizeName(enteredName);
    setRecipientName(safe);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("name", safe);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore if restricted in older WebViews
    }

    setStage("envelope");
  }, []);

  const handleUnlockAndOpen = useCallback(() => {
    setEnvelopeOpening(true);
    midnightAudio.unlockAndStartMusic();
    midnightAudio.playSealOpenSpark();
    triggerFireworkBurst(0.5, 0.36, 2);
  }, []);

  const handleRevealComplete = useCallback(() => {
    setStage("revealed");
    setEnvelopeOpening(false);
    triggerFireworkBurst(undefined, undefined, 3);
    window.setTimeout(() => {
      void midnightAudio.playVoiceWish(recipientName);
    }, 550);
  }, [recipientName]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    midnightAudio.setMuted(nextMuted);
  };

  const handleReplayVoice = () => {
    if (isMuted) {
      setIsMuted(false);
      midnightAudio.setMuted(false);
    }
    void midnightAudio.playVoiceWish(recipientName);
  };

  const handleReplayEnvelope = () => {
    midnightAudio.stopVoice();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setEnvelopeOpening(false);
    setStage("envelope");
  };

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Interactive Golden Fireworks & Floating Stardust Canvas */}
      <FireworksCanvas interactive={cardRevealed} celebrating={celebrating} />

      {/* Minimalist Floating Audio Control */}
      <div className="floating-audio-controls" data-no-firework="true">
        {cardRevealed && (
          <button
            type="button"
            className="audio-pill-btn voice-replay-btn"
            onClick={handleReplayVoice}
            aria-label="दोबारा सुनें"
            title="दोबारा सुनें"
          >
            <Mic size={15} strokeWidth={1.6} />
          </button>
        )}
        <button
          type="button"
          className="audio-pill-btn"
          onClick={handleToggleMute}
          aria-label={isMuted ? "Music और voice on करें" : "Music और voice बंद करें"}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX size={17} strokeWidth={1.6} />
          ) : (
            <Volume2 size={17} strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Step 1 (when no ?name=): Name Entry */}
      {stage === "name" && <NameEntryScreen onSubmitName={handleNameSubmit} />}

      {/* Step 2: Royal Wax-Seal Envelope */}
      {stage === "envelope" && (
        <EnvelopeEntry
          recipientName={recipientName}
          onUnlockAndOpen={handleUnlockAndOpen}
          onRevealComplete={handleRevealComplete}
        />
      )}

      {/* Main Interactive Experience */}
      <main
        className={`experience-main ${cardRevealed || envelopeOpening ? "is-visible" : ""}`}
        aria-hidden={!cardRevealed}
      >
        {/* Hero Personalized Hindi Wish */}
        <header className="midnight-section hero-section" id="top">
          <div className="hero-ring ring-outer" aria-hidden="true" />
          <div className="hero-ring ring-inner" aria-hidden="true" />

          <div className="hero-content">
            <div className="section-eyebrow-row">
              <span className="ornament-line" />
              <p className="section-eyebrow">HAPPY NEW YEAR</p>
              <span className="ornament-line" />
            </div>

            <div className="hero-year-display" aria-label="2027">
              <span className="hero-year-main">2027</span>
            </div>

            <div className="hero-divider" aria-hidden="true">
              <span className="hero-diamond" />
            </div>

            <div className="wish-letter-card" role="article" aria-label="New Year 2027 wish">
              <h1 className="wish-salutation">
                Dear <span className="wish-recipient">{recipientName}</span>,
              </h1>

              <p className="wish-headline">
                आपको और आपकी पूरी family को Happy New Year 2027!
              </p>

              <p className="wish-paragraph">
                बीते साल ने कुछ खुशियाँ दीं, कुछ challenges भी, और बहुत कुछ सिखाया। दुआ है कि नया साल आपकी सारी tension दूर करे और खुशियाँ double कर दे।
              </p>

              <p className="wish-paragraph">
                आप healthy रहें, आपकी family मुस्कुराती रहे, और आपका हर dream पूरा हो।
              </p>

              <div className="wish-signature">
                <p className="wish-headline" style={{ marginBottom: 6 }}>
                  AG Digital Studio की तरफ़ से आप सभी को नव वर्ष की ढेर सारी शुभकामनाएँ!
                </p>
                <p className="wish-studio-tagline">यादें आपकी, ज़िम्मेदारी हमारी</p>
              </div>

              <button
                type="button"
                className="replay-voice-inline-btn hindi-btn"
                onClick={handleReplayVoice}
                data-no-firework="true"
              >
                <Volume2 size={15} strokeWidth={1.8} />
                <span>दोबारा सुनें</span>
              </button>
            </div>

            <div className="hero-cta-row">
              <a href="#countdown" className="gold-pill-btn hindi-btn">
                <Sparkles size={15} strokeWidth={1.7} />
                <span>आगे देखें</span>
              </a>
              <button
                type="button"
                className="outline-pill-btn hindi-btn"
                onClick={() => setShareOpen(true)}
              >
                <Link2 size={15} strokeWidth={1.7} />
                <span>अपना Link बनाएँ</span>
              </button>
            </div>

            {showTapHint && cardRevealed && (
              <p className="tap-sky-hint hindi-text-soft">
                Golden fireworks के लिए screen पर कहीं भी tap करें
              </p>
            )}
          </div>
        </header>

        <div className="section-hairline" aria-hidden="true" />

        {/* Live Countdown / Welcome 2027 State */}
        <CountdownSection
          recipientName={recipientName}
          celebrating={celebrating}
          onCelebrateChange={setCelebrating}
        />

        <div className="section-hairline" aria-hidden="true" />

        {/* Cinematic Sky Lantern Wish */}
        <SkyLanternSection />

        <div className="section-hairline" aria-hidden="true" />

        {/* Reveal Your 2027 Word Card */}
        <WordCardSection />

        <div className="section-hairline" aria-hidden="true" />

        {/* Share Invitation CTA */}
        <section className="midnight-section closing-section" aria-label="Share link">
          <div className="section-inner closing-inner">
            <div className="monogram-seal" aria-hidden="true">
              27
            </div>

            <p className="closing-note hindi-body">
              अपनों के चेहरे पर भी smile लाएँ। किसी special के नाम से अपना wish link बनाएँ और तुरंत share करें।
            </p>

            <div className="closing-actions">
              <button
                type="button"
                className="gold-pill-btn hindi-btn"
                onClick={() => setShareOpen(true)}
              >
                <Link2 size={15} strokeWidth={1.7} />
                <span>अपना Link बनाएँ</span>
              </button>

              <button
                type="button"
                className="ghost-link-btn hindi-btn-soft"
                onClick={handleReplayEnvelope}
              >
                <RotateCcw size={13} strokeWidth={1.7} />
                <span>फिर से खोलें</span>
              </button>
            </div>
          </div>
        </section>

        <div className="section-hairline" aria-hidden="true" />

        {/* Final AG Digital Studio Finale Section */}
        <StudioFooterSection />

        <footer className="site-footer">
          <p className="footer-brand">AG Digital Studio · 2027</p>
          <p className="footer-copy hindi-text-soft">Happy New Year 2027 · Aurangabad, Bihar</p>
        </footer>
      </main>

      <ShareLinkModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        onApplyName={(newName) => setRecipientName(newName)}
      />
    </div>
  );
}
