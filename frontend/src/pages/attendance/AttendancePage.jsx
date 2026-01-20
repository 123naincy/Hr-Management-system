import { useEffect, useState } from "react";
import { getMyAttendance } from "../../services/attendance.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import MarkAttendanceForm from "./MarkAttendanceForm";
import AttendanceHistoryTable from "./AttendanceHistoryTable";
import AttendanceCorrectionRequest from "./AttendanceCorrectionRequest";

export default function AttendancePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyAttendance()
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!data) return <EmptyState />;

  return (
    <div className="page-container">
      <h1>My Attendance</h1>

      <MarkAttendanceForm />

      <AttendanceHistoryTable records={data.history} />

      <AttendanceCorrectionRequest />
    </div>
  );
}
