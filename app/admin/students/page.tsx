
import { requireAdmin } from "@/src/lib/auth/requireAdmin";
import { getStudents } from "@/src/features/students/api/getStudents";
import { Student } from "@/src/features/students/types";
import EditStudentButton from "@/src/features/students/components/EditStudentButton";
import DeleteStudentButton from "@/src/features/students/components/DeleteStudentButton";

export default async function StudentsPage(): Promise<Student[]> {
  await requireAdmin();

  const students = await getStudents();

  return (
    <div className="space-y-4 text-black">
      <h1 className="text-2xl font-bold">students</h1>

      {students.length === 0 && <p>هیچ دانش آموزی وجود ندارد.</p>}

      {students.map((student) => (
        <div key={student.profile.id} className="border rounded p-4">
          <h2>
            {student.profile.first_name} {student.profile.last_name}
          </h2>

          <p>National Code: {student.national_code}</p>

          <p>Phone: {student.phone}</p>

          <p>Parent: {student.parent_name}</p>

          <p>Parent Phone: {student.parent_phone}</p>
           <EditStudentButton id={student.profile.id} />
          <DeleteStudentButton id={student.profile.id} /> 
        </div>
      ))}
    </div>
  );
}
