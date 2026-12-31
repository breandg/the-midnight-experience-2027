"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Flame } from "lucide-react";
import { MAX_WISH_LENGTH, WISH_STORAGE_KEY, triggerFireworkBurst } from "@/lib/constants";
import { midnightAudio } from "@/lib/audio";

interface FloatingLantern {
  id: number;
  wish: string;
  startLeftPct: number;
  driftPx: number;
}

export default function SkyLanternSection() {
  const [wishInput, setWishInput] = useState("");
  const [activeLanterns, setActiveLanterns] = useState<FloatingLantern[]>([]);
  const [releasedWishes, setReleasedWishes] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setReleasedWishes(parsed.slice(0, 3).map(String));
        }
      }
    } catch {
      // Storage may be unavailable in private/in-app browsers
    }
  }, []);

  const handleRelease = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = wishInput.replace(/\s+/g, " ").trim().slice(0, MAX_WISH_LENGTH);
    if (!cleaned) return;

    const id = Date.now() + Math.floor(Math.random() * 1000);
    const startLeftPct = 50 + (Math.random() - 0.5) * 8;
    const driftPx = (Math.random() - 0.5) * 70;

    const newLantern: FloatingLantern = {
      id,
      wish: cleaned,
      startLeftPct,
      driftPx
    };

    setActiveLanterns((prev) => [...prev.slice(-2), newLantern]);
    setReleasedWishes((prev) => {
      const updated = [cleaned, ...prev].slice(0, 3);
      try {
        window.localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage restrictions
      }
      return updated;
    });

    setWishInput("");
    setStatusMessage("Flame जल उठी है — देखिए आपका sky lantern wish के साथ ऊपर जा रहा है।");
    midnightAudio.playLanternChime();

    window.setTimeout(() => {
      triggerFireworkBurst(startLeftPct / 100, 0.24, 1);
    }, 8200);

    window.setTimeout(() => {
      setActiveLanterns((prev) => prev.filter((item) => item.id !== id));
    }, 16000);
  };

  return (
    <>
      <section className="midnight-section lantern-section" id="lantern-wish" aria-label="आकाश दीप मन्नत">
        <div className="section-inner">
          <div className="section-eyebrow-row">
            <span className="ornament-line" />
            <p className="section-eyebrow">SKY LANTERN</p>
            <span className="ornament-line" />
          </div>

          <h2 className="section-title">Make a Wish</h2>
          <p className="section-subtitle hindi-body-soft">
            2027 के लिए अपना कोई dream या wish लिखें। Flame जलेगी और आपका lantern उसे लेकर आसमान में उड़ जाएगा।
          </p>

          <form className="lantern-form" onSubmit={handleRelease} data-no-firework="true">
            <div className="lantern-preview-icon" aria-hidden="true">
              <svg viewBox="0 0 48 60" className="mini-lantern-svg">
                <defs>
                  <radialGradient id="miniLanternGlow" cx="50%" cy="62%" r="58%">
                    <stop offset="0%" stopColor="#FFF7DA" stopOpacity="0.98" />
                    <stop offset="50%" stopColor="#F5D061" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#9E7B1F" stopOpacity="0.18" />
                  </radialGradient>
                </defs>
                <path
                  d="M14 14 Q24 6 34 14 L38 40 Q24 46 10 40 Z"
                  fill="url(#miniLanternGlow)"
                  stroke="#F5D061"
                  strokeWidth="1.2"
                />
                <ellipse cx="24" cy="41" rx="10" ry="2.6" fill="none" stroke="#D4AF37" strokeWidth="1" />
                <path d="M24 31 Q27 35 24 39 Q21 35 24 31 Z" fill="#FFF9E6" />
                <line x1="24" y1="10" x2="24" y2="43" stroke="rgba(160,110,20,0.4)" strokeWidth="0.7" />
              </svg>
            </div>

            <label htmlFor="wish-textarea" className="sr-only">
              2027 के लिए अपनी wish लिखें
            </label>
            <textarea
              id="wish-textarea"
              value={wishInput}
              onChange={(e) => {
                setWishInput(e.target.value.slice(0, MAX_WISH_LENGTH));
                if (statusMessage) setStatusMessage("");
              }}
              placeholder="2027 के लिए अपनी wish या goal लिखें..."
              maxLength={MAX_WISH_LENGTH}
              rows={3}
              className="lantern-textarea hindi-input"
            />

            <div className="lantern-form-footer">
              <span className="char-count">
                {wishInput.length} / {MAX_WISH_LENGTH}
              </span>
              <button
                type="submit"
                className="gold-pill-btn hindi-btn"
                disabled={!wishInput.trim()}
              >
                <Flame size={15} strokeWidth={1.7} />
                <span>Lantern उड़ाएँ</span>
              </button>
            </div>
          </form>

          {statusMessage && (
            <p className="lantern-status hindi-body" role="status">
              {statusMessage}
            </p>
          )}

          {releasedWishes.length > 0 && (
            <div className="released-keepsake">
              <span className="keepsake-label hindi-text-soft">2027 के आसमान में भेजी गई आपकी wish</span>
              <p className="keepsake-quote hindi-body">&ldquo;{releasedWishes[0]}&rdquo;</p>
            </div>
          )}
        </div>
      </section>

      {activeLanterns.length > 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="sky-lantern-layer" aria-hidden="true">
            {activeLanterns.map((lantern) => (
              <div
                key={lantern.id}
                className="cinema-lantern-flight"
                style={
                  {
                    left: `${lantern.startLeftPct}%`,
                    "--lantern-drift": `${lantern.driftPx}px`
                  } as React.CSSProperties
                }
              >
                <div className="cinema-lantern-sway">
                  <div className="cinema-lantern-halo" />

                  <div className="cinema-lantern-body">
                    <div className="cinema-lantern-top" />

                    <div className="cinema-lantern-canopy">
                      <div className="cinema-lantern-inner-glow" />
                      <div className="cinema-lantern-ribs">
                        <span />
                        <span />
                        <span />
                      </div>

                      <div className="cinema-lantern-wish-wrap">
                        <span className="cinema-lantern-wish-kicker">2027</span>
                        <p className="cinema-lantern-wish-text hindi-body">
                          {lantern.wish.length > 84
                            ? `${lantern.wish.slice(0, 84)}…`
                            : lantern.wish}
                        </p>
                      </div>

                      <div className="cinema-lantern-burner">
                        <div className="cinema-flame-core" />
                        <div className="cinema-flame-outer" />
                        <div className="cinema-flame-spark" />
                      </div>
                    </div>

                    <div className="cinema-lantern-rim" />
                  </div>

                  <div className="cinema-ember-trail">
                    <i className="ember e1" />
                    <i className="ember e2" />
                    <i className="ember e3" />
                    <i className="ember e4" />
                  </div>
                </div>
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
