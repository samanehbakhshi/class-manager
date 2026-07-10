"use client";

import { useRouter } from "next/navigation";

export default function EditClassButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button onClick={() => router.push(`/admin/classes/${id}/edit`)}>Edit</button>
  );
}
