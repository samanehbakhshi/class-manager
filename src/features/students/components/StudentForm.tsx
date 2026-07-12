"use client";

import { useForm } from "react-hook-form";
import { StudentFormValues } from "../validation";
import { createStudent } from "../api/createStudent";
import { useRouter } from "next/navigation";
import { updateStudent } from "../api/updateStudent";
// import { updateStudent } from "../api/updateStudent";

interface Teacher {
  id: string;
  first_name: string;
  last_name: string;
}

interface Class {
  id: string;
  name: string;
}

interface Props {
  defaultValues?: Partial<StudentFormValues>;
  isEdit?: boolean;
  id?: string;
  classes: Class[];
}

export default function StudentForm({
  defaultValues,
  isEdit = false,
  id,
  classes,
}: Props) {
  const { register, handleSubmit } = useForm<StudentFormValues>({
    defaultValues,
  });

    const router = useRouter();

  async function onSubmit(values: StudentFormValues) {
    try {
      if (isEdit && id) {
        await updateStudent(id, values);
        alert("دانش آموز ویرایش شد");
      } else {
        await createStudent(values);
        alert("دانش آموز ایجاد شد");
      }
    } catch (error) {
      console.error(error);
    }
    router.push('/admin/students');
    router.refresh()
    
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl text-black">
      <input
        {...register("first_name")}
        placeholder="نام"
        className="border p-2 w-full"
      />

      <input
        {...register("last_name")}
        placeholder="نام خانوادگی"
        className="border p-2 w-full"
      />

      {!isEdit && (
        <>
          <input
            {...register("email")}
            placeholder="ایمیل"
            className="border p-2 w-full"
          />

          <input
            type="password"
            {...register("password")}
            placeholder="رمز عبور"
            className="border p-2 w-full"
          />
        </>
      )}

      <input
        {...register("national_code")}
        placeholder="کد ملی"
        className="border p-2 w-full"
      />

      <input
        {...register("phone")}
        placeholder="شماره دانش آموز"
        className="border p-2 w-full"
      />

      <input
        {...register("parent_name")}
        placeholder="نام ولی"
        className="border p-2 w-full"
      />

      <input
        {...register("parent_phone")}
        placeholder="شماره ولی"
        className="border p-2 w-full"
      />

      <select
        multiple
        {...register("class_ids")}
        className="border p-2 w-full h-40"
      >
        {classes.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {isEdit ? "ویرایش دانش آموز" : "ثبت دانش آموز"}
      </button>
    </form>
  );
}
