"use client";

import { deleteAttendance } from "../api/deleteAttendance";



interface Props {
  id: string;
}

export default function DeleteAttendanceButton({ id }: Props) {
  async function handleDelete() {
    const ok = confirm("Delete this attendance?");

    if (!ok) return;

    try {
      await deleteAttendance(id);

      alert("attendance deleted");

      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  }

  return <button onClick={handleDelete}> Delete</button>;
}
