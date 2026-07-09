"use client";

import { useRouter } from "next/navigation";

export default function EditUserButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button onClick={() => router.push(`/admin/users/${id}/edit`)}>Edit</button>
  );
}
