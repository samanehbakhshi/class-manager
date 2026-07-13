export async function deleteAttendance(id: string) {
  const response = await fetch(`/api/attendance/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error);
  }

  return result;
}
