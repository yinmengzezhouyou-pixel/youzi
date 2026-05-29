import Link from "next/link";
import { notFound } from "next/navigation";
import { getItinerary, itineraries } from "@/lib/travel-data";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return itineraries.map((item) => ({ id: item.id }));
}

export default async function ItineraryDetailPage({ params }: Props) {
  const { id } = await params;
  const itinerary = getItinerary(id);

  if (!itinerary) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/itineraries"
        className="text-sm font-medium text-red-600 hover:text-red-500"
      >
        ← 返回行程列表
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap gap-2">
          {itinerary.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-3 text-3xl font-bold text-stone-900">
          {itinerary.title}
        </h1>
        <p className="mt-3 text-stone-600">{itinerary.summary}</p>
        <dl className="mt-6 grid gap-3 rounded-xl bg-white border border-stone-200 p-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-stone-400">天数</dt>
            <dd className="font-medium text-stone-900">{itinerary.duration} 天</dd>
          </div>
          <div>
            <dt className="text-stone-400">城市</dt>
            <dd className="font-medium text-stone-900">
              {itinerary.cities.join(" · ")}
            </dd>
          </div>
          <div className="sm:col-span-1">
            <dt className="text-stone-400">预算参考</dt>
            <dd className="font-medium text-stone-900">{itinerary.budget}</dd>
          </div>
        </dl>
      </header>

      <ol className="mt-10 space-y-6">
        {itinerary.days.map((day) => (
          <li
            key={day.day}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-baseline gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                D{day.day}
              </span>
              <div>
                <h2 className="font-semibold text-stone-900">{day.title}</h2>
                <p className="text-sm text-stone-500">{day.city}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-3 border-l-2 border-stone-100 pl-6">
              {day.activities.map((activity, index) => (
                <li key={index} className="relative">
                  <span className="absolute -left-[1.6rem] top-1.5 h-2 w-2 rounded-full bg-red-400" />
                  <p className="text-xs font-medium text-red-600">
                    {activity.time}
                  </p>
                  <p className="font-medium text-stone-800">{activity.title}</p>
                  {activity.note ? (
                    <p className="text-sm text-stone-500">{activity.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/plan"
          className="inline-flex h-11 items-center rounded-lg bg-red-600 px-5 text-sm font-medium text-white hover:bg-red-500"
        >
          按此路线自定义规划
        </Link>
        <Link
          href="/itineraries"
          className="inline-flex h-11 items-center rounded-lg border border-stone-200 px-5 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          浏览其他行程
        </Link>
      </div>
    </div>
  );
}
