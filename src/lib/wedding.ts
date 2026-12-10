// Edit wedding details and vendor options here as plans are finalized.
export const wedding = {
  bride: "Sheila",
  groom: "Jeremy",
  brideFullName: "Sheila Spence",
  groomFullName: "Jeremy Penderman",
  surname: "Penderman",
  isoDate: "2027-06-05T14:00:00-04:00",
  date: "June 5, 2027",
  weekday: "Saturday",
  time: "2:00 PM",
  city: "Raleigh, North Carolina",
  venue: "The Grand Marquise Ballroom",
  address: "205 New Fidelity Court",
  venueCity: "Garner, NC 27529",
  attire: "Formal",
  rsvpDeadline: "2027-04-24",
  replyBy: "April 24, 2027",
  hashtag: "#PendermanForever",
  airport: "Raleigh-Durham International (RDU)",
} as const;

export const directions = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${wedding.venue}, ${wedding.address}, ${wedding.venueCity}`);

export const schedule: { time: string; title: string }[] = [];

type Hotel = { brand: string; name: string; address: string; area: string; bookingUrl?: string; roomBlock?: string };

export const hotels: Hotel[] = [
  { brand: "Marriott", name: "SpringHill Suites by Marriott Raleigh Garner", address: "4108 Virtuous St, Garner, NC 27529", area: "Closest to the ballroom" },
  { brand: "Hilton", name: "Tru by Hilton Raleigh Garner", address: "Garner, NC", area: "Near the ballroom" },
  { brand: "Marriott", name: "Raleigh Marriott Crabtree Valley", address: "4500 Marriott Dr, Raleigh, NC", area: "About 12 mi · Crabtree Valley" },
  { brand: "Hilton", name: "Hilton Raleigh North Hills", address: "Raleigh, NC", area: "North Raleigh · about 12 mi" },
];

// Passphrase for the splash page (currently "Married2027"; capitals and spaces don't matter).
// Only a scrambled hash is stored here so the word isn't readable in the public code.
// To change it, run:  node scripts/passphrase-hash.mjs "NewPassphrase"  and paste the result.
// Changing it asks everyone to enter the new one.
export const PASSPHRASE_HASH = "y3tst5r69b";

// Google Apps Script web app that saves RSVPs to the Google Sheet.
// Paste the "Web app URL" here after deploying google-apps-script/Code.gs (see its README).
export const RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyk3dWizXxaBGw4DPwqFTeHTtZhKFphbHLDSnkn65JyMkYk5u-6AagJniSaPMyK2g8vcw/exec";

export const HONEYMOON_FUND_URL: string | undefined = "https://www.honeyfund.com/site/spence-penderman-06-05-2027";

export const meals: string[] = [];

export const faq = [
  { question: "Are children invited?", answer: "We love your little ones, but our wedding will be an adults-only celebration. We hope you'll enjoy a night off and celebrate with us!" },
  { question: "Where should I park?", answer: "The ballroom sits in a large parking lot with more than enough room for everyone, so just pull in and park." },
  { question: "What should I wear?", answer: `The dress code is ${wedding.attire.toLowerCase()}. A suit, tuxedo, evening gown, or formal cocktail dress is welcome.` },
  { question: "May I bring a plus-one?", answer: "If your invitation includes a guest, please include their name when you RSVP." },
  { question: "When should I RSVP?", answer: `Please reply by ${wedding.replyBy}.` },
  { question: "Do you have a registry?", answer: "Celebrating with you is the best gift. If you would like to give something, we have a honeymoon fund." },
];
