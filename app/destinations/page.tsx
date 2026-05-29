import { DestinationCard } from "@/components/destination-card";
import { destinations } from "@/lib/travel-data";

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">目的地指南</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        关东、关西、北海道热门城市概览，含推荐季节与代表景点，方便你组合行程。
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {destinations.map((item) => (
          <DestinationCard key={item.id} destination={item} />
        ))}
      </div>
    </div>
  );
}
