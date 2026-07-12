export async function deleteStudent(id: string) {
  const response = await fetch(`/api/students/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error);
  }

  return result;
}
