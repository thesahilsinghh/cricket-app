"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { playersApi, teamsApi } from "@/lib/api";

interface Team {
  id: string;
  name: string;
}

export default function NewPlayerPage() {
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    teamId: "",
    role: "batsman",
  });
  const [loading, setLoading] = useState(false);
  const [loadingTeams, setLoadingTeams] = useState(true);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await teamsApi.getAll();
      setTeams(response.data);
    } catch (error) {
      console.error("Error fetching teams:", error);
      alert("Error loading teams");
    } finally {
      setLoadingTeams(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.teamId) {
      alert("Please select a team");
      return;
    }

    setLoading(true);

    try {
      await playersApi.create(formData);
      router.push("/players");
    } catch (error) {
      console.error("Error creating player:", error);
      alert("Error creating player");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loadingTeams) {
    return <div className="container">Loading teams...</div>;
  }

  return (
    <div className="container">
      <h1>Create New Player</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label htmlFor="name">Player Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="teamId">Team *</label>
          <select
            id="teamId"
            name="teamId"
            value={formData.teamId}
            onChange={handleChange}
            required
          >
            <option value="">Select a team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="batsman">Batsman</option>
            <option value="bowler">Bowler</option>
            <option value="allrounder">All-rounder</option>
            <option value="wicketkeeper">Wicketkeeper</option>
          </select>
        </div>

        <div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Creating..." : "Create Player"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => router.push("/players")}
            style={{ backgroundColor: "#6c757d" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
