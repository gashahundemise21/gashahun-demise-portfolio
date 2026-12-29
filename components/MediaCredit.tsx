import type { Credit } from '@/lib/content';

// Source and licence line for images adapted from a public dataset.
export function MediaCredit({ credit }: { credit?: Credit }) {
  if (!credit) return null;
  return <a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.text}</a>;
}
