
// ===== FilterableTable.jsx =====
import { useState } from "react";
import DataTable from "./DataTable";

export function FilterableTable({ columns, data }) {
  const [query, setQuery] = useState("");

  const filtered = data?.filter((row) =>
    JSON.stringify(row).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="filterable-table">
      <div className="table-controls">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search in table..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
