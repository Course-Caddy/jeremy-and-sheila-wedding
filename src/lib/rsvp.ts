import { meals } from "./wedding";

type Meal = (typeof meals)[number];
type Guest = { name: string; meal: Meal; dietary: string };
type Reply = { name: string; email: string; phone: string; note: string };

export type RSVP = Reply & (
  | { attending: false }
  | { attending: true; meal: Meal; dietary: string; song: string; guest: Guest | null }
);

export type RSVPField = "name" | "email" | "phone" | "note" | "attending" | "meal" | "dietary" | "song" | "plusOne" | "guestName" | "guestMeal" | "guestDietary";
export type RSVPErrors = Partial<Record<RSVPField, string>>;
type Validation = { ok: true; value: RSVP } | { ok: false; errors: RSVPErrors };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateRSVP(input: unknown): Validation {
  if (!isRecord(input)) return { ok: false, errors: { name: "Please provide your RSVP details." } };
  const errors: RSVPErrors = {};

  function read(value: unknown, field: RSVPField, max: number, requiredMessage?: string) {
    if (value === undefined && !requiredMessage) return "";
    if (typeof value !== "string") {
      errors[field] = requiredMessage ?? "Please enter text.";
      return "";
    }
    const text = value.trim();
    if (!text && requiredMessage) errors[field] = requiredMessage;
    if (text.length > max) errors[field] = `Please use ${max} characters or fewer.`;
    return text;
  }

  function readMeal(value: unknown, field: "meal" | "guestMeal") {
    const meal = meals.find((option) => option === value);
    if (!meal) errors[field] = "Please choose a meal.";
    return meal;
  }

  const name = read(input.name, "name", 120, "Please enter your full name.");
  const email = read(input.email, "email", 254, "Please enter your email address.");
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  const phone = read(input.phone, "phone", 40);
  const note = read(input.note, "note", 2000);
  const reply = { name, email, phone, note };

  if (input.attending === false) {
    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { ...reply, attending: false } };
  }
  if (input.attending !== true) {
    errors.attending = "Please choose whether you’ll attend.";
    return { ok: false, errors };
  }

  const meal = readMeal(input.meal, "meal");
  const dietary = read(input.dietary, "dietary", 1000);
  const song = read(input.song, "song", 200);
  let guest: Guest | null = null;
  if (isRecord(input.guest)) {
    const guestName = read(input.guest.name, "guestName", 120, "Please enter your guest’s full name.");
    const guestMeal = readMeal(input.guest.meal, "guestMeal");
    const guestDietary = read(input.guest.dietary, "guestDietary", 1000);
    if (guestMeal) guest = { name: guestName, meal: guestMeal, dietary: guestDietary };
  } else if (input.guest !== null) {
    errors.plusOne = "Please tell us whether you’re bringing a guest.";
  }

  if (Object.keys(errors).length || !meal) return { ok: false, errors };
  return { ok: true, value: { ...reply, attending: true, meal, dietary, song, guest } };
}
