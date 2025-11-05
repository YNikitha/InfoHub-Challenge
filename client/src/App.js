import { useState } from "react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";

function App() {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontSize: "30px",
  fontWeight: "100",
  color: "#222",
  marginBottom: "2rem",
  letterSpacing: "1px" }}>
      <h1>InfoHub</h1>

      <div style={{ marginBottom: "20px",display: "flex",
  gap: "20px",
  justifyContent: "center", }}>
        <button style={{
      padding: "10px 20px",
      fontWeight: "600",
      fontSize: "16px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: activeTab === "Weather" ? "#2563eb" : "#e5e7eb",
      color: activeTab === "Weather" ? "#fff" : "#333",
      cursor: "pointer",
      transition: "0.3s"
    }} onClick={() => setActiveTab("weather")}>🌤️ Weather</button>
        <button style={{
      padding: "10px 20px",
      fontWeight: "600",
      fontSize: "16px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: activeTab === "Weather" ? "#2563eb" : "#e5e7eb",
      color: activeTab === "Weather" ? "#fff" : "#333",
      cursor: "pointer",
      transition: "0.3s"
    }} onClick={() => setActiveTab("currency")}>💰 Currency</button>
        <button style={{
      padding: "10px 20px",
      fontWeight: "600",
      fontSize: "16px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: activeTab === "Weather" ? "#2563eb" : "#e5e7eb",
      color: activeTab === "Weather" ? "#fff" : "#333",
      cursor: "pointer",
      transition: "0.3s"
    }} onClick={() => setActiveTab("quote")}>💬 Quote</button>
      </div>

      <div>
        {activeTab === "weather" && <WeatherModule />}
        {activeTab === "currency" && <CurrencyConverter />}
        {activeTab === "quote" && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;
