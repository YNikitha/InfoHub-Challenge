import React, { useState, useEffect } from "react";

function CurrencyConverter() {
  const [rates, setRates] = useState({});
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates))
      .catch((err) => console.error("Error fetching rates:", err));
  }, []);

  const handleConvert = () => {
    if (!rates[fromCurrency] || !rates[toCurrency]) return;
    const converted = (amount / rates[fromCurrency]) * rates[toCurrency];
    setResult(converted.toFixed(2));
  };

  return (
    <div className="p-4 text-center" style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
      <h2 className="text-xl font-bold mb-4">💸 Currency Converter</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 rounded w-32"
      />

      <div className="flex justify-center gap-3 mt-3">
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
          className="border p-2 rounded"
        >
          {Object.keys(rates).map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>

        <span>➡️</span>

        <select
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
          className="border p-2 rounded"
        >
          {Object.keys(rates).map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
      </div>

      <button style={{
      backgroundColor: "#16a34a",
      color: "#fff",
      padding: "10px 20px",
      fontSize: "16px",
      fontWeight: "600",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "10px"
    }}
        onClick={handleConvert}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Convert
      </button>

      {result && (
        <p className="mt-4 text-lg">
          {amount} {fromCurrency} = <b>{result} {toCurrency}</b>
        </p>
      )}
    </div>
  );
}

export default CurrencyConverter;
