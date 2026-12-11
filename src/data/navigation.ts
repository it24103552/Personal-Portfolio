/**
 * navigation.ts
 * Nav links for the main navigation bar.
 * sectionId entries are used by useScrollSpy for home-page sections.
 */

import { SECTION_IDS } from '@/constants';
import type { NavLink } from '@/types/common.types';

export const navLinks: NavLink[] = [
  { label: 'About', href: `#${SECTION_IDS.about}`, sectionId: SECTION_IDS.about },
  { label: 'Skills', href: `#${SECTION_IDS.skills}`, sectionId: SECTION_IDS.skills },
  { label: 'Journey', href: `#${SECTION_IDS.journey}`, sectionId: SECTION_IDS.journey },
  { label: 'Projects', href: `#${SECTION_IDS.projects}`, sectionId: SECTION_IDS.projects },
  { label: 'Contact', href: `#${SECTION_IDS.contact}`, sectionId: SECTION_IDS.contact },
];
