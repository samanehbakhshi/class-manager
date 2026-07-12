"use client";
import { deleteSession } from "../api/deleteSession";
import { deleteUser } from "../api/deleteUser";

interface Props {
  id: string;
}

export default function DeleteSessionButton({ id }: Props) {
  async function handleDelete() {
    const ok = confirm("Delete this session?");

    if (!ok) return;

    try {
      await deleteSession(id);

      alert("Session deleted");

      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  }

  return <button onClick={handleDelete}> Delete</button>;
}
