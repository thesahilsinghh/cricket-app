"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { matchesApi, teamsApi, venuesApi } from "@/lib/api";

interface Team {
  id: string;
  name: string;
}

interface Venue {
  id: string;
  name: string;
}

export default function NewMatchPage() {
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [formData, setFormData] = useState({
    team1Id: "",
    team2Id: "",
    venueId: "",
    totalOvers: "3",
  });
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [teamsRes, venuesRes] = await Promise.all([
        teamsApi.getAll(),
        venuesApi.getAll(),
      ]);
      setTeams(teamsRes.data);
      setVenues(venuesRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Error loading data");
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.team1Id || !formData.team2Id || !formData.venueId) {
      alert("Please fill in all required fields");
      return;
    }

    if (formData.team1Id === formData.team2Id) {
      alert("Please select different teams");
      return;
    }

    setLoading(true);

    try {
      const submitData = {
        ...formData,
        totalOvers: parseInt(formData.totalOvers),
      };
      const response = await matchesApi.create(submitData);
      router.push(`/matches/${response.data.id}`);
    } catch (error) {
      console.error("Error creating match:", error);
      alert("Error creating match");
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

  if (loadingData) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1>Create New Match</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label htmlFor="team1Id">Team A *</label>
          <select
            id="team1Id"
            name="team1Id"
            value={formData.team1Id}
            onChange={handleChange}
            required
          >
            <option value="">Select Team A</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="team2Id">Team B *</label>
          <select
            id="team2Id"
            name="team2Id"
            value={formData.team2Id}
            onChange={handleChange}
            required
          >
            <option value="">Select Team B</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="venueId">Venue *</label>
          <select
            id="venueId"
            name="venueId"
            value={formData.venueId}
            onChange={handleChange}
            required
          >
            <option value="">Select Venue</option>
            {venues.map((venue) => (
              <option key={venue.id} value={venue.id}>
                {venue.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="totalOvers">Number of Overs *</label>
          <input
            type="number"
            id="totalOvers"
            name="totalOvers"
            value={formData.totalOvers}
            onChange={handleChange}
            min="1"
            max="50"
            required
          />
        </div>

        <div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Creating..." : "Start Match"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => router.push("/matches")}
            style={{ backgroundColor: "#6c757d" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
