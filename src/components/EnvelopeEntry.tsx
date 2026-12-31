"use client";

import { useState } from "react";
import Image from "next/image";

interface EnvelopeEntryProps {
  recipientName: string;
  onUnlockAndOpen: () => void;
  onRevealComplete: () => void;
}

export default function EnvelopeEntry({
  recipientName,
  onUnlockAndOpen,
  onRevealComplete
}: EnvelopeEntryProps) {
  const [openingStage, setOpeningStage] = useState<"sealed" | "flap" | "card" | "leaving">("sealed");

  const handleOpen = () => {
    if (openingStage !== "sealed") return;

    onUnlockAndOpen();
    setOpeningStage("flap");

    window.setTimeout(() => setOpeningStage("card"), 420);
    window.setTimeout(() => setOpeningStage("leaving"), 1150);
    window.setTimeout(() => onRevealComplete(), 1750);
  };

  return (
    <div
      className={`envelope-overlay ${openingStage === "leaving" ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="नव वर्ष 2027 का विशेष लिफ़ाफ़ा"
    >
      <div className="envelope-ambient-glow" aria-hidden="true" />

      <div className="envelope-brand-lockup">
        <Image
          src="/images/ag-logo.webp"
          alt="AG Digital Studio official logo"
          width={86}
          height={86}
          priority
          className="ag-logo-img envelope-logo-img"
        />
      </div>

      <div className="envelope-header">
        <span className="ornament-line" />
        <p className="envelope-kicker">FOR 2027</p>
        <span className="ornament-line" />
      </div>

      <p className="envelope-addressed">
        <span className="addressed-label hindi-text-soft">Special wish आपके लिए</span>
        <span className="addressed-name hindi-name">{recipientName}</span>
      </p>

      <div
        className={`envelope-stage stage-${openingStage}`}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
        aria-label={`${recipientName} का संदेश खोलने के लिए टैप करें`}
        data-no-firework="true"
      >
        <div className="envelope-shadow" aria-hidden="true" />

        <div className="envelope-shell">
          <div className="envelope-back" aria-hidden="true" />

          <div className="envelope-letter" aria-hidden="true">
            <div className="envelope-letter-inner">
              <span className="letter-mini-label hindi-text-soft">विशेष शुभकामना</span>
              <span className="letter-mini-year">2027</span>
              <span className="letter-mini-rule" />
              <span className="letter-mini-name">{recipientName}</span>
            </div>
          </div>

          <div className="envelope-pocket" aria-hidden="true">
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio="none"
              className="envelope-pocket-svg"
            >
              <defs>
                <linearGradient id="leftFold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#17151C" />
                  <stop offset="100%" stopColor="#0C0B0F" />
                </linearGradient>
                <linearGradient id="rightFold" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#18161E" />
                  <stop offset="100%" stopColor="#0B0A0E" />
                </linearGradient>
                <linearGradient id="bottomFold" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#1A171E" />
                  <stop offset="100%" stopColor="#0D0C10" />
                </linearGradient>
                <linearGradient id="goldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9E7B1F" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#F5D061" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#9E7B1F" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <polygon points="0,0 205,136 0,260" fill="url(#leftFold)" />
              <polygon points="400,0 195,136 400,260" fill="url(#rightFold)" />
              <polygon points="0,260 200,122 400,260" fill="url(#bottomFold)" />
              <polyline
                points="0,260 200,122 400,260"
                fill="none"
                stroke="url(#goldEdge)"
                strokeWidth="1.2"
              />
              <line x1="0" y1="0" x2="200" y2="132" stroke="rgba(212,175,55,0.22)" strokeWidth="1" />
              <line x1="400" y1="0" x2="200" y2="132" stroke="rgba(212,175,55,0.22)" strokeWidth="1" />
            </svg>
          </div>

          <div className="envelope-flap-wrap" aria-hidden="true">
            <svg viewBox="0 0 400 155" preserveAspectRatio="none" className="envelope-flap-svg">
              <defs>
                <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#1D1A22" />
                  <stop offset="75%" stopColor="#111015" />
                  <stop offset="100%" stopColor="#0C0B0F" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 400,0 200,148"
                fill="url(#topFlapGrad)"
                stroke="rgba(212,175,55,0.48)"
                strokeWidth="1.2"
              />
              <polygon
                points="14,6 386,6 200,137"
                fill="none"
                stroke="rgba(245,208,97,0.16)"
                strokeWidth="0.9"
              />
            </svg>
          </div>

          <div className="envelope-frame" aria-hidden="true" />

          <div className="wax-seal-anchor">
            <span className="wax-pulse-ring ring-one" aria-hidden="true" />
            <span className="wax-pulse-ring ring-two" aria-hidden="true" />
            <div className="wax-seal">
              <div className="wax-seal-inner">
                <span className="wax-seal-ornament" aria-hidden="true" />
                <span className="wax-seal-year">2027</span>
                <span className="wax-seal-ornament" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`tap-to-open-btn hindi-btn ${openingStage !== "sealed" ? "is-hidden" : ""}`}
        onClick={handleOpen}
        data-no-firework="true"
      >
        Open करने के लिए tap करें
      </button>

      <p className={`envelope-hint hindi-text-soft ${openingStage !== "sealed" ? "is-hidden" : ""}`}>
        Full experience के लिए sound on रखें
      </p>
    </div>
  );
}
