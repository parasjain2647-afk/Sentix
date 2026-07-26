function ContactCard({ emergency }) {
  return (
    <div className="card">

      <h2>👨‍👩‍👧 Emergency Contacts</h2>

      <div className="contact">
        <div>
          <h4>👩 Mother</h4>
          <small>Primary Contact</small>
        </div>

        <span className={emergency ? "green" : ""}>
          {emergency ? "✅ Alert Sent" : "🟢 Ready"}
        </span>
      </div>

      <div className="contact">
        <div>
          <h4>👨 Father</h4>
          <small>Secondary Contact</small>
        </div>

        <span className={emergency ? "blink red" : ""}>
          {emergency ? "📞 Calling..." : "🟢 Ready"}
        </span>
      </div>

      <div className="contact">
        <div>
          <h4>👦 Brother</h4>
          <small>Emergency Contact</small>
        </div>

        <span className={emergency ? "orange" : ""}>
          {emergency ? "📍 Tracking" : "🟢 Ready"}
        </span>
      </div>

      <div className="contact">
        <div>
          <h4>🚓 Police</h4>
          <small>Emergency Service</small>
        </div>

        <span className={emergency ? "red blink" : ""}>
          {emergency ? "⏳ Standby" : "Waiting"}
        </span>
      </div>

    </div>
  );
}

export default ContactCard;