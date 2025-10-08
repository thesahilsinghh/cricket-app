"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { teamsApi } from "@/lib/api";

export default function NewTeamPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    logo: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await teamsApi.create(formData);
      router.push("/teams");
    } catch (error) {
      console.error("Error creating team:", error);
      alert("Error creating team");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container">
      <h1>Create New Team</h1>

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
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Creating..." : "Create Team"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => router.push("/teams")}
            style={{ backgroundColor: "#6c757d" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
