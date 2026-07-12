"use client";

import { useRouter } from "next/navigation";
import { deleteStudent } from "../api/deleteStudent";

interface Props {
  id: string;
}

export default function DeleteStudentButton({ id }: Props) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = confirm("آیا از حذف دانش‌آموز مطمئن هستید؟");

    if (!confirmed) return;

    try {
      await deleteStudent(id);

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  return <button onClick={handleDelete}>Delete</button>;
}
