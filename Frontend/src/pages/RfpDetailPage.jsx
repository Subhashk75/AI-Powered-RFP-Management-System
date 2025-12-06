import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../api/client";
import VendorSelector from "../components/VendorSelector.jsx";
import ProposalTable from "../components/ProposalTable.jsx";

export default function RfpDetailPage() {
  const { id } = useParams();
  const [rfp, setRfp] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [selectedVendorIds, setSelectedVendorIds] = useState([]);
  const [sending, setSending] = useState(false);
  const [proposals, setProposals] = useState([]);

  async function loadRfp() {
    const res = await client.get(`/rfps/${id}`);
    setRfp(res.data);
  }

  async function loadVendors() {
    const res = await client.get("/vendors");
    setVendors(res.data);
  }

  async function loadProposals() {
    const res = await client.get("/proposals", { params: { rfpId: id } });
    setProposals(res.data);
  }

  useEffect(() => {
    loadRfp();
    loadVendors();
    loadProposals();
  }, [id]);

  async function handleSend() {
    if (!selectedVendorIds.length) return;
    setSending(true);
    try {
      await client.post(`/rfps/${id}/send`, { vendorIds: selectedVendorIds });
      await loadRfp();
      alert("RFP sent to selected vendors.");
    } catch (err) {
      console.error(err);
      alert("Failed to send RFP.");
    } finally {
      setSending(false);
    }
  }

  if (!rfp) return <div>Loading...</div>;

  return (
    <div>
      <h2>{rfp.title}</h2>
      <p>{rfp.description}</p>
      <p>
        Budget: {rfp.budget ?? "N/A"} {rfp.currency}
      </p>
      <p>Delivery: {rfp.deliveryTimeline}</p>
      <p>Payment: {rfp.paymentTerms}</p>
      <p>Warranty: {rfp.warranty}</p>

      <h3>Items</h3>
      <ul>
        {rfp.items.map((i, idx) => (
          <li key={idx}>
            {i.name} – qty {i.quantity ?? "N/A"} – {i.specs}
          </li>
        ))}
      </ul>

      <section className="card">
        <VendorSelector
          vendors={vendors}
          selectedIds={selectedVendorIds}
          onChange={setSelectedVendorIds}
        />
        <button onClick={handleSend} disabled={sending}>
          {sending ? "Sending..." : "Send RFP via Email"}
        </button>
      </section>

      <section>
        <h3>Proposals</h3>
        <ProposalTable proposals={proposals} showScores={true} />
        <Link className="button" to={`/rfps/${id}/compare`}>
          Compare with AI
        </Link> 
      </section>
    </div>
  );
}
