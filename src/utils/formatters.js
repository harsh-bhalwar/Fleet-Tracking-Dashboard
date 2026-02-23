export const formatDateTime = (dt) =>
    dt ? new Date(dt).toLocaleString("en-GB") : "—";
  
  export const formatTime = (d) =>
    d ? d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : "—";
  
  export const formatTableDateTime = (dt) =>
    dt
      ? new Date(dt).toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "—";
  
  export const formatCountdown = (seconds) => {
    if (seconds == null) return null;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };
  
  export const formatCoords = (location, decimals = 4) => {
    if (!location) return "—";
    return `${location.lat?.toFixed(decimals)}, ${location.lng?.toFixed(decimals)}`;
  };
  