import Image from "next/image";
import Link from "next/link";
import { TrekCard } from "@/components/TrekCard";
import { treks } from "@/data/treks";

const featured = treks.slice(0, 3);

export default function Home() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=80"
          alt="Mountain ridgeline above the clouds"
          fill
          priority
          className="hero-media object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,23,18,0.55)_0%,rgba(10,23,18,0.35)_40%,rgba(10,23,18,0.78)_100%)]" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
          <p className="animate-fade-up font-[family-name:var(--font-display)] text-5xl text-[color:var(--snow)] md:text-7xl lg:text-8xl">
            Trekk
          </p>
          <h1 className="animate-fade-up delay-1 mt-4 max-w-2xl text-2xl font-medium leading-snug text-[color:var(--snow)] md:text-4xl">
            Book guided treks where the trail still feels like discovery.
          </h1>
          <p className="animate-fade-up delay-2 mt-4 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
            From Himalayan sanctuaries to Patagonian towers—clear dates, trusted guides, ready when you are.
          </p>
          <div className="animate-fade-up delay-3 mt-8 flex flex-wrap gap-3">
            <Link href="/treks" className="btn-primary">
              Explore treks
            </Link>
            <Link href="/bookings" className="btn-ghost">
              My bookings
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--pine)] md:text-5xl">
            Featured routes
          </h2>
          <p className="mt-4 text-[color:var(--ink-muted)]">
            Handpicked itineraries with upcoming departures. Pick a trek, choose a date, and confirm in minutes.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((trek, index) => (
            <TrekCard key={trek.id} trek={trek} index={index} />
          ))}
        </div>
        <div className="mt-12">
          <Link href="/treks" className="btn-primary">
            View all treks
          </Link>
        </div>
      </section>

      <section className="bg-[color:var(--pine)] text-[color:var(--snow)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8 md:py-28">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl">
              Logistics handled. Trail time protected.
            </h2>
            <p className="mt-5 max-w-xl text-white/75">
              Every Trekk booking includes guided support, permit handling where needed, and transparent pricing per person—so you can focus on the miles ahead.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=80"
              alt="Hikers on a misty alpine trail"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
