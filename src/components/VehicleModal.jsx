import { useEffect } from "react";
import StatusBadge from "./StatusBadge";
import LevelBar from "./LevelBar";
import { formatDateTime, formatCoords } from "../utils/formatters";

function InfoCard({ icon, label, children }) {
  return (
    <div
      className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
      style={{ borderLeft: "3px solid #6366f1" }}
    >
      <p className="text-xs font-semibold text-gray-400 tracking-widest mb-2 flex items-center gap-1.5">
        {icon} {label}
      </p>
      <div className="text-gray-900">{children}</div>
    </div>
  );
}

export default function VehicleModal({ vehicle, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "modalIn 0.2s ease-out" }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 rounded-t-2xl px-6 py-4 flex items-start justify-between z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">🚛</span>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                {vehicle.vehicleNumber}
              </h2>
            </div>
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <span>👤 {vehicle.driverName}</span>
              <span className="text-gray-300">•</span>
              <StatusBadge status={vehicle.status} />
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-2 gap-3">
          <InfoCard icon="🎯" label="STATUS">
            <StatusBadge status={vehicle.status} size="lg" />
          </InfoCard>

          <InfoCard icon="⚡" label="CURRENT SPEED">
            <span className="text-lg font-bold">{vehicle.speed ?? 0} km/h</span>
          </InfoCard>

          <InfoCard icon="👤" label="DRIVER">
            <span className="text-lg font-bold">{vehicle.driverName}</span>
          </InfoCard>

          <InfoCard icon="📞" label="PHONE">
            <span className="text-base font-semibold">{vehicle.driverPhone || "—"}</span>
          </InfoCard>

          <InfoCard icon="📍" label="DESTINATION">
            <span className="text-base font-semibold">{vehicle.destination}</span>
          </InfoCard>

          <InfoCard icon="🗺️" label="LOCATION">
            <span className="font-mono text-sm bg-gray-50 px-2 py-1 rounded block">
              {formatCoords(vehicle.currentLocation, 6).replace(", ", ",\n")}
            </span>
          </InfoCard>

          {vehicle.batteryLevel != null && (
            <InfoCard icon="🔋" label="BATTERY LEVEL">
              <LevelBar value={vehicle.batteryLevel} />
            </InfoCard>
          )}

          {vehicle.fuelLevel != null && (
            <InfoCard icon="⛽" label="FUEL LEVEL">
              <LevelBar value={vehicle.fuelLevel} />
            </InfoCard>
          )}

          <div className="col-span-2">
            <InfoCard icon="🕐" label="LAST UPDATED">
              <span className="text-base font-semibold">
                {formatDateTime(vehicle.lastUpdated)}
              </span>
            </InfoCard>
          </div>

          {vehicle.estimatedArrival && (
            <div className="col-span-2">
              <InfoCard icon="🏁" label="ESTIMATED ARRIVAL">
                <span className="text-base font-semibold">
                  {formatDateTime(vehicle.estimatedArrival)}
                </span>
              </InfoCard>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
