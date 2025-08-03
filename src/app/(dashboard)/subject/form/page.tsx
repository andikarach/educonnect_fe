'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Subject } from "@/types/Subject";
import { mapApiToSubject } from "@/mappers/SubjectMapper";
import SelectField from "@/components/SelectField";
import { Teacher } from "@/types/Teacher";
import { mapApiToTeacher } from "@/mappers/TeacherMapper";
import { showSuccessToast } from "@/utils/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: 'Subject name must be at least 3 characters long' })
    .max(50, { message: 'Subject name must be at most 50 characters long' }),
  teacher_id: z.coerce.number()
});

type FormInputs = {
  name: string;
  teacher_id: number;
};

type Inputs = z.infer<typeof schema>;

const SubjectForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [dropdownTeacher, setDropdownTeacher] = useState<any[]>([]);
  const [defaultValues, setDefaultValues] = useState<FormInputs>({
    name: "",
    teacher_id: 0,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  useEffect(() => {
    if (type === "update" && dataId) {
      const fetchItem = async () => {
        setLoading(true);
        try {
          const data = await fetchSingleData<Subject>(`subject/${dataId}`, mapApiToSubject);
          setDefaultValues({
            name: data.subjectName,
            teacher_id: data.teacherId || 0
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch subject data");
        } finally {
          setLoading(false);
        }
      };
      fetchItem();
    }
  }, [type, dataId]);

  useEffect(() => {
    fetchTeacherOptions();
    reset(defaultValues);
  }, [defaultValues, reset]);

  const fetchTeacherOptions = async () => {
    try {
      const { data } = await fetchData<Teacher>(`teacher`, mapApiToTeacher);
      setDropdownTeacher(
        data
          .map((item) => ({
            label: item.teacherName,
            value: item.teacherId,
          }))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to fetch parent subjects");
    }
  };

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    const payload = {
      name: formData.name,
      teacher_id: formData.teacher_id,
    };

    try {
      if (type === "create") {
        await createItemJSON(`/subject`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`/subject`, dataId, payload);
      }

      showSuccessToast("Subject submitted successfully", onSuccess)

    } catch (error) {
      console.error(error);
      alert("Failed to submit subject");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New subject" : "Update subject"}
      </h1>

      <InputField
        label="Subject Name"
        name="name"
        register={register}
        error={errors.name}
      />

      <SelectField
        label="Teacher"
        name="teacher_id"
        options={dropdownTeacher}
        register={register}
        error={errors.teacher_id}
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default SubjectForm;
