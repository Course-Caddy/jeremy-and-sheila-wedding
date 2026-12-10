"use client";

import { useEffect, useRef, useState } from "react";
import { Floral, Monogram } from "./ornaments";
import { PASSPHRASE_HASH, wedding } from "@/lib/wedding";

/*
 * Passphrase splash page. The site is static (GitHub Pages), so this is a privacy curtain
 * that keeps casual visitors and search engines out, not real security.
 * Only a hash of the passphrase is stored. Change it in src/lib/wedding.ts.
 */

const storageKey = "sheila-jeremy-passphrase";

// Small non-cryptographic hash (cyrb53). crypto.subtle isn't available on plain http.
export function hashPassphrase(input: string, seed = 7) {
  const s = input.trim().toLowerCase();
  let a = 0xdeadbeef ^ seed, b = 0x41c6ce57 ^ seed;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

export function PassphraseGate({ children }: { children: React.ReactNode }) {
  // null = still checking this browser (renders a blank paper page, so nothing flashes).
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(storageKey); } catch { /* storage blocked */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    setUnlocked(saved === PASSPHRASE_HASH);
  }, []);

  if (unlocked) return <>{children}</>;
  if (unlocked === null) return <div className="gate-stage" aria-hidden="true" />;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (hashPassphrase(value) !== PASSPHRASE_HASH) {
      setError(true);
      input.current?.select();
      return;
    }
    try { localStorage.setItem(storageKey, PASSPHRASE_HASH); } catch { /* still lets them in this visit */ }
    setLeaving(true);
    window.setTimeout(() => { setUnlocked(true); window.scrollTo(0, 0); }, 650);
  }

  return <main className={`gate-stage ${leaving ? "gate-stage--leaving" : ""}`}>
    <section className="gate paper" aria-labelledby="gate-names">
      <Floral corner="top-right" eager />
      <Floral corner="bottom-left" eager />
      <div className="gate-content">
        <Monogram />
        <p className="eyebrow ruled">Welcome</p>
        <h1 id="gate-names" className="gate-names">
          <span>{wedding.bride} <em>&amp;</em></span>
          <span>{wedding.groom}</span>
        </h1>
        <p className="hero-date"><time dateTime={wedding.isoDate}>{wedding.date}</time> · {wedding.city}</p>
        <form className="gate-form" onSubmit={submit} noValidate>
          <label htmlFor="passphrase">Please enter the passphrase from your invitation</label>
          <div className="gate-row">
            <input id="passphrase" ref={input} type="password" value={value} autoComplete="off" autoCapitalize="none"
              autoCorrect="off" spellCheck={false} aria-invalid={error} aria-describedby={error ? "passphrase-error" : undefined}
              onChange={(event) => { setValue(event.target.value); setError(false); }} />
            <button className="button" type="submit">Enter</button>
          </div>
          <p id="passphrase-error" className="gate-error" role="alert">
            {error ? "That isn’t quite it. Please check your invitation and try again." : ""}
          </p>
        </form>
      </div>
    </section>
  </main>;
}
