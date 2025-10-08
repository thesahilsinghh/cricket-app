"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { teamsApi } from "@/lib/api";

interface Team {
  id: string;
  name: string;
  country?: string;
  logo?: string;
}

export default function EditTeamPage() {
  const params = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState<Team>({
    id: "",
    name: "",
    country: "",
    logo: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchTeam(params.id as string);
    }
  }, [params.id]);

  const fetchTeam = async (id: string) => {
    try {
      const response = await teamsApi.getById(id);
      setFormData(response.data);
    } catch (error) {
      console.error("Error fetching team:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await teamsApi.update(formData.id, formData);
      router.push(`/teams/${formData.id}`);
    } catch (error) {
      console.error("Error updating team:", error);
      alert("Error updating team");
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1>Edit Team</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label htmlFor="name">Team Name *</label>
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
          <label htmlFor="country">Country</label>
          <input
            type="text"
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="logo">Logo URL</label>
          <input
            type="url"
            id="logo"
            name="logo"
            value={formData.logo}
            onChange={handleChange}
          />
        </div>

        <div>
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => router.push(`/teams/${formData.id}`)}
            style={{ backgroundColor: "#6c757d" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
