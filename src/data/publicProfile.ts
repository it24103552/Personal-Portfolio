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
import portraitImage from '@/assets/images/linkedin-pic.png';

const envEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const envPhone = import.meta.env.VITE_CONTACT_PHONE?.trim();

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const RESUME_FILE_NAME = 'Kanishka_Madushan_Resume.pdf';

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
  readonly resumeFileName: string;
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
  // Public resume PDF served from /public/resume/Kanishka_Madushan_Resume.pdf
  resumeUrl: `${baseUrl}resume/${RESUME_FILE_NAME}`,
  resumeFileName: RESUME_FILE_NAME,
  availableForWork: true,
  // Portrait photo imported from src/assets/images/linkedin-pic.png
  profileImage: portraitImage,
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
