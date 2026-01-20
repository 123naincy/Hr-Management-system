// ===== SortableTable.jsx =====
import { useState } from "react";
import DataTable from "./DataTable";

export function SortableTable({ columns, data }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sorted = sortKey
    ? [...data].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        const modifier = sortOrder === 'asc' ? 1 : -1;
        return aVal > bVal ? modifier : -modifier;
      })
    : data;

  return (
    <div className="sortable-table">
      <div className="table-actions">
        {columns.map((c) => (
          <button 
            key={c.key} 
            onClick={() => handleSort(c.key)}
            className={sortKey === c.key ? 'active' : ''}
          >
            {c.label} {sortKey === c.key && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
        ))}
      </div>
      <DataTable columns={columns} data={sorted} />
    </div>
  );
}