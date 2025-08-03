// app/generate/templates/updateTemplatePage.ts

export const updateTemplatePage = ({ entity }: { entity: string }) => {
    const Entity = entity.charAt(0).toUpperCase() + entity.slice(1);
    const entityName = Entity.toLowerCase();

    return `'use client';

import InputField from "@/components/InputField";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { ${Entity} } from "@/types/${entityName}";
import { mapApiTo${Entity} } from "@/mappers/${entityName}Mapper";
import { fetchSingleData, updateItemForm } from "@/services/api";
import FileUploadField from "@/components/FileUploadField";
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

const ${Entity}UpdatePage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [existingLogo, setExistingLogo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const fetchUpdate = async () => {
      try {
        const data = await fetchSingleData<${Entity}>(\`${entityName}/\${params.id}\`, mapApiTo${Entity});
        reset({
          name: data.name,
          code: data.code,
        });
        setExistingLogo(data.logo);
      } catch (error) {
        console.error("Failed to fetch data", error);
        showErrorToast("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchUpdate();
  }, [params.id, reset]);

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);
    const formPayload = new FormData();

    formPayload.append("name", formData.name);
    if (formData.code) formPayload.append("code", formData.code);

    if (formData.logo instanceof File && formData.logo.name !== "") {
      formPayload.append("logo", formData.logo);
    } else if (existingLogo) {
      formPayload.append("logo", existingLogo);
    }

    try {
      const result = await updateItemForm<any>("${entityName}", params.id, formPayload);
      if (result.status) {
        showSuccessToast("${Entity} successfully updated!");
        router.push("/${entityName}/list");
      }
    } catch (error) {
      console.error("Failed to update", error);
      showErrorToast("Failed to update ${entityName}");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Update ${Entity}</h1>
        <Link href="/${entityName}/list" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
          <Image src="/logout.png" alt="" width={14} height={14} />
        </Link>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* FORM */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField label="${Entity} Name" name="name" register={register} error={errors.name} />
        <InputField label="Code" name="code" register={register} error={errors.code} />

        <FileUploadField
          label="Upload a logo"
          onChange={(file) => {
            setValue("logo", file);
            setPreviewLogo(URL.createObjectURL(file));
          }}
          previewUrl={previewLogo}
          defaultUrl={existingLogo}
        />

        <button
          className="bg-blue-400 text-white p-2 rounded-md"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default ${Entity}UpdatePage;
`;
};
