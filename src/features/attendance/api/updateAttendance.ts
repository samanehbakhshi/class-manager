import { AttendanceFormValues } from "../validation";

export async function updateAttendance(
  id: string,
  payload: AttendanceFormValues,
) {
  const response = await fetch(`/api/attendance/${id}`, {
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
