import { StudentFormValues } from "../validation";

export async function updateStudent(id: string, payload: StudentFormValues) {
  const response = await fetch(`/api/students/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error);
  }

  return result;
}
