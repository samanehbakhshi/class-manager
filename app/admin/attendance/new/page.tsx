import AttendanceForm from "@/src/features/attendance/components/AttendanceForm";
import { getSessions } from "@/src/features/sessions/api/getSessions";
import { getStudents } from "@/src/features/students/api/getStudents";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function NewAttendancePage() {
  await requireAdmin();

  const sessions = await getSessions();
  const students = await getStudents();

  return <AttendanceForm sessions={sessions} students={students} />;
}
