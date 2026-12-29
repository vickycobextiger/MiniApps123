import React from "react";

export default function App() {
  const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const name = user?.first_name || "there";

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">M</div>
        <div>
          <p className="eyebrow">TELEGRAM MINI APP</p>
          <h1>MiniApps123</h1>
        </div>
        <span className="live-dot" aria-label="Ready" />
      </header>

      <section className="hero">
        <span className="pill">✦ YOUR MINI APP STARTS HERE</span>
        <h2>Hello, {name}.</h2>
        <p>Your Telegram Mini App workspace is ready. This is the starter screen; your custom features can be added next.</p>
        <button className="primary" onClick={() => window.Telegram?.WebApp?.showAlert?.("Your Telegram Mini App is connected!")}>
          Test Telegram connection <span>↗</span>
        </button>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">OVERVIEW</p><h3>Quick access</h3></div>
          <span className="muted">Starter UI</span>
        </div>
        <div className="cards">
          <article className="tile"><span className="tile-icon">👤</span><h4>Profile</h4><p>Telegram user details</p></article>
          <article className="tile"><span className="tile-icon">⚙️</span><h4>Settings</h4><p>App preferences</p></article>
          <article className="tile"><span className="tile-icon">💬</span><h4>Support</h4><p>Help and updates</p></article>
        </div>
      </section>

      <footer>Powered by Telegram Mini Apps · MiniApps123</footer>
    </main>
  );
}
