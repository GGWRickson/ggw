"use client";

export default function Register() {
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

        <p style={{
          color: "#999",
          textAlign: "center",
          marginBottom: "28px"
        }}>
          One world. All gamers. All games.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Registration will be connected to Supabase next!");
        }}>
          <label>Username</label>
          <input required minLength="3" maxLength="20"
            placeholder="Choose your GGW username"
            style={inputStyle} />

          <label>Display name</label>
          <input required placeholder="How gamers see you"
            style={inputStyle} />

          <label>Email</label>
          <input required type="email"
            placeholder="you@example.com"
            style={inputStyle} />

          <label>Password</label>
          <input required type="password" minLength="8"
            placeholder="At least 8 characters"
            style={inputStyle} />

          <button type="submit" style={{
            width: "100%",
            marginTop: "24px",
            padding: "15px",
            background: "#7965ff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold"
          }}>
            CREATE ACCOUNT
          </button>
        </form>

        <p style={{
          textAlign: "center",
          color: "#888",
          fontSize: "13px",
          marginTop: "24px"
        }}>
          Already part of GGW? Sign in soon.
        </p>
      </section>
    </main>
  );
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
