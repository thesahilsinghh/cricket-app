"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { playersApi, teamsApi } from "@/lib/api";

interface Player {
  id: string;
  name: string;
  teamId: string;
  role?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  createdAt: string;
  updatedAt: string;
}

interface Team {
  id: string;
  name: string;
}

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [playersRes, teamsRes] = await Promise.all([
        playersApi.getAll(),
        teamsApi.getAll(),
      ]);

      setPlayers(playersRes.data);
      setTeams(teamsRes.data);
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

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this player?")) {
      try {
        await playersApi.delete(id);
        setPlayers(players.filter((player) => player.id !== id));
      } catch (error) {
        console.error("Error deleting player:", error);
        alert("Error deleting player");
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
        <h1>Players</h1>
        <Link href="/players/new" className="btn">
          Add New Player
        </Link>
      </div>

      <div className="grid">
        {players.map((player) => (
          <div key={player.id} className="card">
            <h3>{player.name}</h3>
            <p>
              <strong>Team:</strong> {getTeamName(player.teamId)}
            </p>
            {player.role && (
              <p>
                <strong>Role:</strong> {player.role}
              </p>
            )}
            {player.battingStyle && (
              <p>
                <strong>Batting Style:</strong> {player.battingStyle}
              </p>
            )}
            {player.bowlingStyle && (
              <p>
                <strong>Bowling Style:</strong> {player.bowlingStyle}
              </p>
            )}
            <p>
              <strong>ID:</strong> {player.id}
            </p>
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/players/${player.id}`} className="btn">
                View Details
              </Link>
              <Link href={`/players/${player.id}/edit`} className="btn">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(player.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {players.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <p>
            No players found.{" "}
            <Link href="/players/new">Create your first player</Link>
          </p>
        </div>
      )}
    </div>
  );
}
