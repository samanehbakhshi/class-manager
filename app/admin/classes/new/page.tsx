import { getTeachers } from "@/src/features/teachers/api/getTeachers";
import ClassForm from "@/src/features/classes/components/ClassForm";

export default async function NewClassPage() {
  const teachers = await getTeachers();

  return <ClassForm teachers={teachers} />;
}
