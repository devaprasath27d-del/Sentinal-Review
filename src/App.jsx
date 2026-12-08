import { useState } from "react";
import styled from "styled-components";

const Myheader = styled.h1`
  color: #490757;
`;
const Whiteh = styled.h2`

color : Lavender;
`;
const White = styled.div`

color : Lavender;
`;
const Bodystyle = styled.div`
  min-height: 100vh;
  margin: 0;
  padding: 20px;
  font-family: sans-serif;
  background: linear-gradient(135deg, #f8fafc 0%, #490757 100%);
`;

const Dappa = styled.textarea`
  padding: 10px 16px;
  margin: 10px;
  border-radius : 8px;
`;

const Butto = styled.button`
  background: #490757;
  color: white;
  padding: 10px 20px;
  font-size: 18px;
  border-radius: 8px;
  border: none;
  margin: 10px;
  cursor: pointer;
`;

export default function App() {
  const [input, setInput] = useState(
    "Enter the Product's Review Statement."
  );
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    setData(null);

    const reviews = input.split("\n").filter((line) => line.trim() !== "");

    try {
      const res = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || `Server error: ${res.status}`);
      }
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Bodystyle>
      <Myheader>Sentinal Review</Myheader>
      <Whiteh>Check the Reviews of the Products</Whiteh>
      <Dappa
        rows={7}
        cols={60}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <br />

      <Butto onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze"}
      </Butto>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {data && (
        <White>
          <h3>Summary</h3>
          <p>
            Positive: {data.summary?.Positive} | Neutral: {data.summary?.Neutral} | Negative: {data.summary?.Negative}
          </p>

          <h3>Keywords</h3>
          <ul>
            {data.keywords?.map((kw) => (
              <li key={kw.word}>
                {kw.word} ({kw.score})
              </li>
            ))}
          </ul>

          <h3>Results</h3>
          <ul>
            {data.results?.map((item, idx) => (
              <li key={idx}>
                <strong>{item.label}</strong> ({item.compound}): {item.text}
              </li>
            ))}
          </ul>
        </White>
      )}
    </Bodystyle>
  );
}
