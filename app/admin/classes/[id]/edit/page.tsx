
import ClassForm from "@/src/features/classes/components/ClassForm";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";
import { getTeachers } from "@/src/features/teachers/api/getTeachers";
import { getClassById } from "@/src/features/classes/api/getClassById";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditClassPage({ params }: Props) {
  await requireAdmin();

  const { id } = await params;

  const classData = await getClassById(id);
  const teachers = await getTeachers();

  return <ClassForm defaultValues={classData} teachers={teachers} mode="edit" />;
}
