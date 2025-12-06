import React, { useEffect, useState } from "react";
import client from "../api/client";

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });

  async function load() {
    const res = await client.get("/vendors");
    setVendors(res.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await client.post("/vendors", form);
    setForm({ name: "", email: "" });
    load();
  }

  return (
    <div>
      <h2>Vendors</h2>
      <form className="vendor-form" onSubmit={handleSubmit}>
        <input
          placeholder="Vendor name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          placeholder="Vendor email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <button type="submit">Add vendor</button>
      </form>
      <ul className="vendor-list">
        {vendors.map((v) => (
          <li key={v._id}>
            {v.name} – {v.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
