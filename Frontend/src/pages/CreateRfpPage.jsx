import React, { useState } from "react";
import ChatRfpInput from "../components/ChatRfpInput.jsx";
import RfpSummaryCard from "../components/RfpSummaryCard.jsx";

export default function CreateRfpPage() {
  const [rfp, setRfp] = useState(null);

  return (
    <div>
      <h2>Create RFP (AI-powered)</h2>
      <ChatRfpInput onRfpCreated={setRfp} />
      {rfp && (
        <>
          <h3>Generated RFP</h3>
          <RfpSummaryCard rfp={rfp} />
          <pre className="json-preview">
            {JSON.stringify(rfp, null, 2)}
          </pre>
        </>   
      )}
    </div>
  );
}
