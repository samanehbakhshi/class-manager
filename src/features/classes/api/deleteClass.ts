export async function deleteClass(id: string) {
  const response = await fetch(`/api/classes/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const text = await response.text();
    console.error(text);
    throw new Error("Delete failed");
  }

  return await response.json();
}
