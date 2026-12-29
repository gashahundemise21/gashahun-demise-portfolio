'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// The id of the section the reader is in: the last one whose top has passed 40% of the screen.
// Null above the first section and on pages that have none of these ids. Pass a constant list.
export function useActiveSection(ids: readonly string[]) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // The last section can be too short to reach the line, so the page end counts as reaching it.
      const last = ids[ids.length - 1];
      if (current && scrollY + innerHeight >= document.documentElement.scrollHeight - 2 && document.getElementById(last)) current = last;
      setActive(current);
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    queue();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, [ids, pathname]);

  return active;
}
