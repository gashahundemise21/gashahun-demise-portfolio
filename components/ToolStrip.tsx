'use client';
import { useState } from 'react';

// The moving strip of tools under the hero. The list is drawn twice so the loop has no gap.
// It keeps moving under the mouse; a click or tap pauses it, and another starts it again.
export function ToolStrip({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={paused ? 'strip paused' : 'strip'} aria-hidden="true" onClick={() => setPaused(!paused)}>
      <div className="strip-track">
        {[0, 1].map(copy => (
          <ul key={copy}>{items.map(t => <li key={t}>{t}</li>)}</ul>
        ))}
      </div>
    </div>
  );
}
