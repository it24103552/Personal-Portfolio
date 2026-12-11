/**
 * QuickLinks.tsx
 * ─────────────────────────────────────────────────────────────
 * Quick navigation card allowing visitors to smoothly scroll to any
 * major portfolio section directly from the Contact area.
 */

import { Compass } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { quickNavigationLinks } from '@/data/contactData';

export function QuickLinks() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <Card
      variant="glass"
      padding="md"
      className="border border-white/20 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <Compass className="h-4 w-4 text-brand-primary" />
        <h4 className="text-sm font-bold text-text-primary">
          Quick Navigation
        </h4>
      </div>

      <nav aria-label="Contact quick navigation">
        <ul className="flex flex-wrap gap-2">
          {quickNavigationLinks.map((link) => (
            <li key={link.sectionId}>
              <a
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.sectionId)}
                className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary bg-surface/80 dark:bg-slate-800/80 border border-border/80 hover:border-brand-primary/60 hover:text-brand-primary hover:bg-brand-primary/5 transition-all duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Card>
  );
}
