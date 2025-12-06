import React from "react";

export default function VendorSelector({ vendors, selectedIds, onChange }) {
  function toggle(id) {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((v) => v !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  }

  return (
    <div className="vendor-selector">
      <h4>Select vendors</h4>
      {vendors.map((v) => (
        <label key={v._id} className="vendor-option">
          <input
            type="checkbox"
            checked={selectedIds.includes(v._id)}
            onChange={() => toggle(v._id)}
          />
          {v.name} ({v.email})
        </label>
      ))}
    </div>
  );
}
