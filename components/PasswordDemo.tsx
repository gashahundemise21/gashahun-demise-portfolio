'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, RefreshCw } from 'lucide-react';
import { MAX, MIN, TYPES, generatePassword, strength, type CharType, type Options } from '@/lib/password';

const START: Options = { length: 16, uppercase: true, lowercase: true, numbers: true, symbols: true, skipLookAlikes: false, avoidRepeats: false };
const TYPE_LABELS: [CharType, string, string][] = [['uppercase', 'Uppercase', 'A–Z'], ['lowercase', 'Lowercase', 'a–z'], ['numbers', 'Numbers', '0–9'], ['symbols', 'Symbols', '!@#']];
const KEEP = 5;      // passwords in the session list
const SETTLE = 520;  // ms for the characters to settle

const tone = (c: string) => (/[0-9]/.test(c) ? 'num' : /[A-Za-z]/.test(c) ? undefined : 'sym');
const NOISE = Object.values(TYPES).join('');

/** A working copy of the generator. Everything stays in this component's memory: no network, no storage. */
export function PasswordDemo() {
  const [options, setOptions] = useState(START);
  const [password, setPassword] = useState('');
  const [shown, setShown] = useState('•'.repeat(START.length)); // what the settling animation shows
  const [history, setHistory] = useState<string[]>([]);
  const [copied, setCopied] = useState('');   // the password last copied
  const [note, setNote] = useState('');       // read out by screen readers
  const frame = useRef(0);

  // `settle` runs the animation; dragging the slider shows each result at once.
  const show = useCallback((next: string, settle: boolean) => {
    cancelAnimationFrame(frame.current);
    setPassword(next);
    setCopied('');
    if (!settle || matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(next);
    const start = performance.now();
    const step = (now: number) => {
      const done = Math.floor(Math.max(0, now - start) / SETTLE * next.length);
      // The passing characters are decoration, so Math.random is fine here; the password is already made.
      setShown(done >= next.length ? next : next.slice(0, done) + Array.from({ length: next.length - done }, () => NOISE[Math.floor(Math.random() * NOISE.length)]).join(''));
      if (done < next.length) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  // The first password is made in the browser, never on the server.
  useEffect(() => {
    frame.current = requestAnimationFrame(() => show(generatePassword(START), true));
    return () => cancelAnimationFrame(frame.current);
  }, [show]);

  const generate = () => {
    if (password) setHistory(h => [password, ...h].slice(0, KEEP));
    show(generatePassword(options), true);
    setNote('New password made');
  };
  const change = (patch: Partial<Options>) => {
    const next = { ...options, ...patch };
    setOptions(next);
    show(generatePassword(next), !('length' in patch));
  };
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setNote('Copied');
    } catch {
      setNote('Your browser blocked copying. Select the password and copy it yourself.');
    }
  };

  const types = TYPE_LABELS.filter(([t]) => options[t]).length;
  const { score, label } = strength(password);
  const blocked = note.startsWith('Your browser');

  return (
    <section id="demo" className="demo" aria-labelledby="demo-title">
      <div className="demo-head">
        <h2 id="demo-title"><span className="live" aria-hidden="true" />Live demo</h2>
        <span>Runs on your device</span>
      </div>

      <div className="demo-screen">
        <output className="sr-only" aria-label="Password" aria-live="off">{password}</output>
        <p className="demo-password" aria-hidden="true">
          {[...shown].map((c, i) => <span key={i} data-tone={tone(c)}>{c}</span>)}
        </p>
        <div className="demo-meter" data-score={password ? score : 0}>
          <span className="demo-bars" aria-hidden="true">{[1, 2, 3, 4, 5].map(n => <i key={n} className={password && n <= score ? 'on' : undefined} />)}</span>
          <span><span className="sr-only">Strength: </span>{password ? label : '…'}</span>
        </div>
        <div className="actions">
          <button type="button" className="button primary" onClick={generate}><RefreshCw size={16} aria-hidden="true" />Generate</button>
          <button type="button" className="button secondary" onClick={() => copy(password)} disabled={!password}>
            {copied && copied === password ? <><Check size={16} aria-hidden="true" />Copied</> : <><Copy size={16} aria-hidden="true" />Copy</>}
          </button>
        </div>
        <p className={blocked ? 'demo-note' : 'sr-only'} role="status">{note}</p>
      </div>

      <div className="demo-options">
        <div className="demo-length">
          <label htmlFor="demo-length">Length</label>
          <output htmlFor="demo-length">{options.length}</output>
          <input id="demo-length" type="range" min={MIN} max={MAX} value={options.length} onChange={e => change({ length: Number(e.target.value) })}
            style={{ '--fill': `${((options.length - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties} />
        </div>
        <fieldset>
          <legend>Characters</legend>
          {TYPE_LABELS.map(([t, name, sample]) => (
            // The last chosen type cannot be switched off: a password needs at least one.
            <label key={t} className="demo-check"><input type="checkbox" checked={options[t]} disabled={options[t] && types === 1} onChange={e => change({ [t]: e.target.checked })} />{name}<span aria-hidden="true">{sample}</span></label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Extra rules</legend>
          <label className="demo-check"><input type="checkbox" checked={options.skipLookAlikes} onChange={e => change({ skipLookAlikes: e.target.checked })} />Skip look-alikes<span aria-hidden="true">0 O 1 l</span></label>
          <label className="demo-check"><input type="checkbox" checked={options.avoidRepeats} onChange={e => change({ avoidRepeats: e.target.checked })} />Avoid repeats</label>
        </fieldset>
      </div>

      {history.length > 0 && (
        <div className="demo-history">
          <div><h3>This session</h3><button type="button" onClick={() => setHistory([])}>Clear</button></div>
          <ul>
            {history.map((p, i) => (
              <li key={p + i}><code>{p}</code><button type="button" aria-label={`Copy earlier password ${i + 1}`} onClick={() => copy(p)}>{copied === p ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}</button></li>
            ))}
          </ul>
        </div>
      )}
      <p className="demo-foot">Made with the Web Crypto API. Nothing is sent or saved; closing the tab clears it.</p>
    </section>
  );
}
