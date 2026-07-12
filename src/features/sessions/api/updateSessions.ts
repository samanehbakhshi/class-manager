import { SessionFormValues } from "../validation";

export async function updateSession(
  id: string,
  payload: Partial<SessionFormValues>,
) {
  const response = await fetch(`/api/sessions/${id}`, {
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
