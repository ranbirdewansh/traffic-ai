export default function Header() {
  return (
    <div
      className="
      flex
      justify-between
      items-center
      mb-8
      "
    >

      <div>
        <h1 className="text-4xl font-bold">
          Traffic Analytics Command Center
        </h1>

        <p className="text-slate-400 mt-2">
          Real-time Traffic Accident Analysis
        </p>
      </div>

      <div className="bg-[#111827] px-4 py-3 rounded-xl">
        30 May 2026
      </div>

    </div>
  );
}