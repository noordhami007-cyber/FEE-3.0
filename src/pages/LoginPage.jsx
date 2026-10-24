import { useState } from "react";
import { checkCredentials, createAccount } from "../auth";

export default function LoginPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
    setNotice("");
  }

  function submit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (mode === "signup") {
      const result = createAccount(form);
      if (!result.ok) { setError(result.message); return; }
      setForm({ ...form, email: result.email, password: "" });
      setMode("login");
      setNotice("Account created. Now log in with the same email and password.");
      return;
    }
    const result = checkCredentials(form);
    if (!result.ok) { setError(result.message); return; }
    onAuthenticated(result.user);
  }

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <aside className="auth-showcase">
          <div className="auth-brand">
            <div className="brand-icon">🍽️</div>
            <h1>Feastly</h1>
          </div>
          <div className="auth-showcase-copy">
            <span className="auth-kicker">A little inspiration for every meal</span>
            <h2>Make room for something delicious.</h2>
            <p>Find recipes, plan your week, and keep all your kitchen ideas in one place.</p>
          </div>
          <div className="auth-showcase-feature">
            <span aria-hidden="true">🥘</span>
            <div><strong>Your next favourite meal</strong><small>is only a few clicks away</small></div>
            <span className="auth-feature-sparkle" aria-hidden="true">✦</span>
          </div>
          <div className="auth-showcase-footer">GOOD FOOD, MADE SIMPLE</div>
        </aside>

        <div className="auth-panel">
        <section className="auth-card" aria-labelledby="auth-title">
          <div className="auth-tabs">
            <button type="button" className={mode === "login" ? "active" : ""} onClick={() => changeMode("login")}>Login</button>
            <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => changeMode("signup")}>Create account</button>
          </div>
          <h2 id="auth-title">{mode === "login" ? "Welcome back" : "Create your account"}</h2>
          <p className="auth-subtitle">{mode === "login" ? "Log in to open your kitchen." : "Your details stay saved on this device."}</p>
          <form onSubmit={submit}>
            {mode === "signup" && <div className="input-group"><label htmlFor="account-name">Your name</label><input id="account-name" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter your name" /></div>}
            <div className="input-group"><label htmlFor="account-email">Email</label><input id="account-email" type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div>
            <div className="input-group"><label htmlFor="account-password">Password</label><input id="account-password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={6} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 6 characters" /></div>
            {error && <p className="auth-message auth-error" role="alert">{error}</p>}
            {notice && <p className="auth-message auth-success" role="status">{notice}</p>}
            <button className="primary-btn auth-submit" type="submit">{mode === "login" ? "Log in to Feastly →" : "Save account →"}</button>
          </form>
        </section>
        </div>
      </div>
    </main>
  );
}
