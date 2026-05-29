import Link from "next/link";
import type { Itinerary } from "@/lib/travel-data";

export function ItineraryCard({ itinerary }: { itinerary: Itinerary }) {
  return (
    <Link
      href={`/itineraries/${itinerary.id}`}
      className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-red-200 hover:shadow-md"
    >
      <div className="flex flex-wrap gap-2">
        {itinerary.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700"
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-stone-900 group-hover:text-red-700">
        {itinerary.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
        {itinerary.summary}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-stone-500">
        <span>{itinerary.duration} 天</span>
        <span>·</span>
        <span>{itinerary.cities.join(" · ")}</span>
      </div>
      <p className="mt-2 text-xs text-stone-400">{itinerary.budget}</p>
    </Link>
  );
}
