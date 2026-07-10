"use client";

import { deleteClass } from "../api/deleteClass";


interface Props {
  id: string;
}

export default function DeleteClassButton({ id }: Props) {
  async function handleDelete() {
    const ok = confirm("Delete this class?");

    if (!ok) return;

    try {
      await deleteClass(id);

      alert("class deleted");

      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  }

  return <button onClick={handleDelete}> Delete</button>;
}
