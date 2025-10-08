"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { matchesApi, teamsApi, venuesApi } from "@/lib/api";

interface Match {
  id: string;
  team1Id: string;
  team2Id: string;
  venueId: string;
  totalOvers: number;
  status: string;
  isLive: boolean;
  team1Score?: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };
  team2Score?: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };
  winner?: string;
  createdAt: string;
  updatedAt: string;
}

interface Team {
  id: string;
  name: string;
}

interface Venue {
  id: string;
  name: string;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matchesRes, teamsRes, venuesRes] = await Promise.all([
        matchesApi.getAll(),
        teamsApi.getAll(),
        venuesApi.getAll(),
      ]);
      console.log(matchesRes.data);
      setMatches(matchesRes.data);
      setTeams(teamsRes.data);
      setVenues(venuesRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId: string) => {
    const team = teams.find((t) => t.id === teamId);
    return team ? team.name : "Unknown Team";
  };

  const getVenueName = (venueId: string) => {
    const venue = venues.find((v) => v.id === venueId);
    return venue ? venue.name : "Unknown Venue";
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this match?")) {
      try {
        await matchesApi.delete(id);
        setMatches(matches.filter((match) => match.id !== id));
      } catch (error) {
        console.error("Error deleting match:", error);
        alert("Error deleting match");
      }
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <h1>Matches</h1>
        <Link href="/matches/new" className="btn">
          Add New Match
        </Link>
      </div>

      <div className="grid">
        {matches.map((match) => (
          <div key={match.id} className="card">
            <h3>
              {getTeamName(match.team1Id)} vs {getTeamName(match.team2Id)}
            </h3>
            <p>
              <strong>Venue:</strong> {getVenueName(match.venueId)}
            </p>
            <p>
              <strong>Overs:</strong> {match.totalOvers}
            </p>
            {match.team1Score && match.team2Score && (
              <div
                style={{
                  margin: "1rem 0",
                  padding: "0.5rem",
                  backgroundColor: "#f5f5f5",
                  borderRadius: "4px",
                }}
              >
                <p style={{ margin: "0.25rem 0" }}>
                  {getTeamName(match.team1Id)}: {match.team1Score.runs}/
                  {match.team1Score.wickets} ({match.team1Score.overs}.
                  {match.team1Score.balls})
                </p>
                <p style={{ margin: "0.25rem 0" }}>
                  {getTeamName(match.team2Id)}: {match.team2Score.runs}/
                  {match.team2Score.wickets} ({match.team2Score.overs}.
                  {match.team2Score.balls})
                </p>
              </div>
            )}
            <p>
              <strong>Status:</strong>
              <span className={`match-status ${match.status}`}>
                {match.status.toUpperCase()}
              </span>
            </p>
            {match.status === "completed" && match.winner && (
              <p style={{ color: "#28a745", fontWeight: "bold" }}>
                🏆 Winner: {getTeamName(match.winner)}
              </p>
            )}
            <p>
              <strong>ID:</strong> {match.id}
            </p>
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/matches/${match.id}`} className="btn">
                {match.status === "scheduled"
                  ? "Start Match"
                  : match.status === "live"
                  ? "Live Control"
                  : "View Match"}
              </Link>
              <button
                onClick={() => handleDelete(match.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <p>
            No matches found.{" "}
            <Link href="/matches/new">Create your first match</Link>
          </p>
        </div>
      )}
    </div>
  );
}
