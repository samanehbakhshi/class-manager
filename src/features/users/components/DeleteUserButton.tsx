"use client";
import { deleteUser } from "../api/deleteUser";

interface Props {
  id: string;
}

export default function DeleteUserButton({ id }: Props) {
  async function handleDelete() {
    const ok = confirm("Delete this user?");

    if (!ok) return;

    try {
      await deleteUser(id);

      alert("User deleted");

      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  }

  return <button onClick={handleDelete}> Delete</button>;
}
