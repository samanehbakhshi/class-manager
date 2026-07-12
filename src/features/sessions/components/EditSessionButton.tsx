"use client";

import { useRouter } from "next/navigation";

export default function EditSessionButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button onClick={() => router.push(`/admin/sessions/${id}/edit`)}>Edit</button>
  );
}
