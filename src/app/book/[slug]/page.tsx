import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { formatPrice, getTrekBySlug, treks } from "@/data/treks";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ departure?: string }>;
};

export function generateStaticParams() {
  return treks.map((trek) => ({ slug: trek.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const trek = getTrekBySlug(slug);
  if (!trek) return { title: "Book trek" };
  return {
    title: `Book ${trek.name}`,
    description: `Reserve your place on ${trek.name}.`,
  };
}

export default async function BookTrekPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { departure } = await searchParams;
  const trek = getTrekBySlug(slug);
  if (!trek) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-8 md:pt-32">
      <Link
        href={`/treks/${trek.slug}`}
        className="text-sm text-[color:var(--ink-muted)] hover:text-[color:var(--pine)]"
      >
        ← Back to {trek.name}
      </Link>

      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)] md:text-5xl">
        Book {trek.name}
      </h1>
      <p className="mt-3 text-[color:var(--ink-muted)]">
        {trek.durationDays} days · {trek.difficulty} · from{" "}
        {formatPrice(trek.pricePerPerson, trek.currency)} per person
      </p>

      <div className="mt-10 bg-white/70 p-6 shadow-[0_1px_0_rgba(16,36,28,0.06)] md:p-8">
        <BookingForm trek={trek} defaultDeparture={departure} />
      </div>
    </div>
  );
}
