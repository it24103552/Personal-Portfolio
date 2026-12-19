/**
 * publicProfile.ts
 * ─────────────────────────────────────────────────────────────
 * Public single source of truth for portfolio identity & contact links.
 * Safe to commit to a public GitHub repository.
 *
 * SECURITY / PRIVACY RULE:
 * Never place private phone numbers, home addresses, private credentials,
 * or unapproved personal details in this file.
 *
 * Optional deploy-time overrides:
 * - VITE_CONTACT_EMAIL: public portfolio contact email
 * - VITE_CONTACT_PHONE: leave unset unless you intentionally want a phone
 *   number rendered publicly in the browser bundle
 */

import type { SocialLink } from '@/types/common.types';
import { resume } from 'react-dom/server';

const envEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const envPhone = import.meta.env.VITE_CONTACT_PHONE?.trim();

export interface PublicProfile {
  readonly name: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly title: string;
  readonly tagline: string;
  readonly bio: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string | null;
  readonly resumeUrl: string | null;
  readonly availableForWork: boolean;
  readonly profileImage: string | null;
}

export const publicProfile: PublicProfile = {
  name: 'Kanishka Madushan',
  firstName: 'Kanishka',
  lastName: 'Madushan',
  title: 'Full Stack Developer',
  tagline: 'Building web and mobile applications driven by curiosity and a passion for technology.',
  bio: `I chose Information Technology because of my curiosity and passion for technology. \
I enjoy building web applications and mobile applications, and I am interested in \
Web Development, Mobile Development, Project Management, and AI-driven Software Development. \
My long-term goal is becoming a senior technology specialist.`,
  location: 'Sri Lanka',
  email: envEmail && envEmail.length > 0 ? envEmail : 'kanishka225625@gmail.com',
  // Intentionally null in the public repository to protect private phone numbers.
  phone: envPhone && envPhone.length > 0 ? envPhone : null,
  // Place resume PDF in /public/resume/ and set path here when ready.
  resumeUrl: 'src/assets/resume/Kanishka_Madushan_Resume.pdf',
  availableForWork: true,
  // Place public profile photo in /public/images/ and set path here when ready.
  profileImage: 'src/assets/images/linkedin pic.png',
};

export const publicSocialLinks: SocialLink[] = [
  // Add approved public profile URLs when ready:
  { platform: 'github', url: 'https://github.com/it24103552', label: 'GitHub' },
  { platform: 'linkedin', url: 'https://linkedin.com/in/kanishkaM1', label: 'LinkedIn' },
  // { platform: 'facebook', url: 'https://facebook.com/YOUR_PROFILE', label: 'Facebook' },
  {
    platform: 'email',
    url: `mailto:${publicProfile.email}`,
    label: 'Email',
  },
];
