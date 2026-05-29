import { ItineraryCard } from "@/components/itinerary-card";
import { itineraries } from "@/lib/travel-data";

export default function ItinerariesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">精选行程</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        从 5 日东京快活到 14 日纵贯日本，含每日时间安排参考，可按需调整。
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {itineraries.map((item) => (
          <ItineraryCard key={item.id} itinerary={item} />
        ))}
      </div>
    </div>
  );
}
