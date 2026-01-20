import { useState } from "react";
import { requestAttendanceCorrection } from "../../services/attendance.service";

export default function AttendanceCorrectionRequest() {
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await requestAttendanceCorrection({ date, reason });
    setSubmitted(true);
  };

  return (
    <div className="card">
      <h3>Attendance Correction</h3>

      {submitted ? (
        <p>Request submitted.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <textarea
            placeholder="Reason"
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <button type="submit">Submit Request</button>
        </form>
      )}
    </div>
  );
}
