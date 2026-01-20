
// ===== PaginatedTable.jsx =====
import { useState } from "react";
import DataTable from "./DataTable";
import { PAGE_SIZE } from "./table.constants";

export function PaginatedTable({ columns, data }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil((data?.length || 0) / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const paged = data?.slice(start, start + PAGE_SIZE);

  return (
    <div className="paginated-table">
      <DataTable columns={columns} data={paged} />
      <div className="pagination-controls">
        <button 
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>
        <button 
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

