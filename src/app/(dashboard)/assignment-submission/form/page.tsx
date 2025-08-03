'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Assignment-submission } from "@/types/Assignment-submission";
import { mapApiToAssignment-submission } from "@/mappers/Assignment-submissionMapper";
import SelectField from "@/components/SelectField";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: 'Assignment-submission name must be at least 3 characters long' })
    .max(50, { message: 'Assignment-submission name must be at most 50 characters long' }),
  url: z.string().optional(),
  sortOrder: z.coerce.number().optional(),
  parentId: z.string().optional(),
});

type FormInputs = {
  name: string;
  url?: string;
  sortOrder?: number;
  parentId?: string;
};

type Inputs = z.infer<typeof schema>;

const Assignment-submissionForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [dropdownParent, setDropdownParent] = useState<any[]>([]);
  const [defaultValues, setDefaultValues] = useState<FormInputs>({
    name: "",
    url: "",
    sortOrder: 0,
    parentId: "",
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
          const data = await fetchSingleData<Assignment-submission>(`assignment-submission/${dataId}`, mapApiToAssignment-submission);
          setDefaultValues({
            name: data.name,
            url: data.url || "",
            sortOrder: data.sortOrder || 0,
            parentId: data.parentId || "",
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch assignment-submission data");
        } finally {
          setLoading(false);
        }
      };
      fetchItem();
    }
  }, [type, dataId]);

  useEffect(() => {
    fetchParentOptions();
    reset(defaultValues);
  }, [defaultValues, reset]);

  const fetchParentOptions = async () => {
    try {
      const { data } = await fetchData<Assignment-submission>(`assignment-submission`, mapApiToAssignment-submission);
      setDropdownParent(
        data
          .filter((item) => !item.parentId)
          .map((item) => ({
            label: item.name,
            value: item.assignment-submissionId,
          }))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to fetch parent assignment-submissions");
    }
  };

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    const payload = {
      name: formData.name,
      url: formData.url || "",
      sort_order: formData.sortOrder || 0,
      parent_id: formData.parentId || null,
    };

    try {
      if (type === "create") {
        await createItemJSON<Assignment-submission>(`/assignment-submission`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON<Assignment-submission>(`/assignment-submission`, dataId, payload);
      }

      toast.success(`Assignment-submission successfully ${type}d!`, {
        position: "top-right",
        autoClose: 500,
        theme: "light",
        transition: Bounce,
        onClose: () => {
          onSuccess?.();
        },
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit assignment-submission");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New assignment-submission" : "Update assignment-submission"}
      </h1>

      <InputField
        label="Assignment-submission Name"
        name="name"
        register={register}
        error={errors.name}
      />

      <InputField
        label="URL"
        name="url"
        type="text"
        register={register}
        error={errors.url}
      />

      <InputField
        label="Sort Order"
        name="sortOrder"
        type="number"
        register={register}
        error={errors.sortOrder}
      />

      <SelectField
        label="Parent Assignment-submission"
        name="parentId"
        options={dropdownParent}
        register={register}
        error={errors.parentId}
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default Assignment-submissionForm;
