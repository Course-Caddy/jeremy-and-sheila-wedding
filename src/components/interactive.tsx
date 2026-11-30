"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Monogram } from "./ornaments";
import { wedding } from "@/lib/wedding";

const links = [
  ["story", "Our Story"],
  ["celebration", "The Celebration"],
  ["travel", "Travel & Stay"],
  ["honeymoon", "Honeymoon Fund"],
  ["faq", "FAQ"],
];

export function Nav() {
  const menu = useRef<HTMLDialogElement>(null);
  return <header className="site-header">
    <nav className="nav" aria-label="Main navigation">
      <Link className="nav-mark" href="/" aria-label="Sheila and Jeremy home"><Monogram /></Link>
      <div className="nav-links">
        {links.map(([id, label]) => <Link key={id} href={`/#${id}`}>{label}</Link>)}
      </div>
      <Link className="button nav-rsvp" href="/rsvp">RSVP</Link>
      <button className="menu-toggle" aria-haspopup="dialog" aria-controls="mobile-menu" onClick={() => menu.current?.showModal()}>
        <span aria-hidden="true" />Menu
      </button>
    </nav>
    <dialog id="mobile-menu" ref={menu} className="mobile-menu paper" aria-label="Wedding navigation" onClick={(event) => {
      if (event.target instanceof Element && event.target.closest("a")) menu.current?.close();
    }}>
      <button className="menu-close" onClick={() => menu.current?.close()}>Close <span aria-hidden="true">×</span></button>
      <div className="mobile-links">
        <Monogram />
        {links.map(([id, label]) => <Link key={id} href={`/#${id}`}>{label}</Link>)}
        <Link className="button" href="/rsvp">RSVP</Link>
      </div>
    </dialog>
  </header>;
}

const introKey = "sheila-jeremy-invitation-seen";

export function InvitationIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const started = useRef(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const invitation = dialog.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!invitation || preference.matches) return;
    try {
      if (!started.current && localStorage.getItem(introKey)) return;
      localStorage.setItem(introKey, "true");
    } catch {
      // The invitation still works when browser storage is unavailable.
    }
    started.current = true;
    const autoOpen = window.setTimeout(() => setOpened(true), 2500);
    const reduce = () => { if (preference.matches) invitation.close(); };
    preference.addEventListener("change", reduce);
    invitation.showModal();
    return () => {
      window.clearTimeout(autoOpen);
      preference.removeEventListener("change", reduce);
      invitation.close();
    };
  }, []);

  return <dialog className="intro" ref={dialog} aria-label="Save-the-date invitation">
    <motion.div className="intro-scene" animate={opened ? { opacity: [1, 1, 0] } : { opacity: 1 }}
      transition={{ duration: 2.1, times: [0, .74, 1], ease: "easeOut" }}
      onAnimationComplete={() => { if (opened) dialog.current?.close(); }}>
      <div className={`envelope ${opened ? "envelope--open" : ""}`}>
        <Image className="intro-card" src="/images/save-the-date.png" width={1086} height={1448} sizes="(max-width: 640px) 48vw, 250px" loading="eager"
          alt={`Save the date for ${wedding.bride} and ${wedding.groom}, ${wedding.date}, ${wedding.city}`} />
        <div className="envelope-pocket" />
        <div className="envelope-flap" />
        <button className="wax-seal" aria-label="Open the invitation" onClick={() => setOpened(true)} disabled={opened}><Monogram /></button>
      </div>
      <button className="skip-intro" onClick={() => dialog.current?.close()}>Skip</button>
    </motion.div>
  </dialog>;
}

function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}

const getRemaining = () => Math.max(0, Math.ceil((Date.parse(wedding.isoDate) - Date.now()) / 60000));
const getServerRemaining = () => null;

export function Countdown() {
  const minutes = useSyncExternalStore(subscribe, getRemaining, getServerRemaining);
  const values = minutes === null ? null : [Math.floor(minutes / 1440), Math.floor(minutes / 60) % 24, minutes % 60];
  return <dl className="countdown" aria-label="Countdown to the wedding">
    {["Days", "Hours", "Minutes"].map((unit, index) => <div key={unit}>
      <dt>{unit}</dt><dd>{values ? String(values[index]).padStart(2, "0") : "–"}</dd>
    </div>)}
  </dl>;
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={false}
    whileInView={reduce ? undefined : { opacity: [.55, 1], y: [17, 0] }}
    viewport={{ once: true, amount: .15 }} transition={{ duration: .85, ease: "easeOut" }}>
    {children}
  </motion.div>;
}
