function NotificationPanel({ emergency }) {
  return (
    <div className="card">

      <h2>🔔 Live Activity</h2>

      {!emergency ? (
        <>
          <div className="notify success">
            ✅ Smartwatch Connected
          </div>

          <div className="notify">
            📶 Bluetooth Signal Strong
          </div>

          <div className="notify">
            📍 GPS Updated Just Now
          </div>

          <div className="notify">
            🤖 AI Monitoring Active
          </div>
        </>
      ) : (
        <>
          <div className="notify danger">
            🚨 High Risk Detected
          </div>

          <div className="notify danger">
            📞 Calling Emergency Contacts
          </div>

          <div className="notify warning">
            📍 Sharing Live Location
          </div>

          <div className="notify danger">
            🚓 Police Alert Pending
          </div>
        </>
      )}

    </div>
  );
}

export default NotificationPanel;