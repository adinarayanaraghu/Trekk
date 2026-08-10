import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[color:var(--pine)]/10 bg-[color:var(--fog)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--pine)]">
            Trekk
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[color:var(--ink-muted)]">
            Guided mountain journeys with clear logistics, local expertise, and room to breathe on the trail.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-[color:var(--ink-muted)]">
          <Link href="/treks" className="hover:text-[color:var(--pine)]">
            Treks
          </Link>
          <Link href="/bookings" className="hover:text-[color:var(--pine)]">
            My bookings
          </Link>
        </div>
      </div>
    </footer>
  );
}
