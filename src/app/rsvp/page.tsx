import type { Metadata } from "next";
import Link from "next/link";
import { Floral, Flourish, Footer } from "@/components/ornaments";
import { wedding } from "@/lib/wedding";
import { RSVPForm } from "./rsvp-form";

export const metadata: Metadata = { title: "RSVP" };

export default function RSVPPage() {
  return <>
    <main id="main" className="reply-stage">
      <section className="reply-card paper" aria-labelledby="reply-title">
        <Floral corner="top-right" eager />
        <div className="reply-content">
          <div className="centered reply-heading">
            <p className="reply-names">{wedding.bride} <em>&amp;</em> {wedding.groom}</p>
            <h1 id="reply-title" className="section-title">Kindly Reply</h1>
            <Flourish />
            <p>Please respond by {wedding.replyBy}.</p>
          </div>
          <RSVPForm />
          <div className="centered back-link"><Link className="text-link" href="/">Back to the wedding</Link></div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
