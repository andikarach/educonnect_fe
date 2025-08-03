'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { AcademicYear } from "@/types/AcademicYear";
import CheckboxField from "@/components/CheckboxField";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: 'Academic-year name must be at least 3 characters long' })
    .max(50, { message: 'Academic-year name must be at most 50 characters long' }),
  is_active: z.coerce.number().optional(),
});

type FormInputs = {
  name: string;
  is_active?: number;
};

type Inputs = z.infer<typeof schema>;

const AcademicYearForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [defaultValues, setDefaultValues] = useState<FormInputs>({
    name: "",
    is_active: 0,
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
          const data = await fetchSingleData<AcademicYear>(`academic-year/${dataId}`);
          setDefaultValues({
            name: data.name,
            is_active: data.is_active,
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch academic-year data");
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
    console.log(formData);
    const payload = {
      name: formData.name,
      is_active: formData.is_active || 0,
    };

    try {
      if (type === "create") {
        await createItemJSON(`/academic-year`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`/academic-year`, dataId, payload);
      }

      showSuccessToast(`Academic Year successfully ${type}d!`, onSuccess);
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to submit academic year");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New academic-year" : "Update academic-year"}
      </h1>

      <InputField
        label="Academic Year Name"
        name="name"
        register={register}
        error={errors.name}
      />

      <CheckboxField 
        label="Active"
        name="is_active"
        register={register}
        error={errors.is_active}
      />


      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default AcademicYearForm;
