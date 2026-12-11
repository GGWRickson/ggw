"use client";

import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function Register() {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
      setError("Username must be 3–20 characters: letters, numbers or underscores.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          display_name: displayName
        }
      }
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      setMessage("Welcome to GGW! Your account has been created.");
    } else {
      setMessage("Account created! Check your email for a confirmation link.");
    }
  }

  const inputStyle = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginTop: "8px",
    marginBottom: "20px",
    background: "#080b12",
    border: "1px solid #303647",
    borderRadius: "8px",
    color: "white"
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b12",
      color: "white",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px"
    }}>
      <section style={{
        width: "100%",
        maxWidth: "420px",
        background: "#111521",
        padding: "32px",
        borderRadius: "16px",
        border: "1px solid #252b3a"
      }}>
        <h1 style={{ color: "#8b7cff", textAlign: "center" }}>
          GGW.
        </h1>

        <h2 style={{ textAlign: "center" }}>
          Create your identity
        </h2>

        <p style={{ color: "#999", textAlign: "center" }}>
          One world. All gamers. All games.
        </p>

        <form onSubmit={handleRegister}>
          <label>Username</label>
          <input required minLength={3} maxLength={20}
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Your unique GGW username"
            style={inputStyle}
          />

          <label>Display name</label>
          <input required
            value={displayName}
            onChange={e => setDisplayName(e.target.value)}
            placeholder="Your display name"
            style={inputStyle}
          />

          <label>Email</label>
          <input required type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={inputStyle}
          />

          <label>Password</label>
          <input required type="password" minLength={8}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            style={inputStyle}
          />

          {error && (
            <p style={{ color: "#ff7777" }}>{error}</p>
          )}

          {message && (
            <p style={{ color: "#8b7cff" }}>{message}</p>
          )}

          <button disabled={loading} type="submit" style={{
            width: "100%",
            marginTop: "12px",
            padding: "15px",
            background: "#7965ff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
          </button>
        </form>
      </section>
    </main>
  );
}
