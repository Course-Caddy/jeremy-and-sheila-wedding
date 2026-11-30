export const wedding = {
  bride: "Sheila",
  groom: "Jeremy",
  brideFullName: "Sheila Spence",
  groomFullName: "Jeremy Penderman",
  surname: "Penderman",
  isoDate: "2027-06-05T14:00:00-04:00",
  date: "June 5, 2027",
  weekday: "Saturday",
  time: "2:00 PM Eastern",
  city: "Raleigh, North Carolina",
  venue: "The Grand Marquise Ballroom",
  address: "205 New Fidelity Court",
  venueCity: "Garner, NC 27529",
  attire: "Formal attire",
  rsvpDeadline: "2027-04-24",
  replyBy: "April 24, 2027",
  hashtag: "#PendermanForever",
  airport: "Raleigh-Durham International (RDU)",
} as const;

export const directions = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${wedding.venue}, ${wedding.address}, ${wedding.venueCity}`);

export const schedule = [
  { time: "2:00 PM", title: "Ceremony" },
  { time: "2:45 PM", title: "Cocktail Hour" },
  { time: "4:00 PM", title: "Reception" },
];

type Hotel = { brand: string; name: string; address: string; area: string; bookingUrl?: string; roomBlock?: string };

export const hotels: Hotel[] = [
  { brand: "Marriott", name: "SpringHill Suites by Marriott Raleigh Garner", address: "4108 Virtuous St, Garner, NC 27529", area: "Closest to the ballroom" },
  { brand: "Hilton", name: "Tru by Hilton Raleigh Garner", address: "Garner, NC", area: "Near the ballroom" },
  { brand: "Marriott", name: "Raleigh Marriott Crabtree Valley", address: "4500 Marriott Dr, Raleigh, NC", area: "About 12 mi · Crabtree Valley" },
  { brand: "Hilton", name: "Hilton Raleigh North Hills", address: "Raleigh, NC", area: "North Hills" },
];

export const HONEYMOON_FUND_URL: string | undefined = undefined;

export const meals = ["Filet Mignon", "Herb-Roasted Chicken", "Wild Mushroom Risotto (V)"] as const;

export const faq = [
  { question: "Are children invited?", answer: "Please refer to the names on your invitation when planning who will attend." },
  { question: "Where should I park?", answer: "Please check back for parking details at the ballroom." },
  { question: "What should I wear?", answer: `${wedding.attire}. A suit, tuxedo, evening gown, or formal cocktail dress is welcome.` },
  { question: "May I bring a plus-one?", answer: "If your invitation includes a guest, please add their name and meal choice when you RSVP." },
  { question: "When should I RSVP?", answer: `Please reply by ${wedding.replyBy}.` },
  { question: "Do you have a registry?", answer: "Celebrating with you is the best gift. If you would like to give something, we have a honeymoon fund." },
];
