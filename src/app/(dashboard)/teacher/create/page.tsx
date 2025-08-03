'use client';

import InputField from "@/components/InputField";
import { createItemForm, createItemJSON } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import CheckboxField from "@/components/CheckboxField";
import RadioGroupField from "@/components/RadioGroupField";
import TextareaField from "@/components/TextareaField";

const schema = z.object({
  first_name: z
    .string()
    .min(3, { message: 'Teacher first name must be at least 3 characters long' })
    .max(50, { message: 'Teacher first name must be at most 50 characters long' }),
  last_name: z.string().optional(),
  gender: z.string().optional(),
  date_of_birth: z.string().optional(),
  address: z.string().optional(),
  nip: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
});

type Inputs = z.infer<typeof schema>;

const CreateTeacherPage = ({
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

    const payload = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      gender: formData.gender,
      date_of_birth: formData.date_of_birth,
      address: formData.address,
      nip: formData.nip,
      phone: formData.phone,
      email: formData.email === '' ? null : formData.email,
    };

    try {
      const result = await createItemJSON<any>("teacher", payload);
      if (result.status) {
        showSuccessToast("Teacher successfully created!");
        router.push("/teacher");
      }
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to submit teacher");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Create Teacher</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Link href="/teacher/list" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
            <Image src="/logout.png" alt="" width={14} height={14} />
          </Link>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="First Name"
          name="first_name"
          register={register}
          error={errors.first_name}
        />

        <InputField
          label="Last Name"
          name="last_name"
          register={register}
          error={errors.last_name}
        />

        <RadioGroupField
          label="Gender"
          name="gender"
          register={register}
          options={[
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
          ]}
          error={errors.gender}
        />

        <InputField
          label="Date of birth"
          name="date_of_birth"
          type="date"
          register={register}
          error={errors.date_of_birth}
        />

        <TextareaField
          label="Address"
          name="address"
          register={register}
          error={errors.address}
        />

        <InputField
          label="NIP"
          name="nip"
          register={register}
          error={errors.nip}
        />

        <InputField
          label="Phone"
          name="phone"
          register={register}
          error={errors.phone}
        />

        <InputField
          label="Email"
          name="email"
          register={register}
          error={errors.email}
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

export default CreateTeacherPage;
