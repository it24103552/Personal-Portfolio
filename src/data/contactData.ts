/**
 * contactData.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for the Contact section ("Let’s Build Something Together").
 * Contains personal contact details, social links, subject quick picks,
 * and resume configuration. Derived from src/data/publicProfile.ts.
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

export interface ResumeCardData {
  title: string;
  description: string;
  buttonText: string;
  disabled: boolean;
  badgeText: string;
  /**
   * HOW TO ENABLE RESUME DOWNLOAD:
   * 1. Place your resume PDF file inside the `/public/resume/` folder (e.g. `/public/resume/Madushan_AHK_Resume.pdf`).
   * 2. Set `resumeFileUrl: '/resume/Madushan_AHK_Resume.pdf'` below (or in `publicProfile.resumeUrl`).
   * 3. Set `disabled: false`.
   * The ResumeCard component will automatically hide "Coming Soon" and render an active download button.
   */
  resumeFileUrl: string | null;
  resumeFileName: string;
}

export const contactSectionHeader = {
  title: 'Let’s Build Something Together',
  subtitle:
    "Whether you're looking for a passionate software engineering intern, a project collaborator, or simply want to connect, I'd be happy to hear from you.",
} as const;

export const contactSubjectPresets = [
  'Internship Opportunity',
  'Collaboration',
  'Inquiry',
] as const;

export const contactInfoData: {
  email: string;
  phone: string | null;
  location: string;
  availability: string;
  statusBadge: string;
  recipientFirstName: string;
  items: ContactInfoItem[];
} = {
  email: publicProfile.email,
  phone: publicProfile.phone,
  location: publicProfile.location,
  availability: 'Open for Internship Opportunities',
  statusBadge: 'Available',
  recipientFirstName: publicProfile.firstName,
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
 * Disabled by default with "Coming Soon" badge until a resume URL is configured.
 */
export const resumeCardData: ResumeCardData = {
  title: 'Resume',
  description: publicProfile.resumeUrl
    ? 'Download my latest resume in PDF format.'
    : 'My professional resume will be available soon.',
  buttonText: 'Download Resume',
  disabled: !publicProfile.resumeUrl,
  badgeText: 'Coming Soon',
  resumeFileUrl: publicProfile.resumeUrl,
  resumeFileName: publicProfile.resumeFileName,
};
