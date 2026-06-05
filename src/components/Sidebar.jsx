import {
  FaChartBar,
  FaMapMarkedAlt,
  FaFileAlt,
  FaExclamationTriangle,
  FaLightbulb,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#0B1220] border-r border-slate-800 min-h-screen">

      <div className="p-6">

        <h1 className="text-3xl font-bold text-blue-400">
          TrafficAI
        </h1>

        <p className="text-slate-500 text-sm mt-2">
          Road Safety Intelligence
        </p>

      </div>

      <nav className="mt-10 px-4">

        <div className="space-y-3">

          <MenuItem icon={<FaChartBar />} text="Dashboard" />
          <MenuItem icon={<FaMapMarkedAlt />} text="Live Map" />
          <MenuItem icon={<FaFileAlt />} text="Reports" />
          <MenuItem icon={<FaExclamationTriangle />} text="Risk Zones" />
          <MenuItem icon={<FaLightbulb />} text="Insights" />

        </div>

      </nav>

    </aside>
  );
}

function MenuItem({ icon, text }) {
  return (
    <div
      className="
      flex
      items-center
      gap-4
      px-4
      py-3
      rounded-xl
      text-slate-300
      hover:bg-slate-800
      cursor-pointer
      "
    >
      {icon}
      {text}
    </div>
  );
}