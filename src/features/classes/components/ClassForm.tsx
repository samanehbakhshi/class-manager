"use client";

import { useState } from "react";
import { createClass } from "../api/ceateClass";
import { ClassFormValues } from "../validation";
import { updateClass } from "../api/updateClass";
import { redirect } from "next/navigation";

interface Teacher {
  id: string;
  first_name: string;
  last_name: string;
}

interface Props {
  mode?: "create" | "edit";
  defaultValues: ClassFormValues;
  teachers: Teacher[];
}

export default function ClassForm({ defaultValues, teachers, mode="create" }: Props) {
  const [form, setForm] = useState({
    name: defaultValues?.name ?? "",
    subject: defaultValues?.subject ?? "",
    grade: defaultValues?.grade ?? "",
    teacher_id: defaultValues?.teacher_id ?? "",
    start_date: defaultValues?.start_date ?? "",
    start_time: defaultValues?.start_time ?? "",
    session_count: defaultValues?.session_count ?? 0,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (mode === "create") {
        await createClass(form);
        alert("Class created successfully");
      } else {
        await updateClass(defaultValues!.id as string, form);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
    redirect("/admin/classes")
  }

  return (
    <form onSubmit={handleSubmit} className="text-black">
      <input
        placeholder="Class name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Subject"
        value={form.subject}
        onChange={(e) => setForm({ ...form, subject: e.target.value })}
      />

      <input
        placeholder="Grade"
        value={form.grade}
        onChange={(e) => setForm({ ...form, grade: e.target.value })}
      />

      <select
        value={form.teacher_id}
        onChange={(e) => setForm({ ...form, teacher_id: e.target.value })}
      >
        <option value="">Select teacher</option>

        {teachers.map((teacher) => (
          <option key={teacher.id} value={teacher.id}>
            {teacher.first_name} {teacher.last_name}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={form.start_date}
        onChange={(e) => setForm({ ...form, start_date: e.target.value })}
      />

      <input
        type="time"
        value={form.start_time}
        onChange={(e) => setForm({ ...form, start_time: e.target.value })}
      />

      <input
        type="number"
        value={form.session_count}
        onChange={(e) =>
          setForm({
            ...form,
            session_count: Number(e.target.value),
          })
        }
      />

      <button type="submit">{`${mode === "create" ? "Create" : "edit"}`}</button>
    </form>
  );
}
