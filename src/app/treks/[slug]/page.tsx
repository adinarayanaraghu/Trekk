import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, formatPrice, getTrekBySlug, treks } from "@/data/treks";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return treks.map((trek) => ({ slug: trek.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const trek = getTrekBySlug(slug);
  if (!trek) return { title: "Trek not found" };
  return {
    title: trek.name,
    description: trek.summary,
  };
}

export default async function TrekDetailPage({ params }: Props) {
  const { slug } = await params;
  const trek = getTrekBySlug(slug);
  if (!trek) notFound();

  return (
    <article>
      <section className="relative min-h-[70svh] overflow-hidden md:min-h-[80svh]">
        <Image
          src={trek.image}
          alt={trek.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,23,18,0.45)_0%,rgba(10,23,18,0.25)_45%,rgba(10,23,18,0.82)_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-5 pb-12 pt-28 md:min-h-[80svh] md:px-8 md:pb-16">
          <p className="animate-fade-up text-xs uppercase tracking-[0.2em] text-white/75">
            {trek.region} · {trek.country}
          </p>
          <h1 className="animate-fade-up delay-1 mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl text-[color:var(--snow)] md:text-6xl">
            {trek.name}
          </h1>
          <p className="animate-fade-up delay-2 mt-4 max-w-2xl text-base text-white/80 md:text-lg">
            {trek.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1.4fr_0.8fr] md:px-8 md:py-20">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--pine)]">
            The journey
          </h2>
          <p className="mt-4 leading-relaxed text-[color:var(--ink-muted)]">{trek.description}</p>

          <h3 className="mt-10 font-[family-name:var(--font-display)] text-2xl text-[color:var(--pine)]">
            Highlights
          </h3>
          <ul className="mt-4 space-y-2 text-[color:var(--ink-muted)]">
            {trek.highlights.map((item) => (
              <li key={item} className="border-l-2 border-[color:var(--lichen)] pl-3">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-[family-name:var(--font-display)] text-2xl text-[color:var(--pine)]">
            What’s included
          </h3>
          <ul className="mt-4 space-y-2 text-[color:var(--ink-muted)]">
            {trek.includes.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {trek.gallery.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden">
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 40vw" />
              </div>
            ))}
          </div>
        </div>

        <aside className="h-fit bg-[color:var(--fog)] p-6 md:sticky md:top-28">
          <p className="text-sm text-[color:var(--ink-muted)]">From</p>
          <p className="font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)]">
            {formatPrice(trek.pricePerPerson, trek.currency)}
          </p>
          <p className="text-sm text-[color:var(--ink-muted)]">per person</p>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[color:var(--pine)]/10 pb-2">
              <dt className="text-[color:var(--ink-muted)]">Duration</dt>
              <dd>{trek.durationDays} days</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[color:var(--pine)]/10 pb-2">
              <dt className="text-[color:var(--ink-muted)]">Distance</dt>
              <dd>{trek.distanceKm} km</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[color:var(--pine)]/10 pb-2">
              <dt className="text-[color:var(--ink-muted)]">Max elevation</dt>
              <dd>{trek.elevationM.toLocaleString()} m</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[color:var(--pine)]/10 pb-2">
              <dt className="text-[color:var(--ink-muted)]">Difficulty</dt>
              <dd>{trek.difficulty}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[color:var(--ink-muted)]">Group size</dt>
              <dd>up to {trek.maxGroupSize}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
              Next departures
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {trek.nextDepartures.map((date) => (
                <li key={date}>{formatDate(date)}</li>
              ))}
            </ul>
          </div>

          <Link href={`/book/${trek.slug}`} className="btn-primary mt-8 w-full">
            Book this trek
          </Link>
        </aside>
      </section>
    </article>
  );
}
