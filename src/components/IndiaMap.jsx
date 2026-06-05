export default function IndiaMap() {
  const hotspots = [
    {
      top: "22%",
      left: "48%",
      color: "bg-red-500",
    },
    {
      top: "30%",
      left: "42%",
      color: "bg-yellow-500",
    },
    {
      top: "42%",
      left: "52%",
      color: "bg-red-500",
    },
    {
      top: "58%",
      left: "45%",
      color: "bg-green-500",
    },
    {
      top: "70%",
      left: "38%",
      color: "bg-red-500",
    },
    {
      top: "65%",
      left: "58%",
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-3xl h-[520px] relative overflow-hidden">

      {/* Glow Background */}

      <div className="absolute inset-0">
        <div className="absolute top-10 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}

      <div className="absolute top-6 left-6 z-20">

        <h2 className="text-2xl font-semibold">
          India Risk Overview
        </h2>

        <p className="text-green-400 mt-2">
          ● Live Tracking
        </p>

      </div>

      {/* Risk Legend */}

      <div className="absolute left-6 bottom-6 z-20 bg-[#0B1220]/90 border border-slate-700 rounded-2xl p-4">

        <h3 className="font-semibold mb-3">
          Risk Level
        </h3>

        <div className="space-y-2 text-sm">

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            High Risk
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            Medium Risk
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            Low Risk
          </div>

        </div>

      </div>

      {/* Patna Popup */}

      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-[#0B1220]/95 border border-slate-700 rounded-2xl p-5 w-[240px]">

        <h3 className="text-red-400 font-bold text-xl">
          Patna Junction
        </h3>

        <p className="mt-2 text-slate-300">
          High Risk Zone
        </p>

        <p className="mt-4 text-3xl font-bold">
          142
        </p>

        <p className="text-slate-400 text-sm">
          Accidents Last Month
        </p>

      </div>

      {/* India Shape */}

      <div className="absolute inset-0 flex items-center justify-center">

        <svg
          viewBox="0 0 500 500"
          className="w-[420px] h-[420px]"
        >
          <path
            d="M210 70
               L260 60
               L300 95
               L330 120
               L360 140
               L340 180
               L365 220
               L340 260
               L315 310
               L280 350
               L255 395
               L220 370
               L180 330
               L150 280
               L120 240
               L135 190
               L160 150
               L175 110
               Z"
            fill="rgba(30,64,175,0.15)"
            stroke="#3B82F6"
            strokeWidth="3"
          />

          <path
            d="M300 95 L390 130"
            stroke="#3B82F6"
            strokeWidth="2"
          />

          <path
            d="M220 370 L250 430"
            stroke="#3B82F6"
            strokeWidth="2"
          />
        </svg>

      </div>

      {/* Hotspots */}

      {hotspots.map((spot, index) => (
        <div
          key={index}
          className={`absolute w-4 h-4 rounded-full ${spot.color}`}
          style={{
            top: spot.top,
            left: spot.left,
            boxShadow: "0 0 20px currentColor",
          }}
        />
      ))}

    </div>
  );
}