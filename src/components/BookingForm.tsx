"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { formatDate, formatPrice, type Trek } from "@/data/treks";
import { createBookingId, saveBooking } from "@/lib/bookings";

type Props = {
  trek: Trek;
  defaultDeparture?: string;
};

export function BookingForm({ trek, defaultDeparture }: Props) {
  const router = useRouter();
  const [departureDate, setDepartureDate] = useState(
    defaultDeparture && trek.nextDepartures.includes(defaultDeparture)
      ? defaultDeparture
      : trek.nextDepartures[0] ?? "",
  );
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const total = trek.pricePerPerson * guests;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!departureDate || !fullName.trim() || !email.trim()) {
      setError("Please fill in your name, email, and departure date.");
      return;
    }

    if (guests < 1 || guests > trek.maxGroupSize) {
      setError(`Group size must be between 1 and ${trek.maxGroupSize}.`);
      return;
    }

    setSubmitting(true);

    const booking = {
      id: createBookingId(),
      trekSlug: trek.slug,
      trekName: trek.name,
      departureDate,
      guests,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      totalPrice: total,
      currency: trek.currency,
      createdAt: new Date().toISOString(),
      status: "confirmed" as const,
    };

    saveBooking(booking);
    router.push(`/bookings?confirmed=${booking.id}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field">
          <span>Departure</span>
          <select
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            required
          >
            {trek.nextDepartures.map((date) => (
              <option key={date} value={date}>
                {formatDate(date)}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Guests</span>
          <input
            type="number"
            min={1}
            max={trek.maxGroupSize}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            required
          />
        </label>

        <label className="field sm:col-span-2">
          <span>Full name</span>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
            required
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span>Phone (optional)</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
        </label>

        <label className="field sm:col-span-2">
          <span>Notes for your guide</span>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Dietary needs, experience level, celebration trip…"
          />
        </label>
      </div>

      <div className="flex flex-col gap-4 border-t border-[color:var(--pine)]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-[color:var(--ink-muted)]">Estimated total</p>
          <p className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--pine)]">
            {formatPrice(total, trek.currency)}
          </p>
          <p className="text-xs text-[color:var(--ink-muted)]">
            {guests} × {formatPrice(trek.pricePerPerson, trek.currency)} · max {trek.maxGroupSize} guests
          </p>
        </div>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Confirming…" : "Confirm booking"}
        </button>
      </div>

      {error ? <p className="text-sm text-[color:var(--ember)]">{error}</p> : null}
    </form>
  );
}
