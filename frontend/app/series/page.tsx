"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { seriesApi } from "@/lib/api";

interface Series {
  id: string;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export default function SeriesPage() {
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSeries();
  }, []);

  const fetchSeries = async () => {
    try {
      const response = await seriesApi.getAll();
      setSeries(response.data);
    } catch (error) {
      console.error("Error fetching series:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this series?")) {
      try {
        await seriesApi.delete(id);
        setSeries(series.filter((s) => s.id !== id));
      } catch (error) {
        console.error("Error deleting series:", error);
        alert("Error deleting series");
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
        <h1>Series</h1>
        <Link href="/series/new" className="btn">
          Add New Series
        </Link>
      </div>

      <div className="grid">
        {series.map((s) => (
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            {s.description && (
              <p>
                <strong>Description:</strong> {s.description}
              </p>
            )}
            {s.startDate && (
              <p>
                <strong>Start Date:</strong>{" "}
                {new Date(s.startDate).toLocaleDateString()}
              </p>
            )}
            {s.endDate && (
              <p>
                <strong>End Date:</strong>{" "}
                {new Date(s.endDate).toLocaleDateString()}
              </p>
            )}
            <p>
              <strong>ID:</strong> {s.id}
            </p>
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/series/${s.id}`} className="btn">
                View Details
              </Link>
              <Link href={`/series/${s.id}/edit`} className="btn">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(s.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {series.length === 0 && (
        <div className="card" style={{ textAlign: "center" }}>
          <p>
            No series found.{" "}
            <Link href="/series/new">Create your first series</Link>
          </p>
        </div>
      )}
    </div>
  );
}
