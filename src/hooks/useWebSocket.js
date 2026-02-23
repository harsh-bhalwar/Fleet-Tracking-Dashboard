import { useEffect, useRef, useState } from "react";
import { WS_URL } from "../utils/constants";


export default function useWebSocket(onMessageCallback) {
  const [wsStatus, setWsStatus] = useState("connecting");
  const wsRef = useRef(null);
  const callbackRef = useRef(onMessageCallback);

  // Keep callbackRef up to date without re-running the effect
  useEffect(() => {
    callbackRef.current = onMessageCallback;
  }, [onMessageCallback]);

  useEffect(() => {
    let ws;
    let destroyed = false;

    const connect = () => {
      if (destroyed) return;
      try {
        ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => setWsStatus("connected");

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            callbackRef.current?.(data);
          } catch (_) {}
        };

        ws.onclose = () => {
          setWsStatus("disconnected");
          if (!destroyed) setTimeout(connect, 5000);
        };

        ws.onerror = () => setWsStatus("disconnected");
      } catch (_) {
        setWsStatus("disconnected");
        if (!destroyed) setTimeout(connect, 5000);
      }
    };

    connect();

    return () => {
      destroyed = true;
      ws?.close();
    };
  }, []);

  return { wsStatus };
}
