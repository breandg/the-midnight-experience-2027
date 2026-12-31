"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MAX_NAME_LENGTH } from "@/lib/constants";

interface NameEntryScreenProps {
  onSubmitName: (name: string) => void;
}

export default function NameEntryScreen({ onSubmitName }: NameEntryScreenProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = input
      .replace(/[<>{}[\]\\]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_NAME_LENGTH);

    if (!cleaned) {
      setError(true);
      return;
    }

    onSubmitName(cleaned);
  };

  return (
    <div
      className="name-entry-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-entry-heading"
      data-no-firework="true"
    >
      <div className="envelope-ambient-glow" aria-hidden="true" />

      <div className="name-entry-card">
        <div className="entry-logo-wrap">
          <Image
            src="/images/ag-logo.webp"
            alt="AG Digital Studio official logo"
            width={112}
            height={112}
            priority
            className="ag-logo-img entry-logo-img"
          />
        </div>

        <div className="section-eyebrow-row name-eyebrow-row">
          <span className="ornament-line" />
          <p className="section-eyebrow">NEW YEAR 2027</p>
          <span className="ornament-line" />
        </div>

        <h1 id="name-entry-heading" className="name-entry-title-en" style={{ fontStyle: "normal", fontSize: "1.85rem", color: "var(--gold-bright)", margin: 0 }}>
          Welcome to 2027
        </h1>

        <p className="name-entry-sub">
          यह special New Year wish आपके नाम से तैयार होगी।
        </p>

        <form className="name-entry-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="visitor-name-input" className="sr-only">
            अपना name लिखें
          </label>
          <input
            id="visitor-name-input"
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value.slice(0, MAX_NAME_LENGTH));
              if (error) setError(false);
            }}
            placeholder="अपना name लिखें..."
            maxLength={MAX_NAME_LENGTH}
            className={`name-entry-input ${error ? "has-error" : ""}`}
            autoComplete="name"
            autoFocus
          />

          {error && (
            <p className="name-entry-error" role="alert">
              आगे बढ़ने के लिए अपना name लिखें।
            </p>
          )}

          <button type="submit" className="gold-pill-btn name-entry-submit hindi-btn">
            <span>आगे बढ़ें</span>
            <ArrowRight size={16} strokeWidth={1.9} />
          </button>
        </form>

        <p className="name-entry-credit">AG Digital Studio · यादें आपकी, ज़िम्मेदारी हमारी</p>
      </div>
    </div>
  );
}
