import { requireAdmin } from "@/src/lib/auth/requireAdmin";
import AttendanceForm from "@/src/features/attendance/components/AttendanceForm";
import { getAttendanceById } from "@/src/features/attendance/api/getAttendanceById";
import { getSessions } from "@/src/features/sessions/api/getSessions";
import { getStudents } from "@/src/features/students/api/getStudents";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditAttendancePage({ params }: Props) {
  await requireAdmin();

  const { id } = await params;

  const attendance = await getAttendanceById(id);

  const sessions = await getSessions();

  const students = await getStudents();

  return (
    <AttendanceForm
      id={id}
      isEdit
      sessions={sessions}
      students={students}
      defaultValues={{
        session_id: attendance.session_id,
        student_id: attendance.student_id,
        status: attendance.status,
        description: attendance.description ?? "",
      }}
    />
  );
}
