"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { venuesApi } from "@/lib/api";

export default function NewVenuePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    country: "",
    capacity: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        capacity: formData.capacity ? parseInt(formData.capacity) : undefined,
      };
      await venuesApi.create(submitData);
      router.push("/venues");
    } catch (error) {
      console.error("Error creating venue:", error);
      alert("Error creating venue");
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
      <h1>Create New Venue</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label htmlFor="name">Venue Name *</label>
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
          <label htmlFor="city">City</label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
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
          <label htmlFor="capacity">Capacity</label>
          <input
            type="number"
            id="capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
          />
        </div>

        <div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Creating..." : "Create Venue"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => router.push("/venues")}
            style={{ backgroundColor: "#6c757d" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
