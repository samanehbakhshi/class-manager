export async function deleteSession(id: string) {
  const response = await fetch(`/api/sessions/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const text = await response.text();
    console.error(text);
    throw new Error("Delete failed");
  }

  return await response.json();
}
