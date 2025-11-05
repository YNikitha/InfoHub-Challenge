import { useState, useEffect } from "react";
import axios from "axios";

function QuoteGenerator() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("http://localhost:3001/api/quote");
      setQuote(res.data.quote);
    } catch (err) {
      setError("Failed to fetch quote 😢");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div>
      <h2>Motivational Quote 💬</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <p style={{ fontStyle: "italic", margin: "20px" }}>{quote}</p>
          <button onClick={fetchQuote}>🔁 New Quote</button>
        </>
      )}
    </div>
  );
}

export default QuoteGenerator;
