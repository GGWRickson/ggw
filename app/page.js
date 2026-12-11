export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b12",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px 24px"
    }}>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "1100px",
        margin: "auto"
      }}>
        <h1 style={{ color: "#8b7cff" }}>GGW.</h1>
        <span style={{ color: "#aaa" }}>GLOBAL GAMING WORLD</span>
      </nav>

      <section style={{
        maxWidth: "900px",
        margin: "130px auto",
        textAlign: "center"
      }}>
        <p style={{ color: "#8b7cff", letterSpacing: "4px" }}>
          ONE WORLD. ALL GAMERS. ALL GAMES.
        </p>

        <h2 style={{
          fontSize: "clamp(42px, 8vw, 76px)",
          lineHeight: 1.1
        }}>
          YOUR GAMING WORLD STARTS HERE.
        </h2>

        <p style={{
          color: "#a1a1aa",
          fontSize: "18px",
          lineHeight: 1.7
        }}>
          One identity. Every game. A community without limits.
          Meet gamers, share your world and build your reputation.
        </p>

        <button style={{
          background: "#7965ff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "16px 30px",
          fontSize: "16px",
          marginTop: "24px"
        }}>
          COMING SOON
        </button>
      </section>
    </main>
  );
}
