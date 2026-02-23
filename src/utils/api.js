import { BASE_URL } from "./constants";

export const fetchAllVehicles = async () => {
  const res = await fetch(`${BASE_URL}/api/vehicles`);
  const json = await res.json();
  if (!json.success) throw new Error("Failed to fetch vehicles");
  return Array.isArray(json.data) ? json.data : [json.data];
};

export const fetchVehiclesByStatus = async (status) => {
  const res = await fetch(`${BASE_URL}/api/vehicles/status/${status}`);
  const json = await res.json();
  if (!json.success) throw new Error("Failed to fetch vehicles by status");
  return Array.isArray(json.data) ? json.data : [json.data];
};

export const fetchVehicleById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/vehicles/${id}`);
  const json = await res.json();
  if (!json.success) throw new Error("Failed to fetch vehicle");
  return Array.isArray(json.data) ? json.data[0] : json.data;
};

export const fetchStatistics = async () => {
  const res = await fetch(`${BASE_URL}/api/statistics`);
  const json = await res.json();
  return json;
};
