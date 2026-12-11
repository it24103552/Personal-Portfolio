/**
 * footerData.ts
 * ─────────────────────────────────────────────────────────────
 * Structured data for the Modern Developer Footer.
 * Derives identity and social URLs from src/data/publicProfile.ts.
 */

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
  role: publicProfile.title,
  tagline: 'Building scalable software solutions while continuously learning modern technologies.',
  copyright: `© 2026 ${publicProfile.name}`,
  techStackNote: 'Built with React, TypeScript, Tailwind CSS and Framer Motion.',
  navigation: [
    { label: 'Home', href: '#hero', sectionId: 'hero' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Projects', href: '#projects', sectionId: 'projects' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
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
