"use client";

import { useRouter } from "next/navigation";

export default function EditStudentButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button onClick={() => router.push(`/admin/students/${id}/edit`)}>Edit</button>
  );
}
