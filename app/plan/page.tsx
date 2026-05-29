import { TripPlanner } from "@/components/trip-planner";

export default function PlanPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">行程规划</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        选择旅行天数、目的地和兴趣，获取匹配的参考行程与出行建议。
      </p>
      <div className="mt-10">
        <TripPlanner />
      </div>
    </div>
  );
}
