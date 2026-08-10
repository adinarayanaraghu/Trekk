import { Suspense } from "react";
import { BookingsList } from "@/components/BookingsList";

export const metadata = {
  title: "My bookings",
  description: "View your Trekk booking confirmations.",
};

export default function BookingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
      <Suspense
        fallback={
          <p className="text-[color:var(--ink-muted)]">Loading bookings…</p>
        }
      >
        <BookingsList />
      </Suspense>
    </div>
  );
}
