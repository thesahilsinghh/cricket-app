"use client";

export default function Home() {
  return (
    <div className="container">
      <h1 style={{ textAlign: "center", marginBottom: "2rem", color: "#333" }}>
        Welcome to Cricket Scoreboard
      </h1>
      <div className="grid">
        <div className="card">
          <h2>Teams</h2>
          <p>Manage cricket teams and their information.</p>
          <a href="/teams" className="btn">
            View Teams
          </a>
        </div>
        <div className="card">
          <h2>Players</h2>
          <p>Add and manage players for each team.</p>
          <a href="/players" className="btn">
            View Players
          </a>
        </div>
        <div className="card">
          <h2>Venues</h2>
          <p>Manage cricket venues and stadiums.</p>
          <a href="/venues" className="btn">
            View Venues
          </a>
        </div>
        <div className="card">
          <h2>Series</h2>
          <p>Create and manage cricket series.</p>
          <a href="/series" className="btn">
            View Series
          </a>
        </div>
        <div className="card">
          <h2>Matches</h2>
          <p>Schedule and manage cricket matches.</p>
          <a href="/matches" className="btn">
            View Matches
          </a>
        </div>
      </div>
    </div>
  );
}
