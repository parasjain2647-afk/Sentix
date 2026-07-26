import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import StatusCard from "./components/StatusCard";
import HeartChart from "./components/HeartChart";
import Countdown from "./components/Countdown";
import ContactCard from "./components/ContactCard";
import NotificationPanel from "./components/NotificationPanel";
import BottomNav from "./components/BottomNav";

function App() {
  const [heartRate, setHeartRate] = useState(78);
  const [risk, setRisk] = useState(12);
  const [status, setStatus] = useState("Monitoring...");
  const [emergency, setEmergency] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live Clock
  useEffect(() => {
    const clock = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  // Live Health Data
  useEffect(() => {
    const interval = setInterval(() => {
      if (!emergency) {
        const hr = 74 + Math.floor(Math.random() * 10);
        const rk = 8 + Math.floor(Math.random() * 12);

        setHeartRate(hr);
        setRisk(rk);

        const messages = [
          "Monitoring...",
          "Bluetooth Connected",
          "GPS Updated",
          "AI Analysis Running",
          "User Safe",
        ];

        setStatus(
          messages[Math.floor(Math.random() * messages.length)]
        );
      } else {
        setHeartRate((prev) => Math.min(prev + 4, 145));
        setRisk((prev) => Math.min(prev + 5, 98));
        setStatus("⚠ High Risk Detected");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [emergency]);

  return (
    <div className="app">

      <Header currentTime={currentTime} />

      <StatusCard
        heartRate={heartRate}
        risk={risk}
        status={status}
        emergency={emergency}
      />

      <HeartChart />

      {emergency && <Countdown />}

      <ContactCard emergency={emergency} />

      <NotificationPanel emergency={emergency} />

      <div className="btn-area">
        {!emergency ? (
          <button
            className="danger-btn"
            onClick={() => setEmergency(true)}
          >
            🚨 Simulate Emergency
          </button>
        ) : (
          <button
            className="safe-btn"
            onClick={() => {
              setEmergency(false);
              setHeartRate(78);
              setRisk(12);
              setStatus("Monitoring...");
            }}
          >
            ✅ Mark User Safe
          </button>
        )}
      </div>

      <BottomNav />

    </div>
  );
}

export default App;