'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useCallback, useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Class } from "@/types/Class";
import { mapApiToClass } from "@/mappers/ClassMapper";
import SelectField from "@/components/SelectField";
import { AcademicYear } from "@/types/AcademicYear";
import { mapApiToAcademicYear } from "@/mappers/AcademicYearMapper";
import { Teacher } from "@/types/Teacher";
import { mapApiToTeacher } from "@/mappers/TeacherMapper";
import { showSuccessToast } from "@/utils/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: 'Class name must be at least 3 characters long' })
    .max(50, { message: 'Class name must be at most 50 characters long' }),
  academic_year_id: z.coerce.number().nullable(),
  homeroom_teacher_id: z.coerce.number().nullable(),
});

type FormInputs = {
  name: string;
  academic_year_id: number | null;
  homeroom_teacher_id: number | null;
};

type Inputs = z.infer<typeof schema>;

const ClassForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [academicOption, setAcademicOption] = useState<any[]>([]);
  const [teacherOption, setTeacherOption] = useState<any[]>([]);

  const [defaultValues, setDefaultValues] = useState<FormInputs>({
    name: "",
    academic_year_id: null,
    homeroom_teacher_id: null,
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

  const fetchAcademicYearOption = useCallback(async () => {
    try {
      const { data } = await fetchData<AcademicYear>(`academic-year?all=true`);
      setAcademicOption(
        data
          .map((item) => ({
            label: item.name,
            value: item.id,
          }))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch academic years options");
    }
  }, []);

  const fetchTeacherOption = useCallback(async () => {
    try {
      const { data } = await fetchData<Teacher>(`teacher?all=true`, mapApiToTeacher);
      setTeacherOption(
        data
          .map((item) => ({
            label: item.teacherName,
            value: item.teacherId,
          }))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch teachers options");
    }
  }, []);


  useEffect(() => {
    fetchAcademicYearOption();
    fetchTeacherOption()
  }, [fetchAcademicYearOption, fetchTeacherOption]);

  useEffect(() => {
    if (type === "update" && dataId) {
      const fetchItem = async () => {
        setLoading(true);
        try {
          const data = await fetchSingleData<Class>(`class/${dataId}`, mapApiToClass);
          setDefaultValues({
            name: data.className,
            academic_year_id: data.academicYearId || null,
            homeroom_teacher_id: data.homeroomTeacherId || null,
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch class data");
        } finally {
          setLoading(false);
        }
      };
      fetchItem();
    }
  }, [type, dataId]);

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    const payload = {
      name: formData.name,
      academic_year_id: formData.academic_year_id || "",
      homeroom_teacher_id: formData.homeroom_teacher_id || "",
    };

    try {
      if (type === "create") {
        await createItemJSON(`/class`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`/class`, dataId, payload);
      }

      showSuccessToast("Class submitted successfully", onSuccess)
    } catch (error) {
      console.error(error);
      alert("Failed to submit class");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New class" : "Update class"}
      </h1>

      <InputField
        label="Class Name"
        name="name"
        register={register}
        error={errors.name}
      />

      <SelectField
        label="Acedemic Year"
        name="academic_year_id"
        options={academicOption}
        register={register}
        error={errors.academic_year_id}
      />

      <SelectField
        label="Homeroom Teacher"
        name="homeroom_teacher_id"
        options={teacherOption}
        register={register}
        error={errors.homeroom_teacher_id}
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default ClassForm;
