"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  interestOptions,
  itineraries,
  plannerCities,
} from "@/lib/travel-data";

export function TripPlanner() {
  const [totalDays, setTotalDays] = useState(7);
  const [selectedCities, setSelectedCities] = useState<string[]>([
    "tokyo",
    "kyoto",
  ]);
  const [interests, setInterests] = useState<string[]>(["culture", "food"]);

  const suggestion = useMemo(() => {
    const cityLabels = selectedCities
      .map((id) => plannerCities.find((c) => c.id === id)?.label)
      .filter(Boolean);

    const match = itineraries
      .filter((item) => {
        const durationOk =
          Math.abs(item.duration - totalDays) <= 3 || item.duration <= totalDays;
        const cityOverlap = item.cities.some((c) => cityLabels.includes(c));
        return durationOk && cityOverlap;
      })
      .sort(
        (a, b) =>
          Math.abs(a.duration - totalDays) - Math.abs(b.duration - totalDays),
      );

    const top = match[0] ?? itineraries[0];

    const tips: string[] = [];
    if (interests.includes("onsen") && !cityLabels.includes("箱根")) {
      tips.push("建议安排 1–2 天箱根或有马温泉");
    }
    if (interests.includes("anime") && cityLabels.includes("东京")) {
      tips.push("东京可留半天给秋叶原、池袋");
    }
    if (interests.includes("food") && cityLabels.includes("大阪")) {
      tips.push("大阪道顿堀、黑门市场适合美食日");
    }
    if (totalDays >= 7 && cityLabels.length >= 2) {
      tips.push("可考虑购买 JR 关西或全国 Pass（按路线比较）");
    }

    return { top, cityLabels, tips };
  }, [totalDays, selectedCities, interests]);

  function toggleCity(id: string) {
    setSelectedCities((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  }

  function toggleInterest(id: string) {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <section>
          <label className="text-sm font-medium text-stone-700">
            旅行天数：{totalDays} 天
          </label>
          <input
            type="range"
            min={3}
            max={14}
            value={totalDays}
            onChange={(e) => setTotalDays(Number(e.target.value))}
            className="mt-3 w-full accent-red-600"
          />
          <div className="mt-1 flex justify-between text-xs text-stone-400">
            <span>3 天</span>
            <span>14 天</span>
          </div>
        </section>

        <section>
          <p className="text-sm font-medium text-stone-700">想去的目的地</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {plannerCities.map((city) => {
              const active = selectedCities.includes(city.id);
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => toggleCity(city.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-red-600 text-white"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {city.label}
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <p className="text-sm font-medium text-stone-700">兴趣偏好</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {interestOptions.map((item) => {
              const active = interests.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleInterest(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "border-2 border-red-600 bg-red-50 text-red-700"
                      : "border border-stone-200 text-stone-600 hover:border-stone-300"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-orange-50 p-6">
        <p className="text-sm font-medium text-red-800">为你推荐</p>
        <h3 className="mt-2 text-xl font-semibold text-stone-900">
          {suggestion.top.title}
        </h3>
        <p className="mt-2 text-sm text-stone-600">{suggestion.top.summary}</p>
        <ul className="mt-4 space-y-2 text-sm text-stone-700">
          <li>
            <span className="font-medium">行程：</span>
            {suggestion.top.duration} 天 · {suggestion.top.cities.join(" → ")}
          </li>
          <li>
            <span className="font-medium">预算参考：</span>
            {suggestion.top.budget}
          </li>
          {suggestion.cityLabels.length > 0 ? (
            <li>
              <span className="font-medium">你的选择：</span>
              {suggestion.cityLabels.join("、")}
            </li>
          ) : null}
        </ul>
        {suggestion.tips.length > 0 ? (
          <div className="mt-4 rounded-xl bg-white/80 p-4">
            <p className="text-xs font-medium uppercase text-stone-500">
              小贴士
            </p>
            <ul className="mt-2 space-y-1 text-sm text-stone-700">
              {suggestion.tips.map((tip) => (
                <li key={tip}>· {tip}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <Link
          href={`/itineraries/${suggestion.top.id}`}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-red-600 px-6 text-sm font-medium text-white transition hover:bg-red-500"
        >
          查看完整行程
        </Link>
      </div>
    </div>
  );
}
