function Header({ currentTime }) {

  const time = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const date = currentTime.toLocaleDateString([], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="card">

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              color: "#2563eb",
              fontSize: "32px",
            }}
          >
            🛡 SentriX
          </h1>

          <p
            style={{
              color: "#666",
            }}
          >
            AI Personal Safety
          </p>
        </div>

        <div
          style={{
            textAlign: "right",
          }}
        >
          <h2>{time}</h2>

          <small>{date}</small>
        </div>
      </div>

      <hr
        style={{
          margin: "15px 0",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span className="green blink">
          🟢 Watch Connected
        </span>

        <span>
          📶 Bluetooth 5.3
        </span>
      </div>

    </div>
  );
}

export default Header;