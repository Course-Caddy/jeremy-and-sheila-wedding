import Link from "next/link";
import { Countdown, InvitationIntro, Reveal } from "@/components/interactive";
import { Ballroom, ExperienceIcon, Floral, Flourish, Footer, Monogram, Ribbon, RoseSprig } from "@/components/ornaments";
import { directions, faq, HONEYMOON_FUND_URL, hotels, schedule, wedding } from "@/lib/wedding";

const experiences = [
  { kind: "dinner", title: "Sunset Dinner" },
  { kind: "island", title: "Island Excursion" },
  { kind: "spa", title: "Couples Spa Day" },
] as const;

export default function Home() {
  return <>
    <InvitationIntro />
    <main id="main">
      <section className="hero-stage" aria-labelledby="names">
        <div className="hero paper">
          <Floral corner="top-right" eager />
          <Floral corner="bottom-left" eager />
          <Ribbon />
          <div className="glints" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="hero-content">
            <p className="eyebrow ruled">Save the Date</p>
            <h1 id="names" className="hero-names">
              <span>{wedding.bride} <em>&amp;</em></span>
              <span>{wedding.groom}</span>
            </h1>
            <p className="surname">{wedding.surname}</p>
            <Flourish />
            <p className="hero-date"><time dateTime={wedding.isoDate}>{wedding.weekday}, {wedding.date}</time></p>
            <p className="eyebrow hero-city">{wedding.city}</p>
            <Countdown />
            <Link className="button" href="/rsvp">RSVP</Link>
          </div>
        </div>
      </section>

      <section id="story" className="section story paper">
        <Reveal className="narrow centered">
          <Monogram />
          <h2 className="section-title">Our Story</h2>
          <Flourish />
          <p>Of all the days we’ve shared, this is the one we get to share with all of you. We’re looking forward to standing together in a room filled with the people we love.</p>
          <p>We hope you’ll join us for the vows, stay for dinner and dancing, and help us make a few new memories along the way.</p>
          <blockquote>“What a joy to begin this next chapter with you beside us.”</blockquote>
        </Reveal>
      </section>

      <section id="celebration" className="section celebration paper">
        <Reveal className="container">
          <div className="centered">
            <h2 className="section-title">The Celebration</h2>
            <Flourish />
          </div>
          <div className="celebration-grid">
            <div className="venue">
              <Ballroom />
              <h3>{wedding.venue}</h3>
              <address>{wedding.address}<br />{wedding.venueCity}</address>
              <a className="text-link" href={directions}>Get Directions</a>
            </div>
            <div className="schedule">
              <p className="eyebrow">{wedding.weekday}, {wedding.date}</p>
              <p>Ceremony at {wedding.time}{schedule.length === 0 && " · Reception to follow"}</p>
              {schedule.length > 0 && <ol>
                {schedule.map((item) => <li key={item.title}><span>{item.time}</span><h3>{item.title}</h3></li>)}
              </ol>}
              <p className="attire">{wedding.attire}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="travel" className="section travel paper">
        <Reveal className="container">
          <div className="centered">
            <h2 className="section-title">Travel &amp; Stay</h2>
            <Flourish />
            <p>Flying in? The nearest airport is {wedding.airport}.</p>
          </div>
          <div className="hotels">
            {hotels.map((hotel) => <article key={hotel.name} className="hotel">
              <p className="eyebrow">{hotel.brand}</p>
              <h3>{hotel.name}</h3>
              <p>{hotel.address}</p>
              <p className="area">{hotel.area}</p>
              {hotel.roomBlock && <p>Room block code <strong>{hotel.roomBlock}</strong></p>}
              {hotel.bookingUrl
                ? <a className="text-link" href={hotel.bookingUrl} aria-label={`Book ${hotel.name}`}>Book</a>
                : <span className="booking-placeholder">Book · link to come</span>}
            </article>)}
          </div>
        </Reveal>
      </section>

      <section id="honeymoon" className="section honeymoon paper">
        <Reveal className="container centered">
          <h2 className="section-title">Honeymoon Fund</h2>
          <Flourish />
          <p className="narrow">Having you there to celebrate with us is the gift we’ll remember most. If you’d like to give something, you can help us make a few memories on our first trip as newlyweds.</p>
          <div className="experiences">
            {experiences.map(({ kind, title }) => <div key={kind}><ExperienceIcon kind={kind} /><h3>{title}</h3></div>)}
          </div>
          {HONEYMOON_FUND_URL
            ? <a className="button" href={HONEYMOON_FUND_URL} target="_blank" rel="noopener noreferrer">Contribute to our honeymoon</a>
            : <><button className="button" disabled>Contribute to our honeymoon</button><p className="placeholder-note">Fund link to come.</p></>}
        </Reveal>
      </section>

      <section id="faq" className="section faq paper">
        <Reveal className="narrow">
          <div className="centered"><h2 className="section-title">FAQ</h2><Flourish /></div>
          <div className="questions">
            {faq.map(({ question, answer }) => <details key={question} name="wedding-faq">
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </Reveal>
      </section>

      <section className="rsvp-band" aria-labelledby="rsvp-heading">
        <RoseSprig />
        <Reveal className="centered">
          <Flourish />
          <h2 id="rsvp-heading" className="section-title">Kindly Reply</h2>
          <p>Please RSVP by {wedding.replyBy}.</p>
          <Link className="button" href="/rsvp">RSVP</Link>
        </Reveal>
      </section>
    </main>
    <Footer />
  </>;
}
