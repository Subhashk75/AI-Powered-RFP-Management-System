import React from "react";

export default function ProposalTable({ proposals, showScores }) {
  return (
    <table className="proposal-table">
      <thead>
        <tr>
          <th>Vendor</th>
          <th>Total Price</th>
          <th>Delivery</th>
          <th>Payment</th>
          <th>Warranty</th>
          {showScores && <th>Overall Score</th>}
        </tr>
      </thead>
      <tbody>
        {proposals.map((p) => (
          <tr key={p._id}>
            <td>{p.vendorId?.name}</td>
            <td>
              {p.totalPrice ?? "N/A"} {p.currency}
            </td>
            <td>{p.deliveryTimeline}</td>
            <td>{p.paymentTerms}</td>
            <td>{p.warranty}</td>
            {showScores && <td>{p.aiScores?.overallScore ?? "-"}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
