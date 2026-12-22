/**
 * education.ts
 * ─────────────────────────────────────────────────────────────
 * Academic background for Madushan A.H.K.
 */

import type { EducationEntry } from '@/types/experience.types';

export const education: EducationEntry[] = [
  {
    id: 'edu-sliit-bsc-it',
    institution: 'SLIIT',
    degree: 'BSc (Hons)',
    field: 'Information Technology',
    // Started in 2024 to align with expected graduation of 2028 (4-year programme)
    startDate: '2024-01-01',
    // Expected graduation — still in progress
    endDate: null,
    location: 'Sri Lanka',
    highlights: [
      'Expected graduation: 2028',
      'Focused on Software Engineering, Full Stack Development, Mobile Application Development, and Database Management',
    ],
    institutionUrl: 'https://www.sliit.lk',
  },
];
