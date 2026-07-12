import { getClasses } from "@/src/features/classes/api/getClasses";
import StudentForm from "@/src/features/students/components/StudentForm";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function NewSessionPage() {
    await requireAdmin();

  const classes = await getClasses();

  return <StudentForm classes={classes} />;
}
