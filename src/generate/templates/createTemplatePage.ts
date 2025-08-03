// app/generate/templates/createTemplatePage.ts

export const createTemplatePage = ({ entity }: { entity: string }) => {
    const Entity = entity.charAt(0).toUpperCase() + entity.slice(1);
    const entityName = Entity.toLowerCase();

    return `'use client';

import InputField from "@/components/InputField";
import FileUploadField from "@/components/FileUploadField";
import { createItemForm } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, { message: '${Entity} name must be at least 3 characters long' })
    .max(50, { message: '${Entity} name must be at most 50 characters long' }),
  code: z.string().optional(),
  logo: z.instanceof(File, { message: "Image is required" }),
});

type Inputs = z.infer<typeof schema>;

const Create${Entity}Page = ({
  type,
  data,
  onSuccess,
}: {
  type: "create";
  data?: any;
  onSuccess?: () => void;
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const router = useRouter();
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);

    const payload = new FormData();
    payload.append("name", formData.name);
    if (formData.code) payload.append("code", formData.code);
    payload.append("logo", formData.logo);

    try {
      const result = await createItemForm<any>("${entityName}", payload);
      if (result.status) {
        showSuccessToast("${Entity} successfully created!");
        router.push("/${entityName}/list");
      }
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to submit ${entityName}");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Create ${Entity}</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Link href="/${entityName}/list" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
            <Image src="/logout.png" alt="" width={14} height={14} />
          </Link>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="${Entity} Name"
          name="name"
          register={register}
          error={errors.name}
        />

        <InputField
          label="Code"
          name="code"
          register={register}
          error={errors.code}
        />

        <FileUploadField
          label="Upload a logo"
          onChange={(file) => {
            setValue("logo", file);
            setPreviewLogo(URL.createObjectURL(file));
          }}
          previewUrl={previewLogo}
          defaultUrl={data?.logo}
        />

        <button
          className="bg-blue-400 text-white p-2 rounded-md"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Create"}
        </button>
      </form>
    </div>
  );
};

export default Create${Entity}Page;
`;
};
