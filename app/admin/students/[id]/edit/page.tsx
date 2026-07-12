import { getStudentById } from "@/src/features/students/api/getStudentById";
import { getClasses } from "@/src/features/classes/api/getClasses";
import StudentForm from "@/src/features/students/components/StudentForm";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditStudentPage({ params }: Props) {
  await requireAdmin();

  const { id } = await params;

  const student = await getStudentById(id);

  const classes = await getClasses();

  return (
    <StudentForm
      id={id}
      isEdit
      defaultValues={{
        first_name: student.profile.first_name,
        last_name: student.profile.last_name,
        national_code: student.national_code,
        phone: student.phone,
        parent_name: student.parent_name,
        parent_phone: student.parent_phone,
        class_ids: student.student_classes.map((item: any) => item.class_id),
      }}
      classes={classes}
    />
  );
}
