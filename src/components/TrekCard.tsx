import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Trek } from "@/data/treks";

type Props = {
  trek: Trek;
  index?: number;
};

export function TrekCard({ trek, index = 0 }: Props) {
  return (
    <article
      className="group reveal"
      style={{ animationDelay: `${Math.min(index, 5) * 80}ms` }}
    >
      <Link href={`/treks/${trek.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
          <Image
            src={trek.image}
            alt={trek.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--pine)]/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-[color:var(--snow)]">
            <p className="text-xs uppercase tracking-[0.18em] text-white/75">
              {trek.region} · {trek.country}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl leading-tight">
              {trek.name}
            </h3>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/85">
              <span>{trek.durationDays} days</span>
              <span>{trek.difficulty}</span>
              <span>from {formatPrice(trek.pricePerPerson, trek.currency)}</span>
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
