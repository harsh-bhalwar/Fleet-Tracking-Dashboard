import { useState, useEffect, useRef, useCallback } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import VehiclesTable from "./components/VehiclesTable";
import VehicleModal from "./components/VehicleModal";
import useWebSocket from "./hooks/useWebSocket";
import {
  fetchAllVehicles,
  fetchVehiclesByStatus,
  fetchVehicleById,
  fetchStatistics,
} from "./utils/api";

export default function FleetDashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [nextUpdate, setNextUpdate] = useState(null);
  const timerRef = useRef(null);

  // Fetching vehicles data from the API

  const loadVehicles = useCallback(async (status = "all") => {
    try {
      const data =
        status === "all"
          ? await fetchAllVehicles()
          : await fetchVehiclesByStatus(status);
      setVehicles(data);
      setError(null);
    } catch {
      setError("Failed to load vehicles.");
    }
  }, []);

  const loadStatistics = useCallback(async () => {
    try {
      const data = await fetchStatistics();
      setStatistics(data);
    } catch {
      console.error("Failed to load statistics.");
    }
  }, []);

  // Initial load
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([loadVehicles(), loadStatistics()]);
      setLastUpdate(new Date());
      setLoading(false);
    };
    init();
  }, [loadVehicles, loadStatistics]);

  // Implemetation of the WebSocket connection

  const handleWsMessage = useCallback(
    (data) => {
      const updated = Array.isArray(data) ? data : [data];

      // Merge incoming updates into the existing vehicle list
      setVehicles((prev) => {
        const map = new Map(prev.map((v) => [v.id, v]));
        updated.forEach((v) => map.set(v.id, v));
        return Array.from(map.values());
      });

      setLastUpdate(new Date());

      // Start a 3-minute countdown for the next expected update
      const target = Date.now() + 3 * 60 * 1000;
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        const remaining = Math.max(0, Math.round((target - Date.now()) / 1000));
        setNextUpdate(remaining);
        if (remaining === 0) clearInterval(timerRef.current);
      }, 1000);

      loadStatistics();
    },
    [loadStatistics]
  );

  const { wsStatus } = useWebSocket(handleWsMessage);

  // Cleanup countdown on unmount
  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  // Filter 

  const handleFilterChange = (status) => {
    setActiveFilter(status);
    loadVehicles(status);
  };

  // Vehicle Detail Modal 

  const handleVehicleClick = async (vehicle) => {
    try {
      const detail = await fetchVehicleById(vehicle.id);
      setSelectedVehicle(detail);
    } catch {
      // Fall back to the row data if the detail fetch fails
      setSelectedVehicle(vehicle);
    }
  };

  // Derived counts for filter buttons 

  const filterCounts = {
    all: statistics?.total ?? vehicles.length,
    idle: statistics?.idle ?? vehicles.filter((v) => v.status === "idle").length,
    en_route: statistics?.en_route ?? vehicles.filter((v) => v.status === "en_route").length,
    delivered: statistics?.delivered ?? vehicles.filter((v) => v.status === "delivered").length,
  };

  // Render 

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&family=DM+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <Header wsStatus={wsStatus} />

      <div className="max-w-screen-xl mx-auto px-6 py-6 flex gap-6">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
          filterCounts={filterCounts}
          statistics={statistics}
          vehicleCount={vehicles.length}
          lastUpdate={lastUpdate}
          nextUpdate={nextUpdate}
        />

        <main className="flex-1 min-w-0">
          <VehiclesTable
            vehicles={vehicles}
            loading={loading}
            error={error}
            wsStatus={wsStatus}
            onVehicleClick={handleVehicleClick}
          />
        </main>
      </div>

      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      )}
    </div>
  );
}
