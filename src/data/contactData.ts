/**
 * contactData.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for the Contact section ("Let's Build Something Together").
 * Contains all personal details, social links, resume configuration, quick navigation links,
 * and current focus topics. Zero hardcoded data inside components.
 */

import { publicProfile, publicSocialLinks } from '@/data/publicProfile';

export interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  iconName: string;
}

export interface SocialButtonItem {
  id: string;
  platform: 'GitHub' | 'LinkedIn' | 'Facebook';
  url: string | null;
  ariaLabel: string;
  iconName: string;
}

export interface QuickLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface ResumeCardData {
  title: string;
  description: string;
  buttonText: string;
  disabled: boolean;
  badgeText: string;
  /**
   * HOW TO ENABLE RESUME DOWNLOAD:
   * 1. Place your resume PDF file inside the `/public/resume/` folder (e.g. `/public/resume/Madushan_AHK_Resume.pdf`).
   * 2. Set `resumeFileUrl: '/resume/Madushan_AHK_Resume.pdf'` below.
   * 3. Set `disabled: false`.
   * That's it! The ResumeCard component will automatically render an active download button.
   */
  resumeFileUrl: string | null;
}

export const contactSectionHeader = {
  overline: 'GET IN TOUCH',
  title: "Let's Build Something Together",
  subtitle:
    "Whether you're looking for a passionate software engineering intern, a project collaborator, or simply want to connect, I'd be happy to hear from you.",
} as const;

export const contactInfoData: {
  email: string;
  phone: string | null;
  location: string;
  availability: string;
  statusBadge: string;
  items: ContactInfoItem[];
} = {
  email: publicProfile.email,
  phone: publicProfile.phone,
  location: publicProfile.location,
  availability: 'Open for Internship Opportunities',
  statusBadge: 'Available',
  items: [
    {
      id: 'email',
      label: 'Email',
      value: publicProfile.email,
      href: `mailto:${publicProfile.email}`,
      iconName: 'mail',
    },
    ...(publicProfile.phone
      ? [
          {
            id: 'phone',
            label: 'Phone',
            value: publicProfile.phone,
            href: `tel:${publicProfile.phone}`,
            iconName: 'phone',
          },
        ]
      : []),
    {
      id: 'location',
      label: 'Location',
      value: publicProfile.location,
      iconName: 'mapPin',
    },
    {
      id: 'availability',
      label: 'Availability',
      value: 'Open for Internship Opportunities',
      iconName: 'briefcase',
    },
  ],
};

const findPublicSocialUrl = (platform: 'github' | 'linkedin' | 'facebook'): string | null =>
  publicSocialLinks.find((link) => link.platform === platform)?.url ?? null;

/**
 * Social links derived from src/data/publicProfile.ts.
 * Returns null until real profile URLs are added (no generic placeholder links).
 */
export const contactSocialButtons: SocialButtonItem[] = [
  {
    id: 'github',
    platform: 'GitHub',
    url: findPublicSocialUrl('github'),
    ariaLabel: 'Visit GitHub profile',
    iconName: 'github',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    url: findPublicSocialUrl('linkedin'),
    ariaLabel: 'Visit LinkedIn profile',
    iconName: 'linkedin',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    url: findPublicSocialUrl('facebook'),
    ariaLabel: 'Visit Facebook profile',
    iconName: 'facebook',
  },
];

/**
 * Resume card configuration.
 * Disabled by default with "Coming Soon" badge.
 */
export const resumeCardData: ResumeCardData = {
  title: 'Resume',
  description: 'My professional resume will be available soon.',
  buttonText: 'Download Resume',
  disabled: true,
  badgeText: 'Coming Soon',
  resumeFileUrl: null,
};

/**
 * Quick navigation links for smooth scrolling to major sections.
 */
export const quickNavigationLinks: QuickLinkItem[] = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Journey', href: '#journey', sectionId: 'journey' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

/**
 * Current focus / exploration topics card.
 */
export const currentFocusTopics: string[] = [
  'Flutter',
  'Supabase',
  'React',
  'AI-driven Software Development',
  'Clean Architecture',
];
