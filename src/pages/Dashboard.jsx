import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LuBell,
  LuBrain,
  LuCalendarDays,
  LuCar,
  LuChartBar,
  LuChevronDown,
  LuCircleGauge,
  LuCircleUser,
  LuCloudRain,
  LuCrosshair,
  LuFileText,
  LuHouse,
  LuMap,
  LuMapPin,
  LuMinus,
  LuMoon,
  LuPlus,
  LuSettings,
  LuShieldAlert,
  LuShieldCheck,
  LuSkull,
  LuSun,
  LuTimer,
  LuZap,
} from "react-icons/lu";

const navItems = [
  { label: "Dashboard", icon: LuHouse },
  { label: "Live Map", icon: LuMap },
  { label: "Analytics", icon: LuChartBar },
  { label: "Reports", icon: LuFileText },
  { label: "Risk Zones", icon: LuShieldAlert },
  { label: "Insights", icon: LuCircleGauge },
  { label: "Settings", icon: LuSettings },
];

const riskZones = [
  { name: "Patna Junction", level: "High Risk", score: 42, accidents: 142, corridor: "NH-31", coords: "25.5941, 85.1376", status: "Dispatch review", x: 67, y: 28, color: "red", size: 22 },
  { name: "Kanpur Highway", level: "High Risk", score: 38, accidents: 118, corridor: "NH-27", coords: "26.4499, 80.3319", status: "Patrol active", x: 54, y: 30, color: "red", size: 18 },
  { name: "Delhi Outer Ring", level: "High Risk", score: 35, accidents: 106, corridor: "ORR", coords: "28.6139, 77.2090", status: "Signal audit", x: 52, y: 24, color: "red", size: 20 },
  { name: "Nagpur Road", level: "Medium Risk", score: 28, accidents: 84, corridor: "NH-44", coords: "21.1458, 79.0882", status: "Weather watch", x: 57, y: 57, color: "amber", size: 16 },
  { name: "Lucknow Expressway", level: "Medium Risk", score: 24, accidents: 77, corridor: "Agra-Lucknow", coords: "26.8467, 80.9462", status: "Queue detected", x: 59, y: 32, color: "amber", size: 15 },
  { name: "Mumbai Eastern Freeway", level: "Medium Risk", score: 23, accidents: 69, corridor: "MTHL feeder", coords: "19.0760, 72.8777", status: "Rain advisory", x: 30, y: 74, color: "amber", size: 16 },
  { name: "Bengaluru Silk Board", level: "High Risk", score: 31, accidents: 91, corridor: "ORR", coords: "12.9716, 77.5946", status: "Peak congestion", x: 43, y: 79, color: "red", size: 20 },
  { name: "Guwahati Bypass", level: "Low Risk", score: 14, accidents: 38, corridor: "NH-27", coords: "26.1445, 91.7362", status: "Stable", x: 87, y: 23, color: "green", size: 12 },
];

const kpis = [
  { label: "Total Accidents", value: "125K", delta: "+ 12.5%", trend: "up", icon: LuCar, tone: "blue", detail: "8,940 incidents were processed this week across monitored corridors." },
  { label: "Fatal Cases", value: "8.2K", delta: "+ 8.3%", trend: "bad", icon: LuSkull, tone: "red", detail: "Night travel and high-speed zones remain the biggest fatality contributors." },
  { label: "Risk Zones", value: "420", delta: "+ 15.2%", trend: "warn", icon: LuShieldCheck, tone: "amber", detail: "37 zones changed risk tier after new weather and traffic feeds arrived." },
  { label: "Prediction Accuracy", value: "91%", delta: "+ 4.3%", trend: "up", icon: LuBrain, tone: "blue", detail: "Model confidence improved after the last incident-relabeling cycle." },
];

const trendSets = {
  Monthly: [
    { month: "Jan", accidents: 400 },
    { month: "Feb", accidents: 300 },
    { month: "Mar", accidents: 500 },
    { month: "Apr", accidents: 700 },
    { month: "May", accidents: 600 },
    { month: "Jun", accidents: 900 },
  ],
  Weekly: [
    { month: "W1", accidents: 118 },
    { month: "W2", accidents: 142 },
    { month: "W3", accidents: 126 },
    { month: "W4", accidents: 174 },
    { month: "W5", accidents: 155 },
    { month: "W6", accidents: 203 },
  ],
  Daily: [
    { month: "Mon", accidents: 52 },
    { month: "Tue", accidents: 61 },
    { month: "Wed", accidents: 57 },
    { month: "Thu", accidents: 83 },
    { month: "Fri", accidents: 79 },
    { month: "Sat", accidents: 68 },
    { month: "Sun", accidents: 44 },
  ],
};

const severityData = [
  { name: "Minor", value: 55, total: "68.7K", color: "#2f83ff" },
  { name: "Major", value: 30, total: "37.3K", color: "#ff9f1a" },
  { name: "Fatal", value: 15, total: "18.8K", color: "#ff373d" },
];

const weather = [
  { label: "Rain", value: "+32%", impact: "High Impact", icon: LuCloudRain, tone: "red", detail: "Rainfall is increasing braking-distance incidents around Patna and Mumbai." },
  { label: "Fog", value: "+18%", impact: "Medium Impact", icon: LuCloudRain, tone: "amber", detail: "Fog alerts are concentrated around Kanpur and Lucknow morning corridors." },
  { label: "Night", value: "+45%", impact: "High Impact", icon: LuMoon, tone: "red", detail: "Night travel is driving the biggest increase in severe outcomes." },
  { label: "Heat", value: "+10%", impact: "Low Impact", icon: LuSun, tone: "green", detail: "Heat risk is currently manageable with moderate tyre-failure alerts." },
];

const insights = [
  { icon: LuZap, title: "Peak accident time is between", emphasis: "6 PM - 9 PM", note: "Stay alert during evening hours.", tone: "red" },
  { icon: LuCloudRain, title: "Heavy Rain increases", emphasis: "accident chances by 32%", note: "Drive carefully.", tone: "blue" },
  { icon: LuMapPin, title: "NH-31 Junction, Patna is the", emphasis: "highest risk zone.", note: "Take immediate action.", tone: "red" },
  { icon: LuShieldAlert, title: "Signal delay anomalies detected near", emphasis: "Delhi Outer Ring.", note: "Recommend signal cycle audit.", tone: "amber" },
  { icon: LuTimer, title: "Response time improved by", emphasis: "11 minutes this week.", note: "Maintain current dispatch pattern.", tone: "green" },
  { icon: LuCar, title: "Commercial traffic surge detected on", emphasis: "Kanpur Highway.", note: "Deploy speed-calming patrols.", tone: "blue" },
];

const reports = [
  { title: "Daily Incident Summary", status: "Ready", updated: "07:40 PM", scope: "All monitored corridors" },
  { title: "High-Risk Junction Audit", status: "Review", updated: "06:15 PM", scope: "Top 25 risk zones" },
  { title: "Weather Impact Report", status: "Ready", updated: "05:55 PM", scope: "Rain, fog, night, heat" },
  { title: "Model Accuracy Snapshot", status: "Ready", updated: "04:25 PM", scope: "Prediction performance" },
];

const heatmapRows = ["12 AM", "6 AM", "12 PM", "6 PM", "12 AM"];
const heatmapDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heatmap = [
  [22, 30, 26, 28, 24, 20, 18],
  [35, 43, 38, 44, 40, 32, 28],
  [55, 68, 58, 78, 62, 51, 45],
  [76, 90, 83, 94, 88, 70, 61],
  [37, 42, 58, 63, 55, 40, 31],
];

export default function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [theme, setTheme] = useState("dark");
  const [selectedZone, setSelectedZone] = useState(riskZones[0]);
  const [showAllZones, setShowAllZones] = useState(false);
  const [trendPeriod, setTrendPeriod] = useState("Monthly");
  const [periodOpen, setPeriodOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapCentered, setMapCentered] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(kpis[0]);
  const [selectedWeather, setSelectedWeather] = useState(weather[0]);
  const [showAllInsights, setShowAllInsights] = useState(false);
  const [toast, setToast] = useState("System ready");
  const [settings, setSettings] = useState({
    liveUpdates: true,
    riskAlerts: true,
    weatherLayer: true,
    aiRecommendations: true,
  });

  const context = {
    activePage,
    setActivePage,
    theme,
    setTheme,
    selectedZone,
    setSelectedZone,
    showAllZones,
    setShowAllZones,
    trendPeriod,
    setTrendPeriod,
    periodOpen,
    setPeriodOpen,
    notificationsOpen,
    setNotificationsOpen,
    adminOpen,
    setAdminOpen,
    mapZoom,
    setMapZoom,
    mapCentered,
    setMapCentered,
    selectedMetric,
    setSelectedMetric,
    selectedWeather,
    setSelectedWeather,
    showAllInsights,
    setShowAllInsights,
    toast,
    setToast,
    settings,
    setSettings,
  };

  return (
    <div className={`app-shell ${theme === "light" ? "theme-light" : "theme-dark"}`}>
      <Sidebar {...context} />

      <main className="dashboard">
        <TopBar {...context} />
        <PageContent {...context} />
        <div className="toast" role="status">{toast}</div>
      </main>
    </div>
  );
}

function PageContent(props) {
  if (props.activePage === "Live Map") {
    return (
      <section className="page-stack">
        <RiskMap {...props} expanded />
        <RiskList {...props} />
      </section>
    );
  }

  if (props.activePage === "Analytics") {
    return (
      <section className="page-stack">
        <section className="analytics-grid full">
          <TrendPanel {...props} />
          <SeverityPanel />
          <HeatmapPanel {...props} />
        </section>
        <WeatherPanel {...props} />
      </section>
    );
  }

  if (props.activePage === "Reports") return <ReportsPage {...props} />;
  if (props.activePage === "Risk Zones") return <RiskZonesPage {...props} />;
  if (props.activePage === "Insights") return <InsightsPage {...props} />;
  if (props.activePage === "Settings") return <SettingsPage {...props} />;

  return (
    <>
      <section className="hero-grid" aria-label="Risk monitoring overview">
        <RiskMap {...props} />
        <RiskList {...props} />
      </section>

      <section className="kpi-grid" aria-label="Traffic safety metrics">
        {kpis.map((item) => (
          <KpiCard key={item.label} item={item} {...props} />
        ))}
      </section>

      <section className="detail-panel panel">
        <strong>{props.selectedMetric.label}</strong>
        <span>{props.selectedMetric.detail}</span>
      </section>

      <section className="analytics-grid" aria-label="Traffic analytics charts">
        <TrendPanel {...props} />
        <SeverityPanel />
        <HeatmapPanel {...props} />
      </section>

      <section className="bottom-grid" aria-label="Weather and AI insights">
        <WeatherPanel {...props} />
        <InsightsPanel {...props} />
      </section>
    </>
  );
}

function Sidebar({ activePage, setActivePage, theme, setTheme, setToast }) {
  const dark = theme === "dark";

  return (
    <aside className="sidebar">
      <button className="brand brand-button" onClick={() => setActivePage("Dashboard")}>
        <div className="brand-mark">
          <LuCrosshair />
        </div>
        <div>
          <h1>TrafficAI</h1>
          <p>AI Powered Traffic Intelligence</p>
        </div>
      </button>

      <nav className="nav-list" aria-label="Primary navigation">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            className={activePage === label ? "nav-item active" : "nav-item"}
            key={label}
            onClick={() => {
              setActivePage(label);
              setToast(`${label} view opened`);
            }}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <button
        className="dark-toggle"
        aria-pressed={dark}
        onClick={() => {
          setTheme(dark ? "light" : "dark");
          setToast(`${dark ? "Light" : "Dark"} mode enabled`);
        }}
      >
        {dark ? <LuMoon /> : <LuSun />}
        <span>{dark ? "Dark Mode" : "Light Mode"}</span>
        <LuChevronDown />
      </button>
    </aside>
  );
}

function TopBar({
  notificationsOpen,
  setNotificationsOpen,
  adminOpen,
  setAdminOpen,
  setActivePage,
  setToast,
}) {
  return (
    <header className="topbar">
      <div className="title-block">
        <h2>TRAFFIC ANALYTICS COMMAND CENTER</h2>
        <p>Real-time Traffic Accident Analysis & Risk Prediction</p>
      </div>

      <div className="top-actions">
        <div className="menu-wrap">
          <button
            className="icon-button notification"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={() => {
              setNotificationsOpen((open) => !open);
              setAdminOpen(false);
            }}
          >
            <LuBell />
            <span>3</span>
          </button>
          {notificationsOpen && (
            <div className="floating-menu notification-menu">
              <strong>Live Alerts</strong>
              <button onClick={() => setToast("Patna Junction alert acknowledged")}>Patna Junction crossed fatal-risk threshold</button>
              <button onClick={() => setToast("Rain advisory sent to field teams")}>Heavy rain advisory active for Mumbai</button>
              <button onClick={() => setToast("Signal audit queued")}>Delhi signal delay anomaly detected</button>
            </div>
          )}
        </div>

        <div className="menu-wrap">
          <button
            className="admin-pill"
            aria-expanded={adminOpen}
            onClick={() => {
              setAdminOpen((open) => !open);
              setNotificationsOpen(false);
            }}
          >
            <LuCircleUser />
            <span>Admin</span>
            <LuChevronDown />
          </button>
          {adminOpen && (
            <div className="floating-menu admin-menu">
              <button onClick={() => setActivePage("Settings")}>Open Settings</button>
              <button onClick={() => setToast("Profile panel opened")}>Profile</button>
              <button onClick={() => setToast("Session remains active")}>Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function RiskMap({
  selectedZone,
  setSelectedZone,
  mapZoom,
  setMapZoom,
  mapCentered,
  setMapCentered,
  setToast,
  expanded,
}) {
  const zoomLabel = `${Math.round(mapZoom * 100)}%`;

  return (
    <article className={`panel risk-map ${expanded ? "expanded" : ""}`}>
      <div className="panel-heading map-heading">
        <div>
          <h3>CITY RISK OVERVIEW</h3>
          <p className="live-dot">Live</p>
        </div>
        <div className="date-pills">
          <span>
            <LuCalendarDays /> 30 May 2026
          </span>
          <span>
            <LuTimer /> 07:45 PM
          </span>
        </div>
      </div>

      <div className={mapCentered ? "map-stage centered" : "map-stage"}>
        <div className="real-map-background" />
        <div
          className="map-viewport"
          style={{
            transform: `scale(${mapZoom}) translate(${mapCentered ? "-2%, 2%" : "0, 0"})`,
          }}
        >
          <RealisticIndiaMap />
          {riskZones.map((spot) => (
            <button
              className={`hotspot ${spot.color} ${selectedZone.name === spot.name ? "selected" : ""}`}
              key={spot.name}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                width: spot.size,
                height: spot.size,
              }}
              aria-label={`Select ${spot.name}`}
              onClick={() => {
                setSelectedZone(spot);
                setToast(`${spot.name} selected`);
              }}
            />
          ))}
        </div>

        <div className="risk-legend">
          <h4>Risk Zones</h4>
          <div className="legend-item"><span className="legend-red" />High Risk</div>
          <div className="legend-item"><span className="legend-amber" />Medium Risk</div>
          <div className="legend-item"><span className="legend-green" />Low Risk</div>
          <small>Tap a hotspot for details.</small>
        </div>

        <div className="map-tools">
          <button
            aria-label="Locate"
            title="Locate highest risk zone"
            onClick={() => {
              setSelectedZone(riskZones[0]);
              setMapCentered(true);
              setToast("Map centered on Patna Junction");
            }}
          >
            <LuCrosshair />
          </button>
          <button
            aria-label="Zoom in"
            title="Zoom in"
            onClick={() => {
              setMapZoom((zoom) => Math.min(1.4, Number((zoom + 0.1).toFixed(1))));
              setToast("Map zoomed in");
            }}
          >
            <LuPlus />
          </button>
          <button
            aria-label="Zoom out"
            title="Zoom out"
            onClick={() => {
              setMapZoom((zoom) => Math.max(0.8, Number((zoom - 0.1).toFixed(1))));
              setToast("Map zoomed out");
            }}
          >
            <LuMinus />
          </button>
          <span>{zoomLabel}</span>
        </div>

        <div className="risk-popup">
          <h4>{selectedZone.name}</h4>
          <p>{selectedZone.level}</p>
          <strong>{selectedZone.accidents} Accidents</strong>
          <span>{selectedZone.corridor} · {selectedZone.status}</span>
          <ResponsiveContainer width="100%" height={42}>
            <LineChart data={[12, 18, 19, 25, 35, 22, 26, 20, 18, 24, 29, 31, selectedZone.score].map((value) => ({ value }))}>
              <Line type="monotone" dataKey="value" stroke="#ff373d" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </article>
  );
}

function RealisticIndiaMap() {
  return (
    <div className="real-map-wrap">
      <img
        className="real-india-map"
        src="/india_location_map.svg"
        alt="Real India map"
      />
      <div className="map-grid" aria-hidden="true" />
      <div className="real-map-overlay" aria-hidden="true" />
    </div>
  );
}

function RiskList({ selectedZone, setSelectedZone, showAllZones, setShowAllZones, setActivePage, setToast }) {
  const zones = showAllZones ? riskZones : riskZones.slice(0, 5);

  return (
    <article className="panel risk-list">
      <div className="panel-heading">
        <h3>TOP RISK ZONES</h3>
        <button
          onClick={() => {
            if (!showAllZones) {
              setShowAllZones(true);
              setToast("All risk zones loaded");
            } else {
              setActivePage("Risk Zones");
              setToast("Risk Zones view opened");
            }
          }}
        >
          {showAllZones ? "Open Table" : "View All"}
        </button>
      </div>
      <div className="risk-rows">
        {zones.map((zone, index) => (
          <button
            className={selectedZone.name === zone.name ? "risk-row selected" : "risk-row"}
            key={zone.name}
            onClick={() => {
              setSelectedZone(zone);
              setToast(`${zone.name} focused on map`);
            }}
          >
            <span className="rank">{index + 1}</span>
            <strong>{zone.name}</strong>
            <em className={zone.level === "High Risk" ? "danger" : zone.level === "Medium Risk" ? "medium" : "positive"}>{zone.level}</em>
            <span>{zone.score}</span>
          </button>
        ))}
      </div>
    </article>
  );
}

function KpiCard({ item, selectedMetric, setSelectedMetric, setToast }) {
  const Icon = item.icon;
  const active = selectedMetric.label === item.label;

  return (
    <button
      className={active ? "panel kpi-card selected" : "panel kpi-card"}
      onClick={() => {
        setSelectedMetric(item);
        setToast(`${item.label} details shown`);
      }}
    >
      <div className={`metric-icon ${item.tone}`}>
        <Icon />
      </div>
      <div>
        <p>{item.label}</p>
        <strong>{item.value}</strong>
        <span className={item.trend === "up" ? "positive" : item.trend === "warn" ? "warning" : "negative"}>
          {item.delta} <small>from last month</small>
        </span>
      </div>
    </button>
  );
}

function TrendPanel({ trendPeriod, setTrendPeriod, periodOpen, setPeriodOpen, setToast }) {
  const trendData = trendSets[trendPeriod];

  return (
    <article className="panel chart-panel trend-panel">
      <div className="panel-heading">
        <h3>ACCIDENT TREND <span>({trendPeriod})</span></h3>
        <div className="menu-wrap">
          <button onClick={() => setPeriodOpen((open) => !open)}>
            {trendPeriod} <LuChevronDown />
          </button>
          {periodOpen && (
            <div className="floating-menu compact">
              {Object.keys(trendSets).map((period) => (
                <button
                  key={period}
                  onClick={() => {
                    setTrendPeriod(period);
                    setPeriodOpen(false);
                    setToast(`Trend switched to ${period}`);
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={trendData} margin={{ top: 20, right: 18, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2f83ff" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#2f83ff" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(120, 166, 210, 0.13)" vertical={false} />
          <XAxis dataKey="month" stroke="#9aa9b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#9aa9b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: "#07121f", border: "1px solid #1b3a57", borderRadius: 8 }} />
          <Area type="monotone" dataKey="accidents" stroke="#2f83ff" strokeWidth={3} fill="url(#trendFill)" dot={{ r: 4, fill: "#06111f", stroke: "#54a0ff", strokeWidth: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </article>
  );
}

function SeverityPanel() {
  return (
    <article className="panel chart-panel severity-panel">
      <div className="panel-heading">
        <h3>SEVERITY DISTRIBUTION</h3>
      </div>
      <div className="severity-layout">
        <ResponsiveContainer width="58%" height={230}>
          <PieChart>
            <Pie data={severityData} dataKey="value" innerRadius={62} outerRadius={102} startAngle={90} endAngle={450} paddingAngle={0}>
              {severityData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: "#07121f", border: "1px solid #1b3a57", borderRadius: 8 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="severity-legend">
          {severityData.map((item) => (
            <div key={item.name}>
              <span><i style={{ background: item.color }} />{item.name}</span>
              <strong>{item.value}%</strong>
              <small>({item.total})</small>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function HeatmapPanel({ setToast }) {
  return (
    <article className="panel chart-panel heatmap-panel">
      <div className="panel-heading">
        <h3>ACCIDENTS BY TIME OF DAY</h3>
      </div>
      <div className="heatmap-wrap">
        <div className="heatmap-y">
          {heatmapRows.map((row) => <span key={row}>{row}</span>)}
        </div>
        <div>
          <div className="heatmap-grid">
            {heatmap.flatMap((row, rowIndex) =>
              row.map((value, columnIndex) => (
                <button
                  key={`${rowIndex}-${columnIndex}`}
                  style={{ background: heatColor(value) }}
                  title={`${heatmapDays[columnIndex]} ${heatmapRows[rowIndex]}: ${value}`}
                  aria-label={`${heatmapDays[columnIndex]} ${heatmapRows[rowIndex]} risk ${value}`}
                  onClick={() => setToast(`${heatmapDays[columnIndex]} at ${heatmapRows[rowIndex]} has risk score ${value}`)}
                />
              ))
            )}
          </div>
          <div className="heatmap-days">
            {heatmapDays.map((day) => <span key={day}>{day}</span>)}
          </div>
        </div>
        <div className="heat-scale">
          <span>High</span>
          <i />
          <span>Low</span>
        </div>
      </div>
    </article>
  );
}

function WeatherPanel({ selectedWeather, setSelectedWeather, setToast }) {
  return (
    <article className="panel weather-panel">
      <div className="panel-heading">
        <h3>WEATHER IMPACT <span>(On Accident Rate)</span></h3>
      </div>
      <div className="weather-grid">
        {weather.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={selectedWeather.label === item.label ? "weather-card selected" : "weather-card"}
              key={item.label}
              onClick={() => {
                setSelectedWeather(item);
                setToast(`${item.label} layer selected`);
              }}
            >
              <Icon className={item.tone} />
              <span>{item.label}</span>
              <strong className={item.tone}>{item.value}</strong>
              <small className={item.tone}>{item.impact}</small>
            </button>
          );
        })}
      </div>
      <p className="weather-detail">{selectedWeather.detail}</p>
    </article>
  );
}

function InsightsPanel({ showAllInsights, setShowAllInsights, setActivePage, setToast }) {
  const visibleInsights = showAllInsights ? insights : insights.slice(0, 3);

  return (
    <article className="panel insights-panel">
      <div className="panel-heading">
        <h3>AI INSIGHTS</h3>
        <button
          onClick={() => {
            if (showAllInsights) {
              setActivePage("Insights");
              setToast("Insights view opened");
            } else {
              setShowAllInsights(true);
              setToast("All insights displayed");
            }
          }}
        >
          {showAllInsights ? "Open Insights" : "View All Insights"}
        </button>
      </div>
      <InsightGrid insightsToShow={visibleInsights} setToast={setToast} />
    </article>
  );
}

function InsightGrid({ insightsToShow, setToast }) {
  return (
    <div className="insight-grid">
      {insightsToShow.map(({ icon: Icon, title, emphasis, note, tone }) => (
        <button
          className="insight-card"
          key={emphasis}
          onClick={() => setToast?.(`Insight selected: ${emphasis}`)}
        >
          <div className={`insight-icon ${tone}`}><Icon /></div>
          <div>
            <p>{title}</p>
            <strong className={tone}>{emphasis}</strong>
            <span>{note}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

function ReportsPage({ setToast }) {
  return (
    <section className="page-stack">
      <div className="panel page-header">
        <h3>REPORTS CENTER</h3>
        <p>Generate, review, and export operational reports for traffic safety teams.</p>
      </div>
      <div className="report-grid">
        {reports.map((report) => (
          <article className="panel report-card" key={report.title}>
            <LuFileText />
            <h4>{report.title}</h4>
            <p>{report.scope}</p>
            <span>{report.status} · Updated {report.updated}</span>
            <div>
              <button onClick={() => setToast(`${report.title} opened`)}>Open</button>
              <button onClick={() => setToast(`${report.title} export prepared`)}>Export</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RiskZonesPage({ selectedZone, setSelectedZone, setActivePage, setToast }) {
  return (
    <section className="page-stack">
      <div className="panel page-header">
        <h3>RISK ZONES</h3>
        <p>Prioritized corridors and junctions ranked by accident frequency, severity, and prediction confidence.</p>
      </div>
      <div className="panel table-panel">
        {riskZones.map((zone) => (
          <button
            className={selectedZone.name === zone.name ? "zone-table-row selected" : "zone-table-row"}
            key={zone.name}
            onClick={() => {
              setSelectedZone(zone);
              setActivePage("Live Map");
              setToast(`${zone.name} opened on map`);
            }}
          >
            <strong>{zone.name}</strong>
            <span>{zone.corridor}</span>
            <span>{zone.coords}</span>
            <em className={zone.level === "High Risk" ? "danger" : zone.level === "Medium Risk" ? "medium" : "positive"}>{zone.level}</em>
            <b>{zone.score}</b>
          </button>
        ))}
      </div>
    </section>
  );
}

function InsightsPage() {
  return (
    <section className="page-stack">
      <div className="panel page-header">
        <h3>AI INSIGHTS</h3>
        <p>Recommendations are ranked by likely operational impact and urgency.</p>
      </div>
      <article className="panel insights-panel full">
        <InsightGrid insightsToShow={insights} />
      </article>
    </section>
  );
}

function SettingsPage({ settings, setSettings, theme, setTheme, setToast }) {
  const rows = [
    ["liveUpdates", "Live data refresh", "Poll connected feeds and refresh metrics automatically."],
    ["riskAlerts", "Risk alert notifications", "Show high-priority incident and prediction alerts."],
    ["weatherLayer", "Weather map layer", "Overlay weather risk signals on the India map."],
    ["aiRecommendations", "AI recommendations", "Display route and dispatch recommendations."],
  ];

  return (
    <section className="page-stack">
      <div className="panel page-header">
        <h3>SETTINGS</h3>
        <p>Control dashboard behavior, alert visibility, and display preferences.</p>
      </div>
      <div className="panel settings-panel">
        <button
          className="setting-row"
          onClick={() => {
            setTheme(theme === "dark" ? "light" : "dark");
            setToast(`${theme === "dark" ? "Light" : "Dark"} mode enabled`);
          }}
        >
          <span>
            <strong>Theme</strong>
            <small>Switch between command-center dark mode and daytime operations mode.</small>
          </span>
          <b>{theme === "dark" ? "Dark" : "Light"}</b>
        </button>
        {rows.map(([key, title, description]) => (
          <button
            className="setting-row"
            key={key}
            onClick={() => {
              setSettings((current) => ({ ...current, [key]: !current[key] }));
              setToast(`${title} ${settings[key] ? "disabled" : "enabled"}`);
            }}
          >
            <span>
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
            <b className={settings[key] ? "switch on" : "switch"}>{settings[key] ? "On" : "Off"}</b>
          </button>
        ))}
      </div>
    </section>
  );
}

function heatColor(value) {
  if (value > 84) return "#e72f35";
  if (value > 72) return "#f2672b";
  if (value > 60) return "#f0b43f";
  if (value > 48) return "#77bfc2";
  if (value > 36) return "#2780ca";
  return "#0e4f9d";
}
