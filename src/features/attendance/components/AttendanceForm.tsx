"use client";

import { useForm } from "react-hook-form";
import { AttendanceFormValues } from "../validation";
import { createAttendance } from "../api/createAttendance";
import { updateAttendance } from "../api/updateAttendance";
import { useRouter } from "next/navigation";

interface Session {
  id: string;
  session_number: number;
}

interface Student {
  id: string;
  profile: {
    first_name: string;
    last_name: string;
  };
}

interface Props {
  id?: string;

  isEdit?: boolean;

  defaultValues?: AttendanceFormValues;
  sessions: Session[];
  students: Student[];
}

export default function AttendanceForm({ sessions, students ,defaultValues, isEdit, id}: Props) {
  const { register, handleSubmit } = useForm<AttendanceFormValues>({
    defaultValues,
  }
  );
const router = useRouter()
  async function onSubmit(values: AttendanceFormValues) {
    try {
      
        if (isEdit && id) {
          await updateAttendance(id, values);
        } else {
          await createAttendance(values);
        }

      alert("Attendance created successfully");
    } catch (error) {
      console.error(error);
    }
       router.push("/admin/attendance");
       router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg text-black">
      <select {...register("session_id")} className="border p-2 w-full">
        <option value="">Select Session</option>

        {sessions.map((session) => (
          <option key={session.id} value={session.id}>
            Session {session.session_number}
          </option>
        ))}
      </select>

      <select {...register("student_id")} className="border p-2 w-full">
        <option value="">Select Student</option>

        {students.map((student) => (
          <option key={student.id} value={student.profile.id}>
            {student.profile.first_name} {student.profile.last_name}
          </option>
        ))}
      </select>

      <select {...register("status")} className="border p-2 w-full">
        <option value="">Select Status</option>
        <option value="present">Present</option>
        <option value="absent">Absent</option>
        <option value="late">Late</option>
        <option value="excused">Excused</option>
      </select>

      <textarea
        {...register("description")}
        placeholder="Description"
        className="border p-2 w-full"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save Attendance
      </button>
    </form>
  );
}
