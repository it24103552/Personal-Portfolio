/**
 * SocialButtons.tsx
 * ─────────────────────────────────────────────────────────────
 * "Connect online" glass card with a 3-column grid of social tiles
 * (switching to a row layout under 480px) derived from contactData.ts.
 */

import type React from 'react';
import { useRef } from 'react';
import { contactSocialButtons, type SocialButtonItem } from '@/data/contactData';
import { FacebookIcon, GitHubIcon, LinkedInIcon } from './ContactIcons';

function renderPlatformIcon(platform: SocialButtonItem['platform']) {
  switch (platform) {
    case 'GitHub':
      return <GitHubIcon size={22} />;
    case 'LinkedIn':
      return <LinkedInIcon size={22} />;
    case 'Facebook':
      return <FacebookIcon size={22} />;
  }
}

export function SocialButtons() {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className="contact-glass-card"
      onPointerMove={handlePointerMove}
    >
      <h3 className="contact-small-heading">Connect online</h3>

      <div className="contact-social-grid">
        {contactSocialButtons.map((social) => {
          if (!social.url) {
            return (
              <div
                key={social.id}
                aria-disabled="true"
                title={`${social.platform} profile coming soon`}
                className="contact-social-tile contact-social-tile--disabled"
              >
                <span className="contact-social-icon">
                  {renderPlatformIcon(social.platform)}
                </span>
                <span className="contact-social-label">{social.platform}</span>
              </div>
            );
          }

          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.ariaLabel}
              className="contact-social-tile"
            >
              <span className="contact-social-icon">
                {renderPlatformIcon(social.platform)}
              </span>
              <span className="contact-social-label">{social.platform}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
