"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, MessageCircle, X } from "lucide-react";
import {
  DEFAULT_RECIPIENT,
  MAX_NAME_LENGTH,
  buildPersonalizedUrl,
  sanitizeName
} from "@/lib/constants";

interface ShareLinkModalProps {
  open: boolean;
  onClose: () => void;
  onApplyName?: (name: string) => void;
}

export default function ShareLinkModal({ open, onClose, onApplyName }: ShareLinkModalProps) {
  const [nameInput, setNameInput] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const previewName = useMemo(() => sanitizeName(nameInput), [nameInput]);
  const generatedLink = useMemo(() => {
    if (!open) return "";
    return buildPersonalizedUrl(nameInput);
  }, [nameInput, open]);

  if (!open) return null;

  const handleCopy = async () => {
    const link = generatedLink;
    let success = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(link);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      try {
        const helper = document.createElement("textarea");
        helper.value = link;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.focus();
        helper.select();
        success = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleWhatsAppShare = () => {
    const target = previewName === DEFAULT_RECIPIENT ? "आपके" : `${previewName} के`;
    const message = `${target} नाम एक special New Year 2027 wish तैयार है। Open करने के लिए tap करें:\n${generatedLink}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handlePreviewHere = () => {
    if (onApplyName) {
      onApplyName(previewName);
    }
    if (typeof window !== "undefined") {
      window.history.replaceState({}, "", generatedLink);
    }
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-no-firework="true"
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="बंद करें"
        >
          <X size={18} strokeWidth={1.6} />
        </button>

        <div className="section-eyebrow-row modal-eyebrow-row">
          <span className="ornament-line" />
          <p className="section-eyebrow">PERSONALIZE</p>
          <span className="ornament-line" />
        </div>

        <h3 id="share-modal-title" className="modal-title">
          Create Your Link
        </h3>
        <p className="modal-subtitle hindi-body-soft">
          किसी friend या family member का name लिखें और उनके नाम का New Year 2027 link send करें।
        </p>

        <label htmlFor="recipient-name-input" className="modal-field-label hindi-text-soft">
          उनका name लिखें
        </label>
        <input
          id="recipient-name-input"
          type="text"
          value={nameInput}
          onChange={(e) => {
            setNameInput(e.target.value.slice(0, MAX_NAME_LENGTH));
            setCopied(false);
          }}
          placeholder="जैसे: Rahul, Priya, Mom..."
          maxLength={MAX_NAME_LENGTH}
          className="modal-input hindi-input"
          autoComplete="off"
        />

        <div className="modal-link-preview">
          <span className="link-preview-label hindi-body">
            Preview: &ldquo;Dear {previewName}, Happy New Year 2027!&rdquo;
          </span>
          <p className="link-preview-url">{generatedLink}</p>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="gold-pill-btn modal-btn-full hindi-btn"
            onClick={handleWhatsAppShare}
          >
            <MessageCircle size={16} strokeWidth={1.7} />
            <span>WhatsApp पर share करें</span>
          </button>

          <button
            type="button"
            className="outline-pill-btn modal-btn-full hindi-btn"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={16} strokeWidth={1.8} />
                <span>Link copy हो गया</span>
              </>
            ) : (
              <>
                <Copy size={16} strokeWidth={1.7} />
                <span>Link copy करें</span>
              </>
            )}
          </button>
        </div>

        {onApplyName && nameInput.trim().length > 0 && (
          <button
            type="button"
            className="ghost-link-btn modal-preview-here hindi-btn-soft"
            onClick={handlePreviewHere}
          >
            यहाँ इस name से wish देखें
          </button>
        )}
      </div>
    </div>
  );
}
