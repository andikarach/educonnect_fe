'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Role } from "@/types/Role";
import { mapApiToRole } from "@/mappers/RoleMapper";
import TextareaField from "@/components/TextareaField";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: 'Role name must be at least 3 characters long' })
    .max(50, { message: 'Role name must be at most 50 characters long' }),
  description: z.string().optional(),
});

type FormInputs = {
  name: string;
  description?: string;
};

type Inputs = z.infer<typeof schema>;

const RoleForm = ({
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
    description: ""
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
          const data = await fetchSingleData<Role>(`role/${dataId}`, mapApiToRole);
          setDefaultValues({
            name: data.roleName,
            description: data.description,
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch role data");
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
      description: formData.description || null,
    };

    console.log(payload)

    try {
      if (type === "create") {
        await createItemJSON(`role`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`role`, dataId, payload);
      }

      toast.success(`Role successfully ${type}d!`, {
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
      alert("Failed to submit role");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New role" : "Update role"}
      </h1>

      <InputField
        label="Role Name"
        name="name"
        register={register}
        error={errors.name}
      />

      <TextareaField 
        label="Description"
        name="description"
        register={register}
        error={errors.description}
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default RoleForm;
