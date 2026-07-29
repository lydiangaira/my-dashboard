"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState({
    temperature: null,
    humidity: null,
    relay1: "unknown",
    relay2: "unknown",
    status: "offline",
  });

  useEffect(() => {
    function fetchStatus() {
      fetch("/api/status")
        .then((res) => res.json())
        .then(setData)
        .catch(() => {});
    }
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  const isOnline = data.status === "online";

    function setRelay(relayName, action) {
    setData((prev) => ({
      ...prev,
      [relayName]: action === "on" ? "ON" : "OFF"
    }));

    fetch("/api/relay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ relay: relayName, action }),
    }).catch(() => {}); // Catches background network drop errors safely
  }


  return (
    <div style={{ fontFamily: "sans-serif", padding: 30, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ color: "#1a3d7c", fontSize: 36 }}>My Dashboard</h1>

      {/* parent container - every box below lives inside this one border */}
      <div style={container}>
        <div style={{ box, width: 8000 }}>
          <span style={{ color: isOnline ? "green" : "gray", fontSize: 20 }}>●</span>{" "}
          <span style={{ fontSize: 18, color: "black" }}>Device status: </span>
          <b style={{ color: isOnline ? "green" : "red", fontSize: 18 }}>
            {isOnline ? "ONLINE" : "OFFLINE"}
          </b>
        </div>

        <div style={row}>
          <div style={box}>
            <p style={label}>Temperature</p>
            
              {isOnline && data.temperature != null ? `${data.temperature} °C` : "--"}
        
          </div>
          <div style={box}>
            <p style={label}>Humidity</p>
            
              {isOnline && data.humidity != null ? `${data.humidity} %` : "--"}
            
          </div>
        </div>

        <div style={row}>
          <div style={{ ...box, opacity: isOnline ? 1 : 0.4 }}>
            <p style={label}>Relay 1</p>
            <div style={buttonStack}>
              <button
                style={onButton}
                disabled={!isOnline}
                onClick={() => setRelay("relay1", "on")}
              >
                Turn ON
              </button>
              <button
                style={offButton}
                disabled={!isOnline}
                onClick={() => setRelay("relay1", "off")}
              >
                Turn OFF
              </button>
            </div>
            <p style={label}>State: {isOnline ? data.relay1 : "unknown"}</p>
          </div>

          <div style={{ ...box, opacity: isOnline ? 1 : 0.4 }}>
            <p style={label}>Relay 2</p>
            <div style={buttonStack}>
              <button
                style={onButton}
                disabled={!isOnline}
                onClick={() => setRelay("relay2", "on")}
              >
                Turn ON
              </button>
              <button
                style={offButton}
                disabled={!isOnline}
                onClick={() => setRelay("relay2", "off")}
              >
                Turn OFF
              </button>
            </div>
            <p style={label}>State: {isOnline ? data.relay2 : "unknown"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}


const container = { border: "2px solid #888", borderRadius: 12, padding: 20, background: "#fafafa" };
const box = { border: "1px solid #ccc", borderRadius: 8, padding: 18, flex: 1, marginBottom: 20, background: "white" };
const row = { display: "flex", gap: 20 };
const label = { color: "#444", fontSize: 16, margin: "4px 0" };
const buttonStack = { display: "flex", flexDirection: "column", gap: 8, width: 140 };
const onButton = { padding: "10px 0", borderRadius: 6, border: "1px solid #2e7d32", background: "#e8f5e9", color: "#2e7d32", fontSize: 15 };
const offButton = { padding: "10px 0", borderRadius: 6, border: "1px solid #c62828", background: "#ffebee", color: "#c62828", fontSize: 15 };