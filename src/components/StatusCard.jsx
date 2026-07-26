function StatusCard({ heartRate, risk, status, emergency }) {

  const riskColor =
    risk < 30
      ? "green"
      : risk < 70
      ? "orange"
      : "red";

  return (
    <div className="card">

      <h2
        style={{
          marginBottom: "18px",
          color: "#2563eb",
        }}
      >
        Live Health Monitor
      </h2>

      <div className="grid">

        <div className="stat">
          <h4>❤️ Heart Rate</h4>

          <div className="value blue">
            {heartRate}
          </div>

          <small>BPM</small>
        </div>

        <div className="stat">
          <h4>⚠ Risk Score</h4>

          <div className={`value ${riskColor}`}>
            {risk}%
          </div>

          <small>
            {risk < 30
              ? "Low"
              : risk < 70
              ? "Medium"
              : "High"}
          </small>
        </div>

      </div>

      <div
        className="status"
        style={{
          color: emergency ? "#dc2626" : "#16a34a",
        }}
      >
        🤖 {status}
      </div>

      <hr style={{ margin: "18px 0" }} />

      <div className="location">
        <span>📍 Location</span>
        <span>Ghaziabad</span>
      </div>

      <div className="location">
        <span>🛰 GPS</span>
        <span className="green">
          Live
        </span>
      </div>

      <div className="location">
        <span>🔋 Watch Battery</span>
        <span>82%</span>
      </div>

      <div className="location">
        <span>📶 Signal</span>
        <span className="green">
          Strong
        </span>
      </div>

    </div>
  );
}

export default StatusCard;