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
  title: 'Software Developer',
  tagline: 'Building full-stack web, mobile, and database-driven software applications.',
  bio: `IT undergraduate at SLIIT passionate about building reliable full-stack web applications, \
cross-platform mobile apps, and well-structured database systems. Focused on Software Engineering, \
Full Stack Development, Mobile Application Development, and Database Management, with a goal of \
growing into a well-rounded Software Engineer.`,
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
