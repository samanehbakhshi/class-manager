import { UserFormValues } from "../validation";

export async function createUser(
  payload: Partial<UserFormValues>
) {
  const response = await fetch(`/api/users/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error);
  }

  return result.user;
}
