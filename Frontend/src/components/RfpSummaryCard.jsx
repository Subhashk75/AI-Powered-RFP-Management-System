import React from "react";
import { Link } from "react-router-dom";

export default function RfpSummaryCard({ rfp }) {
  return (
    <div className="card">
      <h3>{rfp.title}</h3>
      <p>{rfp.description?.slice(0, 120)}...</p>
      <p>
        Budget: {rfp.budget ?? "N/A"} {rfp.currency}
      </p>
      <p>Status: {rfp.status}</p>
      <Link to={`/rfps/${rfp._id}`}>View details</Link>
    </div>
  );
}
