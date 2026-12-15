/**
 * footerData.ts
 * ─────────────────────────────────────────────────────────────
 * Structured data for the Portfolio Footer.
 * Reuses identity, email, social URLs, availability, and main
 * navigation order from existing data modules (no duplication).
 */

import { SECTION_IDS } from '@/constants';
import { contactInfoData } from '@/data/contactData';
import { navLinks } from '@/data/navigation';
import { publicProfile, publicSocialLinks } from '@/data/publicProfile';

export interface FooterNavLink {
  label: string;
  href: string;
  sectionId: string;
}

export interface FooterSocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'Facebook';
  url: string | null;
  ariaLabel: string;
}

const findPublicSocialUrl = (platform: 'github' | 'linkedin' | 'facebook'): string | null =>
  publicSocialLinks.find((link) => link.platform === platform)?.url ?? null;

export const footerData = {
  name: publicProfile.name,
  wordmark: publicProfile.firstName.toUpperCase(),
  role: publicProfile.title,
  email: publicProfile.email,
  location: publicProfile.location,
  availability: contactInfoData.availability,
  tagline:
    'Building scalable software solutions while continuously learning modern technologies.',
  techStackNote: 'Built with React, TypeScript, Tailwind CSS and Framer Motion.',
  builtWith: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] as const,
  navigation: [
    { label: 'Home', href: `#${SECTION_IDS.hero}`, sectionId: SECTION_IDS.hero },
    ...navLinks.map((item) => ({
      label: item.label,
      href: item.href,
      sectionId: item.sectionId,
    })),
  ] as FooterNavLink[],
  socialLinks: [
    {
      platform: 'GitHub',
      url: findPublicSocialUrl('github'),
      ariaLabel: 'GitHub Profile',
    },
    {
      platform: 'LinkedIn',
      url: findPublicSocialUrl('linkedin'),
      ariaLabel: 'LinkedIn Profile',
    },
    {
      platform: 'Facebook',
      url: findPublicSocialUrl('facebook'),
      ariaLabel: 'Facebook Profile',
    },
  ] as FooterSocialLink[],
} as const;
