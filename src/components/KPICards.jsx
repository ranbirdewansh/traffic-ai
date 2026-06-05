export default function KPICards() {
  const data = [
    ["125K", "Total Accidents"],
    ["8.2K", "Fatal Cases"],
    ["420", "Risk Zones"],
    ["91%", "Prediction Accuracy"],
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mt-6">

      {data.map(([value, label]) => (
        <div
          key={label}
          className="
          bg-[#111827]
          rounded-2xl
          p-6
          border
          border-slate-800
          "
        >

          <p className="text-slate-400">
            {label}
          </p>

          <h3 className="text-4xl font-bold mt-2">
            {value}
          </h3>

        </div>
      ))}

    </div>
  );
}