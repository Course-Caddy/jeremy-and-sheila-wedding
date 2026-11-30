import Image from "next/image";
import Link from "next/link";
import { wedding } from "@/lib/wedding";

export function Monogram() {
  return <svg className="monogram" viewBox="0 0 80 56" aria-hidden="true"><use href="/monogram.svg#letters" /></svg>;
}

export function Floral({ corner, eager = false }: { corner: "top-right" | "bottom-left"; eager?: boolean }) {
  const top = corner === "top-right";
  return (
    <Image
      className={`floral floral--${corner}`}
      src={`/images/floral-${corner}.png`}
      width={top ? 616 : 465}
      height={top ? 625 : 738}
      sizes={top ? "(max-width: 640px) 58vw, 440px" : "(max-width: 640px) 42vw, 320px"}
      loading={eager ? "eager" : "lazy"}
      alt=""
    />
  );
}

export function RoseSprig() {
  return <svg className="rose-sprig" viewBox="0 0 180 200" fill="none" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M26 199c54-34 86-79 98-141M73 160c-5-30-14-52-31-70m66 25c11-19 26-32 47-41" />
    <path d="M123 65c-19-6-34-22-29-36 4-12 16-13 24-18 9-6 22-5 29 2 7 6 8 14 12 20 6 11-8 28-36 32Z" />
    <path d="M95 30c13-7 18 1 27 9 13 10 27 4 36-6m-39-22c-10 8-6 18 3 22 10 4 24 0 25-9 1-8-15-11-20-4-4 5 4 8 10 4m-15 15c-11 3-11 16 1 26m21-21c0 10-10 18-21 21" />
    <path d="M42 91c-17 1-27-10-24-28 14-1 27 9 24 28Zm0 0L23 69m132 5c-2-14 8-25 20-27 3 14-5 26-20 27Zm0 0 15-20" />
    <path d="M58 174c-17-1-28-12-31-26 15 1 30 9 31 26Zm0 0-24-20m51-9c15-22 33-25 53-24-9 18-28 26-53 24Zm0 0 44-19m-63 4c-16-8-22-19-20-36 14 7 24 20 20 36Zm0 0-14-27" />
  </svg>;
}

export function Flourish() {
  return <svg className="flourish" viewBox="0 0 180 30" fill="none" aria-hidden="true">
    <path d="M1 15h178M56 15c20 0 31-3 42-11 13-9 22-1 9 8M123 15c-20 0-31 3-42 11-13 9-22 1-9-8" stroke="currentColor" strokeWidth=".85" />
  </svg>;
}

export function Ribbon() {
  return <svg className="ribbon" viewBox="0 0 360 200" fill="none" aria-hidden="true">
    <defs><linearGradient id="satin" x1="221" y1="29" x2="278" y2="151" gradientUnits="userSpaceOnUse"><stop stopColor="#f9ded5" /><stop offset=".35" stopColor="#e1a399" /><stop offset=".58" stopColor="#f6c9bd" /><stop offset="1" stopColor="#c8837c" /></linearGradient></defs>
    <path d="M360 0c-114 45-38 115-130 113C159 111 119 75 0 189l52 11c90-88 119-52 189-54C353 143 289 80 360 52Z" fill="url(#satin)" />
    <path d="M360 2c-110 45-37 113-130 113C154 114 115 80 4 189m356-137c-70 29-8 91-119 94-72 2-103-34-188 53" stroke="#fff1e7" strokeOpacity=".75" />
  </svg>;
}

export function Ballroom() {
  return <svg className="ballroom-art" viewBox="0 0 340 226" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M27 204h286M36 211h268M51 197h238M64 191V91a106 106 0 0 1 212 0v100M78 191V94a92 92 0 0 1 184 0v97M96 188V97a74 74 0 0 1 148 0v91M42 99h58m140 0h58M48 106h46m152 0h46M53 112h35m164 0h35M53 184h35m164 0h35M49 190h43m156 0h43M59 112v72m8-72v72m8-72v72m8-72v72m174-72v72m8-72v72m8-72v72m8-72v72M107 188h126m-113-7h100m-87-7h74" />
    <path d="M170 25v91m-4-56 4-8 4 8-4 8Zm-4 48h16m-11 8h6l-3 7Zm-21-23c0 19 16 20 21 7 5 13 21 12 21-7m-52 16c0 23 25 30 31 6 6 24 31 17 31-6m-68 12c0 22 28 33 37 7 9 26 37 15 37-7m-61-33h6m36 0h6m-58 16h6m56 0h6m-74 12h6m68 0h6m-40 24v10m-4 0 4 7 4-7-4-6Z" />
    <path d="m118 78 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm103-3 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />
  </svg>;
}

const experiencePaths = {
  dinner: "M9 31h46M14 28a18 18 0 0 1 36 0Zm18-18V7m-3 0h6M7 36h50M18 48h28",
  island: "M9 45c8-4 15-4 23 0s15 4 23 0M13 52c7-3 13-3 19 0s12 3 19 0M28 38c5-10 5-19 2-25m0 0c-6-5-13-4-17 2 7-2 13-2 17-2Zm0 0c4-7 12-8 18-3-8 0-13 1-18 3Zm0 0c7 0 12 4 14 11-5-5-9-8-14-11ZM47 20a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z",
  spa: "M32 46C19 35 22 23 32 15c10 8 13 20 0 31Zm0 0C16 46 9 39 9 28c11 0 18 6 23 18Zm0 0c16 0 23-7 23-18-11 0-18 6-23 18ZM18 52h28",
};

export function ExperienceIcon({ kind }: { kind: keyof typeof experiencePaths }) {
  return <svg className="experience-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={experiencePaths[kind]} /></svg>;
}

export function Footer() {
  return <footer className="footer paper">
    <Link href="/" className="footer-seal" aria-label="Sheila and Jeremy home"><Monogram /></Link>
    <p>{wedding.date} <span aria-hidden="true">·</span> {wedding.city}</p>
    <p className="hashtag">{wedding.hashtag}</p>
  </footer>;
}
