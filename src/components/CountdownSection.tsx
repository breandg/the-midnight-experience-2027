"use client";

import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { triggerFireworkBurst } from "@/lib/constants";
import { midnightAudio } from "@/lib/audio";

interface CountdownSectionProps {
  recipientName: string;
  celebrating: boolean;
  onCelebrateChange: (isCelebrating: boolean) => void;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getLocalMidnight2027(): number {
  return new Date(2027, 0, 1, 0, 0, 0).getTime();
}

function computeRemaining(targetMs: number, nowMs: number): TimeParts {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

export default function CountdownSection({
  recipientName,
  celebrating,
  onCelebrateChange
}: CountdownSectionProps) {
  const [targetMs] = useState<number>(() => getLocalMidnight2027());
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [manualPreview, setManualPreview] = useState(false);
  const [autoTriggered, setAutoTriggered] = useState(false);

  useEffect(() => {
    const initial = Date.now();
    setNowMs(initial);
    if (initial >= targetMs) {
      setAutoTriggered(true);
      onCelebrateChange(true);
    }

    const interval = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= targetMs && !autoTriggered) {
        setAutoTriggered(true);
        onCelebrateChange(true);
        triggerFireworkBurst(undefined, undefined, 4);
        midnightAudio.playSealOpenSpark();
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [targetMs, autoTriggered, onCelebrateChange]);

  const timeLeft = useMemo(() => {
    if (nowMs === null) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return computeRemaining(targetMs, nowMs);
  }, [nowMs, targetMs]);

  const isMidnightPassed = nowMs !== null && nowMs >= targetMs;
  const showCelebration = celebrating || isMidnightPassed;

  const handleCelebrateNow = () => {
    setManualPreview(true);
    onCelebrateChange(true);
    midnightAudio.playSealOpenSpark();
    triggerFireworkBurst(undefined, undefined, 4);
  };

  const handleBackToCountdown = () => {
    setManualPreview(false);
    onCelebrateChange(false);
  };

  return (
    <section
      className={`midnight-section countdown-section ${showCelebration ? "is-celebrating" : ""}`}
      id="countdown"
      aria-label="2027 की उलटी गिनती"
    >
      <div className="section-inner">
        <div className="section-eyebrow-row">
          <span className="ornament-line" />
          <p className="section-eyebrow">
            {showCelebration ? "HAPPY NEW YEAR" : "MIDNIGHT"}
          </p>
          <span className="ornament-line" />
        </div>

        {showCelebration ? (
          <div className="welcome-2027-panel">
            <div className="welcome-aura" aria-hidden="true" />
            <p className="welcome-badge">1 JANUARY 2027</p>
            <h2 className="welcome-title">Welcome 2027</h2>
            <p className="welcome-copy hindi-body">
              {recipientName}, यह नया साल आपकी और आपकी family की life में ढेर सारी खुशियाँ,
              health और success लेकर आए।
            </p>
            <div className="welcome-actions">
              <button
                type="button"
                className="gold-pill-btn hindi-btn"
                onClick={() => {
                  triggerFireworkBurst(undefined, undefined, 3);
                  midnightAudio.playSealOpenSpark();
                }}
              >
                <Sparkles size={15} strokeWidth={1.7} />
                <span>Fireworks चलाएँ</span>
              </button>

              {manualPreview && !isMidnightPassed && (
                <button
                  type="button"
                  className="ghost-link-btn hindi-btn-soft"
                  onClick={handleBackToCountdown}
                >
                  <RotateCcw size={13} strokeWidth={1.7} />
                  <span>Countdown देखें</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <h2 className="section-title">Countdown to 2027</h2>
            <p className="section-subtitle hindi-body-soft">
              हर second हमें एक नई और golden शुरुआत के करीब ला रहा है।
            </p>

            <div className="countdown-grid" role="timer" aria-live="off">
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds }
              ].map((unit) => (
                <div key={unit.label} className="countdown-cell">
                  <span className="countdown-value">
                    {nowMs === null ? "--" : String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="countdown-label">{unit.label}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="celebrate-preview-btn hindi-btn"
              onClick={handleCelebrateNow}
            >
              <Sparkles size={13} strokeWidth={1.7} />
              <span>Celebrate करें</span>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
