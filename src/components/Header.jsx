const MAX_STREAK = 8;

export default function Header({ sessions }) {
  const streak = Math.min(sessions, MAX_STREAK);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: -0.5,
            color: "var(--text)",
          }}
        >
          FocusFlow
        </h1>
        <p
          style={{
            fontSize: 12,
            color: "var(--muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          stay in the zone.
        </p>
      </div>

      {/* Streak dots */}
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {Array.from({ length: MAX_STREAK }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: i < streak ? "var(--accent)" : "var(--border)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>
    </header>
  );
}
