import { FILTERS, FILTER_DOT_COLOR } from "../utils/constants";
import { formatTime, formatCountdown } from "../utils/formatters";

function StatCard({ icon, value, label, highlight }) {
  return (
    <div
      className={`rounded-xl p-4 ${
        highlight
          ? "bg-indigo-600 text-white"
          : "bg-white border border-gray-100 shadow-sm"
      }`}
    >
      <p className={`text-2xl font-black ${highlight ? "text-white" : "text-gray-900"}`}>
        {value ?? "—"}
      </p>
      <p
        className={`text-xs font-semibold tracking-widest mt-1 flex items-center gap-1 ${
          highlight ? "text-indigo-200" : "text-gray-400"
        }`}
      >
        {icon} {label}
      </p>
    </div>
  );
}

export default function Sidebar({
  activeFilter,
  onFilterChange,
  filterCounts,
  statistics,
  vehicleCount,
  lastUpdate,
  nextUpdate,
}) {
  return (
    <aside className="w-64 flex-shrink-0 space-y-4">
      {/* Status Filter */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p className="text-xs font-bold text-gray-400 tracking-widest mb-3">
          FILTER BY STATUS
        </p>
        <div className="space-y-1">
          {FILTERS.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeFilter === key
                  ? "bg-indigo-600 text-white shadow-md"
                  : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className={activeFilter === key ? "text-white" : FILTER_DOT_COLOR[key]}>
                  {icon}
                </span>
                {label}
              </span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeFilter === key
                    ? "bg-indigo-500"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {filterCounts[key] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Fleet Statistics */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p className="text-xs font-bold text-gray-400 tracking-widest mb-3">
          FLEET STATISTICS
        </p>
        <div className="grid grid-cols-2 gap-2">
          <StatCard
            icon="🚛"
            value={statistics?.total ?? vehicleCount}
            label="TOTAL FLEET"
            highlight
          />
          <StatCard
            icon="📈"
            value={
              statistics?.average_speed != null
                ? statistics.average_speed.toFixed(1)
                : "—"
            }
            label="AVG SPEED"
          />
          <StatCard
            icon="🏃"
            value={statistics?.en_route ?? filterCounts.en_route}
            label="MOVING"
          />
          <StatCard
            icon="🕐"
            value={formatTime(lastUpdate)}
            label="LAST UPDATE"
          />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-400 text-center font-medium">
          {nextUpdate != null
            ? `⏱ Next update in ~${formatCountdown(nextUpdate)}`
            : "Updated just now"}
        </div>
      </div>
    </aside>
  );
}
