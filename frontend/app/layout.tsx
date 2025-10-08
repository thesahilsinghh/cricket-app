import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav
          style={{
            backgroundColor: "#1a1a1a",
            padding: "1rem",
            marginBottom: "2rem",
            borderBottom: "2px solid #333",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              gap: "2rem",
              alignItems: "center",
            }}
          >
            <Link
              href="/"
              style={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "1.5rem",
                fontWeight: "bold",
              }}
            >
              Cricket Scoreboard
            </Link>
            <div style={{ display: "flex", gap: "1rem" }}>
              <Link
                href="/teams"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Teams
              </Link>
              <Link
                href="/players"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Players
              </Link>
              <Link
                href="/venues"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Venues
              </Link>
              <Link
                href="/series"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Series
              </Link>
              <Link
                href="/matches"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Matches
              </Link>
            </div>
          </div>
        </nav>
        <main
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
