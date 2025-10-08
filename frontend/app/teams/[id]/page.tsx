"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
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

export default function TeamDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchTeam(params.id as string);
    }
  }, [params.id]);

  const fetchTeam = async (id: string) => {
    try {
      const response = await teamsApi.getById(id);
      setTeam(response.data);
    } catch (error) {
      console.error("Error fetching team:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this team?")) {
      try {
        await teamsApi.delete(team!.id);
        router.push("/teams");
      } catch (error) {
        console.error("Error deleting team:", error);
        alert("Error deleting team");
      }
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!team) {
    return <div className="container">Team not found</div>;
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
        <h1>{team.name}</h1>
        <div>
          <Link href={`/teams/${team.id}/edit`} className="btn">
            Edit Team
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete Team
          </button>
        </div>
      </div>

      <div className="card">
        <h2>Team Information</h2>
        <p>
          <strong>ID:</strong> {team.id}
        </p>
        <p>
          <strong>Name:</strong> {team.name}
        </p>
        {team.country && (
          <p>
            <strong>Country:</strong> {team.country}
          </p>
        )}
        {team.logo && (
          <div>
            <strong>Logo:</strong>
            <img
              src={team.logo}
              alt={team.name}
              style={{ maxWidth: "200px", marginLeft: "1rem" }}
            />
          </div>
        )}
        <p>
          <strong>Created:</strong>{" "}
          {new Date(team.createdAt).toLocaleDateString()}
        </p>
        <p>
          <strong>Updated:</strong>{" "}
          {new Date(team.updatedAt).toLocaleDateString()}
        </p>
      </div>

      <div className="card">
        <h2>Players</h2>
        <Link href={`/players?teamId=${team.id}`} className="btn">
          View Players
        </Link>
        <Link href={`/players/new?teamId=${team.id}`} className="btn">
          Add Player
        </Link>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <Link href="/teams" className="btn">
          Back to Teams
        </Link>
      </div>
    </div>
  );
}
