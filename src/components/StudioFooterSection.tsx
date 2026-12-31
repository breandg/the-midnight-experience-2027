"use client";

import { Camera, Film, MapPin, ScanFace, Sparkles } from "lucide-react";
import Image from "next/image";

const STUDIO_SERVICES = [
  {
    icon: Camera,
    title: "Wedding Films & Photography"
  },
  {
    icon: Film,
    title: "Pre-Wedding & Drone"
  },
  {
    icon: Sparkles,
    title: "Same-Day Reels & Editing"
  },
  {
    icon: ScanFace,
    title: "AI Photo Face-Search Delivery"
  }
];

export default function StudioFooterSection() {
  return (
    <section
      className="midnight-section studio-section"
      id="ag-digital-studio"
      aria-label="AG Digital Studio"
      data-no-firework="true"
    >
      <div className="section-inner">
        <div className="studio-card">
          <div className="studio-logo-wrap">
            <Image
              src="/images/ag-logo.webp"
              alt="AG Digital Studio official logo"
              width={116}
              height={116}
              className="ag-logo-img studio-logo-img"
            />
          </div>

          <h2 className="studio-name">AG Digital Studio</h2>
          <p className="studio-tagline-hi">यादें आपकी, ज़िम्मेदारी हमारी</p>

          <div className="studio-meta">
            <p className="studio-founders hindi-body">गौतम कुमार और अशोक कुमार</p>
            <p className="studio-location">
              <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>Aurangabad, Bihar</span>
            </p>
          </div>

          <div className="studio-services-grid" role="list" aria-label="AG Digital Studio की सेवाएँ">
            {STUDIO_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="studio-service-tile" role="listitem">
                  <Icon size={17} strokeWidth={1.6} className="service-icon" aria-hidden="true" />
                  <span>{service.title}</span>
                </div>
              );
            })}
          </div>

          <div className="studio-social-row">
            <a
              href="https://www.instagram.com/ag_digital.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-cta-btn social-instagram"
              aria-label="Follow AG Digital Studio on Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
              </svg>
              <span className="social-cta-copy">
                <strong>Instagram</strong>
                <small>@ag_digital.studio</small>
              </span>
            </a>

            <a
              href="https://www.youtube.com/@AG_Digital.Studio"
              target="_blank"
              rel="noopener noreferrer"
              className="social-cta-btn social-youtube"
              aria-label="Subscribe to AG Digital Studio on YouTube"
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10,9 15.5,12 10,15" fill="currentColor" stroke="none" />
              </svg>
              <span className="social-cta-copy">
                <strong>YouTube</strong>
                <small>@AG_Digital.Studio</small>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
