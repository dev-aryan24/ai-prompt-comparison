import { useState } from "react";

export default function SettingsForm() {
  const [settings, setSettings] = useState({
    fullName: "",
    email: "",
    theme: "light",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Saved Settings:", settings);
    alert("Settings saved successfully!");
  };

  return (
    <div style={styles.container}>
      <h2>Account Settings</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>
          Full Name
          <input
            type="text"
            name="fullName"
            value={settings.fullName}
            onChange={handleChange}
            style={styles.input}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            style={styles.input}
          />
        </label>

        <label>
          Theme
          <select
            name="theme"
            value={settings.theme}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />
          Enable Notifications
        </label>

        <button type="submit" style={styles.button}>
          Save Settings
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  checkbox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};