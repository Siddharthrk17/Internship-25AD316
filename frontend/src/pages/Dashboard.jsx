import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, api } = useAuth();
  const [dashboardMessage, setDashboardMessage] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [adminError, setAdminError] = useState("");

  useEffect(() => {
    async function fetchProtectedData() {
      try {
        const res = await api.get("/dashboard");
        setDashboardMessage(res.data.message);
      } catch (err) {
        setDashboardMessage(err.response?.data?.message || "Could not load protected data.");
      }
    }

    fetchProtectedData();
  }, [api]);

  async function handleCheckAdmin() {
    setAdminMessage("");
    setAdminError("");
    try {
      const res = await api.get("/admin");
      setAdminMessage(res.data.message);
    } catch (err) {
      setAdminError(err.response?.data?.message || "Access denied.");
    }
  }

  return (
    <div className="box">
      <h2>Dashboard</h2>
      <p>This is a protected page.</p>

      <div className="info-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      {dashboardMessage && <p className="msg success">{dashboardMessage}</p>}

      <div className="role-section">
        <h3>Role-Based Access Test</h3>
        <p>
          {user.role === "admin"
            ? "You are an Admin. You can access admin routes."
            : "You are a normal User. Admin routes are restricted."}
        </p>

        <button type="button" className="btn secondary-btn" onClick={handleCheckAdmin}>
          Test Admin Route
        </button>

        {adminMessage && <p className="msg success">{adminMessage}</p>}
        {adminError && <p className="msg error">{adminError}</p>}
      </div>
    </div>
  );
}

export default Dashboard;
