// ===== DateRangePicker.jsx =====
export function DateRangePicker({ from, to, onChange }) {
  return (
    <div className="date-range">
      <div className="date-input-group">
        <label>From</label>
        <input
          type="date"
          value={from}
          onChange={(e) => onChange({ from: e.target.value, to })}
        />
      </div>
      <div className="date-input-group">
        <label>To</label>
        <input
          type="date"
          value={to}
          onChange={(e) => onChange({ from, to: e.target.value })}
        />
      </div>
    </div>
  );
}