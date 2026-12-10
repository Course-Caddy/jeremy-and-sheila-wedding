import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import { Nav } from "@/components/interactive";
import { PassphraseGate } from "@/components/passphrase-gate";
import { wedding } from "@/lib/wedding";
import "./globals.css";

const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--script" });
const capitals = Cinzel({ subsets: ["latin"], variable: "--capitals" });
const serif = Cormorant_Garamond({ weight: ["400", "500", "600", "700"], style: ["normal", "italic"], subsets: ["latin"], variable: "--serif" });

export const metadata: Metadata = {
  title: { default: `${wedding.bride} & ${wedding.groom} | ${wedding.date}`, template: "%s | Sheila & Jeremy" },
  robots: { index: false, follow: false },
  description: `Join ${wedding.brideFullName} and ${wedding.groomFullName} for their wedding on ${wedding.date} in ${wedding.city}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${capitals.variable} ${serif.variable}`}>
      <body>
        <PassphraseGate>
          <a className="skip-link" href="#main">Skip to content</a>
          <Nav />
          {children}
        </PassphraseGate>
      </body>
    </html>
  );
}
