import type { Destination } from "@/lib/travel-data";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div
        className={`bg-gradient-to-br ${destination.accent} px-6 py-8 text-white`}
      >
        <p className="text-sm font-medium opacity-90">{destination.region}</p>
        <h3 className="mt-1 text-2xl font-bold">{destination.name}</h3>
        <p className="text-lg opacity-90">{destination.nameJa}</p>
      </div>
      <div className="p-6">
        <p className="text-sm leading-relaxed text-stone-600">
          {destination.description}
        </p>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-stone-400">
          推荐季节
        </p>
        <p className="mt-1 text-sm text-stone-700">{destination.bestSeason}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {destination.highlights.map((item) => (
            <li
              key={item}
              className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs text-stone-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
