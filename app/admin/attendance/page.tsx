
import { getAttendances } from "@/src/features/attendance/api/getAttendance";
import DeleteAttendanceButton from "@/src/features/attendance/components/DeleteAttendanceButton";
import EditAttendanceButton from "@/src/features/attendance/components/EditAttendanceButton";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function AttendancePage() {
  await requireAdmin();

  const attendances = await getAttendances();

  return (
    <div className="space-y-4 text-black">
      <h1 className="text-2xl font-bold">Attendance</h1>

      {attendances.length === 0 && <p>هیچ حضور و غیابی ثبت نشده است.</p>}

      {attendances.map((attendance) => (
        <div key={attendance.id} className="border rounded p-4">
          <p>
            Student: {attendance.student.profile.first_name}{" "}
            {attendance.student.profile.last_name}
          </p>

          <p>Class: {attendance.session.class.name}</p>

          <p>Session: {attendance.session.session_number}</p>

          <p>Status: {attendance.status}</p>

          <p>Description: {attendance.description}</p>

          <EditAttendanceButton id={attendance.id} />

          <DeleteAttendanceButton id={attendance.id} />
        </div>
      ))}
    </div>
  );
}
