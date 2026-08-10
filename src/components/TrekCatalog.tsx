"use client";

import { useMemo, useState } from "react";
import { treks, type Difficulty } from "@/data/treks";
import { TrekCard } from "@/components/TrekCard";

const difficulties: Array<Difficulty | "All"> = [
  "All",
  "Easy",
  "Moderate",
  "Challenging",
  "Strenuous",
];

export function TrekCatalog() {
  const [difficulty, setDifficulty] = useState<Difficulty | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return treks.filter((trek) => {
      const matchesDifficulty = difficulty === "All" || trek.difficulty === difficulty;
      const matchesQuery =
        !q ||
        trek.name.toLowerCase().includes(q) ||
        trek.region.toLowerCase().includes(q) ||
        trek.country.toLowerCase().includes(q);
      return matchesDifficulty && matchesQuery;
    });
  }, [difficulty, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-[color:var(--pine)] md:text-6xl">
            All treks
          </h1>
          <p className="mt-3 max-w-xl text-[color:var(--ink-muted)]">
            Filter by difficulty or search by region. Every itinerary includes guided support and clear departure dates.
          </p>
        </div>
        <label className="field md:w-72">
          <span>Search</span>
          <input
            type="search"
            placeholder="Annapurna, Patagonia…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {difficulties.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setDifficulty(item)}
            className={`px-3 py-2 text-sm transition ${
              difficulty === item
                ? "bg-[color:var(--pine)] text-[color:var(--snow)]"
                : "bg-[color:var(--fog)] text-[color:var(--pine)] hover:bg-[color:var(--mist)]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-[color:var(--ink-muted)]">No treks match that filter.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((trek, index) => (
            <TrekCard key={trek.id} trek={trek} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
