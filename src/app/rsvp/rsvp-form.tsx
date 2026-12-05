"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Flourish, Monogram } from "@/components/ornaments";
import { meals, RSVP_ENDPOINT } from "@/lib/wedding";
import { validateRSVP, type RSVPErrors, type RSVPField } from "@/lib/rsvp";

export function RSVPForm() {
  const [attending, setAttending] = useState("");
  const [plusOne, setPlusOne] = useState("");
  const [errors, setErrors] = useState<RSVPErrors>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const success = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (accepted !== null) success.current?.focus();
  }, [accepted]);

  function showErrors(next: RSVPErrors) {
    setErrors(next);
    const field = Object.keys(next)[0];
    if (field) formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const result = validateRSVP({
      ...Object.fromEntries(data),
      attending: attending ? attending === "yes" : undefined,
      guest: plusOne === "yes" ? {
        name: data.get("guestName"),
        meal: data.get("guestMeal"),
        dietary: data.get("guestDietary"),
      } : plusOne === "no" ? null : undefined,
    });

    setFailure("");
    if (!result.ok) {
      showErrors(result.errors);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      if (!RSVP_ENDPOINT) {
        setFailure("Online RSVPs aren’t open just yet. Please check back soon!");
        return;
      }
      // Google Apps Script only accepts "simple" cross-site requests, so the JSON
      // is sent as text/plain. The script parses it and validates it again.
      const response = await fetch(RSVP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...result.value, website: data.get("website") ?? "" }),
      });
      const reply = await response.json();
      if (!response.ok || reply.ok !== true) {
        if (reply.errors) showErrors(reply.errors);
        else setFailure("We couldn’t send your reply. Please try again.");
        return;
      }
      setAccepted(result.value.attending);
    } catch {
      setFailure("We couldn’t send your reply. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function validationProps(field: RSVPField) {
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
    };
  }

  function error(field: RSVPField) {
    return errors[field] && <p className="field-error" id={`${field}-error`} role="alert">{errors[field]}</p>;
  }

  function text(field: RSVPField, label: string, maxLength: number, type = "text", autoComplete?: string, required?: boolean) {
    return <div className="field">
      <label htmlFor={field}>{label}</label>
      <input id={field} name={field} type={type} autoComplete={autoComplete} maxLength={maxLength} required={required} {...validationProps(field)} />
      {error(field)}
    </div>;
  }

  function textarea(field: RSVPField, label: string, maxLength: number) {
    return <div className="field">
      <label htmlFor={field}>{label}</label>
      <textarea id={field} name={field} rows={3} maxLength={maxLength} {...validationProps(field)} />
      {error(field)}
    </div>;
  }

  function meal(field: "meal" | "guestMeal", label: string) {
    if (meals.length === 0) return null;
    return <div className="field">
      <label htmlFor={field}>{label}</label>
      <select id={field} name={field} defaultValue="" required {...validationProps(field)}>
        <option value="" disabled>Select a meal</option>
        {meals.map((option) => <option key={option}>{option}</option>)}
      </select>
      {error(field)}
    </div>;
  }

  function choice(field: "attending" | "plusOne", value: string, label: string, current: string, change: (value: string) => void) {
    return <label className="choice-card">
      <input type="radio" name={field} value={value} checked={current === value} onChange={() => {
        change(value);
        setErrors((previous) => ({ ...previous, [field]: undefined }));
      }} required {...validationProps(field)} />
      <span>{label}</span>
    </label>;
  }

  if (accepted !== null) return <div className="reply-success centered">
    <Monogram />
    <h2 ref={success} tabIndex={-1}>{accepted ? "We’ll see you there!" : "Thank you for letting us know."}</h2>
    <Flourish />
    <p>{accepted ? "We’re so glad you’ll be celebrating with us. See you in June!" : "We’ll miss celebrating with you and appreciate you sending your wishes."}</p>
  </div>;

  return <form className="reply-form" ref={formRef} onSubmit={submit} noValidate>
    {/* Spam trap: hidden from people, often filled in by bots. */}
    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }} />
    {text("name", "Full name", 120, "text", "name", true)}
    <div className="form-row">
      {text("email", "Email address", 254, "email", "email", true)}
      {text("phone", "Phone (optional)", 40, "tel", "tel")}
    </div>
    <fieldset>
      <legend>Will you attend?</legend>
      <div className="choices">
        {choice("attending", "yes", "Joyfully Accepts", attending, setAttending)}
        {choice("attending", "no", "Regretfully Declines", attending, setAttending)}
      </div>
      {error("attending")}
    </fieldset>
    {attending === "yes" && <>
      <fieldset>
        <legend>Are you bringing a plus-one?</legend>
        <div className="choices">
          {choice("plusOne", "yes", "Yes", plusOne, setPlusOne)}
          {choice("plusOne", "no", "No", plusOne, setPlusOne)}
        </div>
        {error("plusOne")}
      </fieldset>
      {meal("meal", "Your meal")}
      {textarea("dietary", "Your dietary restrictions or allergies (optional)", 1000)}
      {plusOne === "yes" && <fieldset className="guest-fields">
        <legend>Your guest</legend>
        {text("guestName", "Guest’s full name", 120, "text", "section-guest name", true)}
        {meal("guestMeal", "Guest’s meal")}
        {textarea("guestDietary", "Guest’s dietary restrictions or allergies (optional)", 1000)}
      </fieldset>}
      {text("song", "What song will get you on the dance floor? (optional)", 200)}
    </>}
    {textarea("note", "A note to the couple (optional)", 2000)}
    {failure && <p className="field-error centered" role="alert">{failure}</p>}
    <button className="button submit-reply" type="submit" disabled={sending}>{sending ? "Sending…" : "Send Reply"}</button>
  </form>;
}
