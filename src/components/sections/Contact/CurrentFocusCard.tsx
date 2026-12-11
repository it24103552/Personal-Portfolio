/**
 * CurrentFocusCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Small card showcasing technologies and practices currently being explored.
 */

import { Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { currentFocusTopics } from '@/data/contactData';

export function CurrentFocusCard() {
  return (
    <Card
      variant="glass"
      padding="md"
      className="border border-white/20 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl"
    >
      <div className="flex items-center gap-2.5 mb-3">
        <Sparkles className="h-4 w-4 text-brand-secondary" />
        <h4 className="text-sm font-bold text-text-primary">
          Currently Exploring
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {currentFocusTopics.map((topic) => (
          <span
            key={topic}
            className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/20 dark:bg-brand-primary/15"
          >
            {topic}
          </span>
        ))}
      </div>
    </Card>
  );
}
