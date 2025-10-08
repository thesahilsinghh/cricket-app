"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { venuesApi } from "@/lib/api";

interface Venue {
  id: string;
  name: string;
  city?: string;
  country?: string;
  capacity?: number;
  createdAt: string;
  updatedAt: string;
}

export default function VenuesPage() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVenues();
  }, []);

  const fetchVenues = async () => {
    try {
      const response = await venuesApi.getAll();
      setVenues(response.data);
    } catch (error) {
      console.error("Error fetching venues:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this venue?")) {
      try {
        await venuesApi.delete(id);
        setVenues(venues.filter((venue) => venue.id !== id));
      } catch (error) {
        console.error("Error deleting venue:", error);
        alert("Error deleting venue");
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
        <h1>Venues</h1>
        <Link href="/venues/new" className="btn">
          Add New Venue
        </Link>
      </div>

      <div className="grid">
        {venues.map((venue) => (
          <div key={venue.id} className="card">
            <h3>{venue.name}</h3>
            {venue.city && (
              <p>
                <strong>City:</strong> {venue.city}
              </p>
            )}
            {venue.country && (
              <p>
                <strong>Country:</strong> {venue.country}
              </p>
            )}
            {venue.capacity && (
              <p>
                <strong>Capacity:</strong> {venue.capacity.toLocaleString()}
              </p>
            )}
            <p>
              <strong>ID:</strong> {venue.id}
            </p>
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/venues/${venue.id}`} className="btn">
                View Details
              </Link>
              <Link href={`/venues/${venue.id}/edit`} className="btn">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(venue.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {venues.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <p>
            No venues found.{" "}
            <Link href="/venues/new">Create your first venue</Link>
          </p>
        </div>
      )}
    </div>
  );
}
