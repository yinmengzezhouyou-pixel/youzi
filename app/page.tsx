import Link from "next/link";
import { ItineraryCard } from "@/components/itinerary-card";
import { DestinationCard } from "@/components/destination-card";
import { destinations, itineraries } from "@/lib/travel-data";

export default function HomePage() {
  const featured = itineraries.slice(0, 3);
  const popularDestinations = destinations.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-orange-500 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-widest text-red-100">
            Japan Travel Planner
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            规划你的日本之旅
          </h1>
          <p className="mt-4 max-w-xl text-lg text-red-50">
            精选东京、关西、北海道行程模板，目的地实用信息，一键生成适合你的旅行计划。。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/plan"
              className="inline-flex h-12 items-center rounded-lg bg-white px-6 font-medium text-red-700 transition hover:bg-red-50"
            >
              开始规划行程
            </Link>
            <Link
              href="/itineraries"
              className="inline-flex h-12 items-center rounded-lg border border-white/40 px-6 font-medium text-white transition hover:bg-white/10"
            >
              浏览精选路线
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-stone-900">精选行程</h2>
            <p className="mt-1 text-stone-600">按天数与区域整理，可直接参考</p>
          </div>
          <Link
            href="/itineraries"
            className="text-sm font-medium text-red-600 hover:text-red-500"
          >
            查看全部 →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <ItineraryCard key={item.id} itinerary={item} />
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-stone-900">
                热门目的地
              </h2>
              <p className="mt-1 text-stone-600">了解最佳季节与必去景点</p>
            </div>
            <Link
              href="/destinations"
              className="text-sm font-medium text-red-600 hover:text-red-500"
            >
              全部目的地 →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularDestinations.map((item) => (
              <DestinationCard key={item.id} destination={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-stone-200 bg-gradient-to-r from-stone-100 to-red-50 p-8 sm:p-10">
          <h2 className="text-xl font-semibold text-stone-900">
            不确定怎么安排？
          </h2>
          <p className="mt-2 max-w-lg text-stone-600">
            选择天数、目的地和兴趣，我们会推荐最接近的参考行程与实用建议。
          </p>
          <Link
            href="/plan"
            className="mt-6 inline-flex h-11 items-center rounded-lg bg-red-600 px-5 text-sm font-medium text-white hover:bg-red-500"
          >
            智能行程规划
          </Link>
        </div>
      </section>
    </>
  );
}
