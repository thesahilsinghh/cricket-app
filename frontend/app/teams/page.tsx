"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { teamsApi } from "@/lib/api";

interface Team {
  id: string;
  name: string;
  country?: string;
  logo?: string;
  createdAt: string;
  updatedAt: string;
}

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await teamsApi.getAll();
      setTeams(response.data);
    } catch (error) {
      console.error("Error fetching teams:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this team?")) {
      try {
        await teamsApi.delete(id);
        setTeams(teams.filter((team) => team.id !== id));
      } catch (error) {
        console.error("Error deleting team:", error);
        alert("Error deleting team");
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
        <h1>Teams</h1>
        <Link href="/teams/new" className="btn">
          Add New Team
        </Link>
      </div>

      <div className="grid">
        {teams.map((team) => (
          <div key={team.id} className="card">
            <h3>{team.name}</h3>
            {team.country && (
              <p>
                <strong>Country:</strong> {team.country}
              </p>
            )}
            <p>
              <strong>ID:</strong> {team.id}
            </p>
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/teams/${team.id}`} className="btn">
                View Details
              </Link>
              <Link href={`/teams/${team.id}/edit`} className="btn">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(team.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {teams.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <p>
            No teams found.{" "}
            <Link href="/teams/new">Create your first team</Link>
          </p>
        </div>
      )}
    </div>
  );
}
