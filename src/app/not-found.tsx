import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-xl flex-col items-start justify-center px-5 pt-20 md:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)]">
        Trail not found
      </h1>
      <p className="mt-3 text-[color:var(--ink-muted)]">
        That trek doesn’t exist or the link is out of date.
      </p>
      <Link href="/treks" className="btn-primary mt-8">
        Browse treks
      </Link>
    </div>
  );
}
