"use client";

import { useState } from "react";
import { createSession } from "../api/createSession";
import { useRouter } from "next/navigation";
import { SessionFormValues } from "../validation";
import { updateSession } from "../api/updateSessions";

interface Props {
  classes: {
    id: string;
    name: string;
  }[];
  defaultValues?: SessionFormValues;
  isEdit?: boolean;
}

export default function SessionForm({ classes, defaultValues, isEdit }: Props) {
  const router = useRouter();

  const [values, setValues] = useState({
    class_id: defaultValues?.class_id ?? "",
    session_date: defaultValues?.session_date ?? "",
    start_time: defaultValues?.start_time ?? "",
    end_time: defaultValues?.end_time ?? "",
    status: defaultValues?.status ?? "scheduled",
    note: defaultValues?.note ?? "",
  });
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (isEdit) {
        await updateSession(defaultValues!.id as string, values);
    } else {
        await createSession(values);
        alert("Session created.");
      }


      router.push("/admin/sessions");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col text-black gap-4 max-w-md"
    >
      <h1>Create Session</h1>

      <select
        value={values.class_id}
        onChange={(e) =>
          setValues({
            ...values,
            class_id: e.target.value,
          })
        }
      >
        <option value="">Select Class</option>

        {classes.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      {/* <input
        type="number"
        placeholder="Session Number"
        value={values.session_number}
        onChange={(e) =>
          setValues({
            ...values,
            session_number: Number(e.target.value),
          })
        }
      /> */}

      <input
        type="date"
        value={values.session_date}
        onChange={(e) =>
          setValues({
            ...values,
            session_date: e.target.value,
          })
        }
      />

      <input
        type="time"
        value={values.start_time}
        onChange={(e) =>
          setValues({
            ...values,
            start_time: e.target.value,
          })
        }
      />

      <input
        type="time"
        value={values.end_time}
        onChange={(e) =>
          setValues({
            ...values,
            end_time: e.target.value,
          })
        }
      />

      <select
        value={values.status}
        onChange={(e) =>
          setValues({
            ...values,
            status: e.target.value,
          })
        }
      >
        <option value="scheduled">Scheduled</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <textarea
        placeholder="Note"
        value={values.note}
        onChange={(e) =>
          setValues({
            ...values,
            note: e.target.value,
          })
        }
      />

      <button type="submit">Create Session</button>
    </form>
  );
}
