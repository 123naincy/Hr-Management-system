import { useState } from "react";
import { markAttendance } from "../../services/attendance.service";

export default function MarkAttendanceForm() {
  const [loading, setLoading] = useState(false);

  const handleMark = async () => {
    setLoading(true);
    try {
      await markAttendance();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleMark} disabled={loading}>
      {loading ? "Marking..." : "Mark Attendance"}
    </button>
  );
}
