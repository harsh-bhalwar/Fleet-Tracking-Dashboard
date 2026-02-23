export const BASE_URL = "https://case-study-26cf.onrender.com";
export const WS_URL = "wss://case-study-26cf.onrender.com";

export const STATUS_CONFIG = {
  en_route: {
    label: "En Route",
    color: "bg-blue-500",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    dot: "bg-blue-500",
  },
  idle: {
    label: "Idle",
    color: "bg-gray-400",
    textColor: "text-gray-600",
    bgLight: "bg-gray-100",
    dot: "bg-gray-400",
  },
  delivered: {
    label: "Delivered",
    color: "bg-emerald-500",
    textColor: "text-emerald-700",
    bgLight: "bg-emerald-50",
    dot: "bg-emerald-500",
  },
};

export const FILTER_DOT_COLOR = {
  all: "text-indigo-500",
  idle: "text-gray-400",
  en_route: "text-blue-500",
  delivered: "text-emerald-500",
};

export const FILTERS = [
  { key: "all", label: "All", icon: "●" },
  { key: "idle", label: "Idle", icon: "●" },
  { key: "en_route", label: "En Route", icon: "●" },
  { key: "delivered", label: "Delivered", icon: "●" },
];
