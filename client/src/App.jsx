import { useEffect, useState } from "react";

const API_URL = "/api/hello";

export default function App() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>{error ? `Error: ${error}` : message}</h1>
      <p>React frontend talking to a Node.js (Express) backend.</p>
    </main>
  );
}
