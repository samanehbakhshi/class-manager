"use client";

import { useRouter } from "next/navigation";

export default function EditAttendanceButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button onClick={() => router.push(`/admin/attendance/${id}/edit`)}>Edit</button>
  );
}
