'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Announcement } from "@/types/Announcement";
import { mapApiToAnnouncement } from "@/mappers/AnnouncementMapper";
import SelectField from "@/components/SelectField";
import TextareaField from "@/components/TextareaField";

const schema = z.object({
  title: z
    .string()
    .min(3, { message: 'Announcement title must be at least 3 characters long' })
    .max(50, { message: 'Announcement title must be at most 50 characters long' }),
  content: z.string().optional(),
  target_role: z.string().optional(),
  target_class_id: z.coerce.number().nullable().optional(),
  expires_at: z.string().optional(),
});

type FormInputs = {
  title: string;
  content?: string;
  target_role?: string;
  target_class_id?: number | null;
  expires_at?: string;
};

type Inputs = z.infer<typeof schema>;

const AnnouncementForm = ({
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
    title: "",
    content: "",
    target_role: "",
    target_class_id: null,
    expires_at: ""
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
          const data = await fetchSingleData<Announcement>(`announcement/${dataId}`);
          setDefaultValues({
            title: data.title,
            content: data.content || "",
            target_role: data.target_role || "",
            target_class_id: data.target_class_id || null,
            expires_at: data.expires_at || "",
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch announcement data");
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
      title: formData.title,
      content: formData.content || "",
      target_role: formData.target_role || "",
      target_class_id: formData.target_class_id || null,
      expires_at: formData.expires_at || "",
    };

    try {
      if (type === "create") {
        await createItemJSON<Announcement>(`/announcement`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON<Announcement>(`/announcement`, dataId, payload);
      }

      toast.success(`Announcement successfully ${type}d!`, {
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
      alert("Failed to submit announcement");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New announcement" : "Update announcement"}
      </h1>

      <InputField
        label="Announcement Title"
        name="title"
        register={register}
        error={errors.title}
      />

      <TextareaField 
        label="content"
        name="content"
        register={register}
        error={errors.content}
      />

      <InputField
        label="Target Role"
        name="target_role"
        type="text"
        register={register}
        error={errors.target_role}
      />

      <InputField
        label="Target Class"
        name="target_class_id"
        type="number"
        register={register}
        error={errors.target_class_id}
      />

      <InputField 
        label="Expires At"
        name="expires_at"
        type="date"
        register={register}
        error={errors.expires_at}
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default AnnouncementForm;
