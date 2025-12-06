import React, { useState } from "react";
import client from "../api/client";

export default function ChatRfpInput({ onRfpCreated }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await client.post("/rfps/from-text", { text });
      onRfpCreated(res.data);
      setText("");
    } catch (err) {
      console.error(err);
      setError("Failed to create RFP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="chat-rfp-form" onSubmit={handleSubmit}>
      <textarea
        rows={5}
        placeholder="Describe what you want to procure in natural language..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? "Generating RFP..." : "Generate RFP"}
      </button>
    </form>
  );
}
