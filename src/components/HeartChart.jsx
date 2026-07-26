function HeartChart() {
  return (
    <div className="card">

      <h2 style={{ marginBottom: "15px" }}>
        ❤️ Live Heart Activity
      </h2>

      <div className="ecg-container">

        <svg
          className="ecg"
          viewBox="0 0 600 120"
          preserveAspectRatio="none"
        >
          <polyline
            fill="none"
            stroke="#16a34a"
            strokeWidth="4"
            points="
            0,60
            40,60
            55,60
            70,25
            85,100
            100,60
            150,60
            170,60
            185,25
            200,100
            215,60
            270,60
            290,60
            305,25
            320,100
            335,60
            390,60
            410,60
            425,25
            440,100
            455,60
            510,60
            530,60
            545,25
            560,100
            575,60
            600,60
            "
          />
        </svg>

      </div>

      <p
        style={{
          textAlign: "center",
          marginTop: "10px",
          color: "#666",
        }}
      >
        AI continuously monitors heart activity.
      </p>

    </div>
  );
}

export default HeartChart;