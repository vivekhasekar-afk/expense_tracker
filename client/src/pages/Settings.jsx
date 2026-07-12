import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const [password, setPassword] = useState("");

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "Light"
  );

  const [currency, setCurrency] = useState(
    localStorage.getItem("currency") || "INR"
  );

  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("notifications")) ?? true
  );

  const saveSettings = async () => {
    try {
      const res = await API.put("/auth/profile", {
        name,
        email,
        password,
      });

      const updatedUser = {
        ...user,
        name: res.data.name,
        email: res.data.email,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      localStorage.setItem("theme", theme);
      localStorage.setItem("currency", currency);
      localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
      );

      alert("Settings saved successfully.");

      window.location.reload();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "Unable to save settings."
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  useEffect(() => {
    document.body.style.background =
      theme === "Dark" ? "#111827" : "#f4f7fb";
  }, [theme]);

  return (
    <div
      style={{
        display: "flex",
        background: "#f4f7fb",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <div
        style={{
          marginLeft: "270px",
          width: "100%",
          padding: "30px",
        }}
      >
        <h1>Settings</h1>

        <div style={card}>
          <h2>👤 Profile</h2>

          <input
            style={input}
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            placeholder="Full Name"
          />

          <input
            style={input}
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Email"
          />
        </div>

        <div style={card}>
          <h2>🔒 Password</h2>

          <input
            type="password"
            style={input}
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="New Password"
          />
        </div>

        <div style={card}>
          <h2>🌙 Theme</h2>

          <select
            style={input}
            value={theme}
            onChange={(e) =>
              setTheme(e.target.value)
            }
          >
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>

        <div style={card}>
          <h2>💱 Currency</h2>

          <select
            style={input}
            value={currency}
            onChange={(e) =>
              setCurrency(e.target.value)
            }
          >
            <option value="INR">₹ Indian Rupee</option>
            <option value="USD">$ US Dollar</option>
            <option value="EUR">€ Euro</option>
            <option value="GBP">£ Pound</option>
          </select>
        </div>

        <div style={card}>
          <h2>🔔 Notifications</h2>

          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

            Enable Notifications
          </label>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          <button
            style={saveBtn}
            onClick={saveSettings}
          >
            Save Settings
          </button>

          <button
            style={logoutBtn}
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "25px",
  marginBottom: "25px",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,.08)",
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "15px",
  boxSizing: "border-box",
};

const saveBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "14px 30px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const logoutBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "14px 30px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Settings;