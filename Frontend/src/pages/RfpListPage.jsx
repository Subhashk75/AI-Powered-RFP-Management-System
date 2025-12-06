import React, { useEffect, useState } from "react";
import client from "../api/client.jsx";
import RfpSummaryCard from "../components/RfpSummaryCard.jsx";
import { Link } from "react-router-dom";

export default function RfpListPage() {
  const [rfps, setRfps] = useState([]);

  useEffect(() => {
    client.get("/rfps").then((res) => setRfps(res.data));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h2>RFPs</h2>
        <Link className="button" to="/rfps/new">
          + New RFP
        </Link>
      </div>
      <div className="grid">
        {rfps.map((r) => (
          <RfpSummaryCard key={r._id} rfp={r} />
        ))}
      </div>
    </div>
  );
}
