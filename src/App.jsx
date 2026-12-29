import React, { useEffect } from "react";

const DESTINATION = "https://dfxind.com/register";

export default function App() {
  useEffect(() => {
    window.location.replace(DESTINATION);
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: 24,
      background: "#090e1d",
      color: "#fff",
      fontFamily: "Arial, sans-serif",
      textAlign: "center"
    }}>
      <div>
        <h2>Opening DFXIND Registration…</h2>
        <p>If the page does not open automatically, <a href={DESTINATION} style={{color:"#9fb4ff"}}>tap here to continue</a>.</p>
      </div>
    </main>
  );
}
