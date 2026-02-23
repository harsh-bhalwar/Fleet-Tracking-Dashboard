import StatusBadge from "./StatusBadge";
import { formatTableDateTime, formatCoords } from "../utils/formatters";

const TABLE_HEADERS = [
  "Vehicle", "Driver", "Status", "Speed",
  "Destination", "ETA", "Last Update", "Location",
];

function LoadingState() {
  return (
    <div className="flex items-center justify-center py-20 text-gray-400">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm font-medium">Loading vehicles...</p>
      </div>
    </div>
  );
}

function ErrorState({ message }) {
  return (
    <div className="flex items-center justify-center py-20 text-red-400">
      <p className="text-sm font-medium">⚠ {message}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <tr>
      <td colSpan={8} className="text-center py-12 text-gray-400 font-medium">
        No vehicles found
      </td>
    </tr>
  );
}

function VehicleRow({ vehicle, index, onClick }) {
  const eta = vehicle.estimatedArrival
    ? new Date(vehicle.estimatedArrival).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  return (
    <tr
      onClick={() => onClick(vehicle)}
      className={`border-t border-gray-50 hover:bg-indigo-50/50 cursor-pointer transition-colors ${
        index % 2 !== 0 ? "bg-gray-50/30" : ""
      }`}
    >
      <td className="px-4 py-3 font-bold text-indigo-600 whitespace-nowrap">
        {vehicle.vehicleNumber}
      </td>
      <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
        {vehicle.driverName}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={vehicle.status} />
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded text-xs font-bold ${
            vehicle.speed > 0
              ? "bg-blue-50 text-blue-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {vehicle.speed ?? 0} km/h
        </span>
      </td>
      <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate">
        {vehicle.destination}
      </td>
      <td className="px-4 py-3 text-gray-400 font-mono text-xs whitespace-nowrap">
        {eta}
      </td>
      <td className="px-4 py-3 text-gray-400 font-mono text-xs whitespace-nowrap">
        {formatTableDateTime(vehicle.lastUpdated)}
      </td>
      <td className="px-4 py-3 text-gray-400 font-mono text-xs whitespace-nowrap">
        {formatCoords(vehicle.currentLocation)}
      </td>
    </tr>
  );
}

export default function VehiclesTable({ vehicles, loading, error, wsStatus, onVehicleClick }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-black text-gray-900 text-lg">
          Vehicles ({vehicles.length})
        </h2>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            wsStatus === "connected"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-gray-100 text-gray-400"
          }`}
        >
          {wsStatus === "connected" ? "● Live" : "○ Offline"}
        </span>
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                {TABLE_HEADERS.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-xs font-bold text-gray-400 tracking-widest whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vehicles.length === 0 ? (
                <EmptyState />
              ) : (
                vehicles.map((vehicle, i) => (
                  <VehicleRow
                    key={vehicle.id}
                    vehicle={vehicle}
                    index={i}
                    onClick={onVehicleClick}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
