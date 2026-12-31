"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { YEAR_WORDS_2027, triggerFireworkBurst } from "@/lib/constants";
import { midnightAudio } from "@/lib/audio";

export default function WordCardSection() {
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const selected = YEAR_WORDS_2027[wordIndex];

  const handleReveal = () => {
    if (!flipped) {
      const next = Math.floor(Math.random() * YEAR_WORDS_2027.length);
      setWordIndex(next);
      setFlipped(true);
      midnightAudio.playCardFlipChime();
      triggerFireworkBurst(0.5, 0.42, 1);
    } else {
      setFlipped(false);
    }
  };

  const handleDrawAnother = () => {
    setFlipped(false);
    midnightAudio.playCardFlipChime();
    window.setTimeout(() => {
      setWordIndex((prev) => {
        let next = Math.floor(Math.random() * YEAR_WORDS_2027.length);
        if (next === prev) next = (prev + 1) % YEAR_WORDS_2027.length;
        return next;
      });
      setFlipped(true);
    }, 320);
  };

  return (
    <section className="midnight-section word-card-section" id="year-word" aria-label="2027 का आपका शब्द">
      <div className="section-inner">
        <div className="section-eyebrow-row">
          <span className="ornament-line" />
          <p className="section-eyebrow">2027 THEME</p>
          <span className="ornament-line" />
        </div>

        <h2 className="section-title">Your 2027 Word</h2>
        <p className="section-subtitle hindi-body-soft">
          Card पर tap करें और देखें 2027 आपके लिए क्या special word लाया है।
        </p>

        <div className="flip-scene" data-no-firework="true">
          <button
            type="button"
            className={`flip-card ${flipped ? "is-flipped" : ""}`}
            onClick={handleReveal}
            aria-label={
              flipped
                ? `Your 2027 word is ${selected.word}. Card पलटने के लिए tap करें।`
                : "2027 का अपना word देखने के लिए tap करें"
            }
          >
            <div className="flip-face flip-front">
              <div className="card-inner-frame">
                <span className="card-corner-label">2027</span>
                <svg viewBox="0 0 80 80" className="card-emblem-svg" aria-hidden="true">
                  <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="0.9" />
                  <circle cx="40" cy="40" r="22" fill="none" stroke="rgba(245,208,97,0.22)" strokeWidth="0.7" />
                  <path
                    d="M40 12 L44 36 L68 40 L44 44 L40 68 L36 44 L12 40 L36 36 Z"
                    fill="none"
                    stroke="#F5D061"
                    strokeWidth="1.1"
                  />
                  <circle cx="40" cy="40" r="2.8" fill="#F5D061" />
                </svg>
                <span className="card-front-title">Your 2027 Word</span>
                <span className="card-front-cta hindi-btn">Tap करके देखें</span>
              </div>
            </div>

            <div className="flip-face flip-back">
              <div className="card-inner-frame card-back-frame">
                <span className="card-corner-label">2027 THEME</span>
                <span className="revealed-tagline hindi-text-soft">{selected.tagline}</span>
                <h3 className="revealed-word">{selected.word}</h3>
                <span className="revealed-divider" aria-hidden="true" />
                <p className="revealed-quote hindi-body">&ldquo;{selected.quote}&rdquo;</p>
              </div>
            </div>
          </button>
        </div>

        {flipped && (
          <button
            type="button"
            className="ghost-link-btn draw-another-btn hindi-btn-soft"
            onClick={handleDrawAnother}
          >
            <RefreshCw size={13} strokeWidth={1.7} />
            <span>दूसरा word देखें</span>
          </button>
        )}
      </div>
    </section>
  );
}
