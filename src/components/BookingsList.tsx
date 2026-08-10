"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { formatDate, formatPrice } from "@/data/treks";
import { type Booking } from "@/lib/bookings";

const EMPTY: Booking[] = [];

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("trekk-bookings-changed", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("trekk-bookings-changed", onStoreChange);
  };
}

function getClientSnapshot() {
  return window.localStorage.getItem("trekk-bookings") ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function BookingsList() {
  const searchParams = useSearchParams();
  const confirmedId = searchParams.get("confirmed");
  const raw = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const bookings = useMemo(() => {
    try {
      const parsed = JSON.parse(raw) as Booking[];
      return Array.isArray(parsed) ? parsed : EMPTY;
    } catch {
      return EMPTY;
    }
  }, [raw]);

  const confirmed = useMemo(
    () => bookings.find((booking) => booking.id === confirmedId),
    [bookings, confirmedId],
  );

  if (bookings.length === 0) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)] md:text-5xl">
          No bookings yet
        </h1>
        <p className="mt-4 text-[color:var(--ink-muted)]">
          When you reserve a trek, your confirmation will appear here on this device.
        </p>
        <Link href="/treks" className="btn-primary mt-8 inline-flex">
          Browse treks
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {confirmed ? (
        <div className="mb-10 border-l-4 border-[color:var(--lichen)] bg-[color:var(--fog)] px-5 py-4 animate-fade-up">
          <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
            Booking confirmed
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[color:var(--pine)]">
            {confirmed.trekName}
          </p>
          <p className="mt-1 text-sm text-[color:var(--ink-muted)]">
            Reference {confirmed.id} · departing {formatDate(confirmed.departureDate)}
          </p>
        </div>
      ) : null}

      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)] md:text-5xl">
        My bookings
      </h1>
      <p className="mt-3 text-[color:var(--ink-muted)]">
        Stored locally in your browser for this demo.
      </p>

      <ul className="mt-10 space-y-4">
        {bookings.map((booking, index) => (
          <li
            key={booking.id}
            className="reveal border-b border-[color:var(--pine)]/10 pb-5"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <Link
                  href={`/treks/${booking.trekSlug}`}
                  className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--pine)] hover:underline"
                >
                  {booking.trekName}
                </Link>
                <p className="mt-1 text-sm text-[color:var(--ink-muted)]">
                  {formatDate(booking.departureDate)} · {booking.guests}{" "}
                  {booking.guests === 1 ? "guest" : "guests"} · {booking.fullName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[color:var(--ink-muted)]">
                  {booking.id} · {booking.status}
                </p>
              </div>
              <p className="text-lg text-[color:var(--pine)]">
                {formatPrice(booking.totalPrice, booking.currency)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
