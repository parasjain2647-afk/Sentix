import { useEffect, useState } from "react";

function CountDown() {
  const [timeLeft, setTimeLeft] = useState(180);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="countdown-card">
      <h2>🚨 Emergency Detected</h2>

      {timeLeft > 0 ? (
        <>
          <p>Emergency contacts have been notified.</p>

          <div className="timer">
            {minutes}:{seconds}
          </div>

          <p>Waiting for family confirmation...</p>

          <p>
            If no confirmation is received before the timer ends,
            police will be notified automatically.
          </p>
        </>
      ) : (
        <>
          <div className="police-alert">
            🚓 Police Alert Sent Successfully
          </div>

          <p>Live location shared with authorities.</p>
          <p>Estimated response time: 5 minutes</p>
        </>
      )}
    </div>
  );
}

export default CountDown;