import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import ProposalTable from "../components/ProposalTable.jsx";

export default function CompareProposalsPage() {
  const { id } = useParams();
  const [rfp, setRfp] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadCompare() {
    setLoading(true);
    try {
      const res = await client.get(`/rfps/${id}/compare`);
      setRfp(res.data.rfp);
      setProposals(res.data.proposals);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCompare();
  }, [id]);

  if (loading || !rfp) return <div>Loading comparison...</div>;

  return (
    <div>
      <h2>Comparison for: {rfp.title}</h2>
      <ProposalTable proposals={proposals} showScores={true} />
      <div className="explanations">
        {proposals.map(
          (p) =>
            p.aiScores && (
              <div key={p._id} className="card">
                <h4>{p.vendorId?.name}</h4>
                <p>Overall score: {p.aiScores.overallScore}</p>
                <p>{p.aiScores.explanation}</p>
              </div>
            )
        )}
      </div>
    </div>
  );
}
