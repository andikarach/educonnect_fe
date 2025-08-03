'use client';

import InputField from "@/components/InputField";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Teacher } from "@/types/Teacher";
import { fetchSingleData, updateItemJSON } from "@/services/api";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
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

const TeacherUpdatePage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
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
        const data = await fetchSingleData<Teacher>(`teacher/${params.id}`);
        reset(data);
      } catch (error) {
        console.error("Failed to fetch data", error);
        showErrorToast("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchUpdate();
  }, [params.id, reset]);

  const backToList = () => router.push("/teacher");

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);

    try {
      const result = await updateItemJSON<any>("teacher", params.id, formData);
      if (result.status) {
        showSuccessToast("Teacher successfully updated!", backToList);
      }
    } catch (error) {
      console.error("Failed to update", error);
      showErrorToast("Failed to update teacher");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Update Teacher</h1>
        <Link href="/teacher" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
          <Image src="/logout.png" alt="" width={14} height={14} />
        </Link>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* FORM */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField label="First Name" name="first_name" register={register} error={errors.first_name} />
        <InputField label="Last Name" name="last_name" register={register} error={errors.last_name} />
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
        <InputField label="Date of Birth" name="date_of_birth" type="date" register={register} error={errors.date_of_birth} />
        <TextareaField label="Address" name="address" register={register} error={errors.address} />
        <InputField label="NIP" name="nip" register={register} error={errors.nip} />
        <InputField label="Phone" name="phone" register={register} error={errors.phone} />
        <InputField label="Email" name="email" register={register} error={errors.email} />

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

export default TeacherUpdatePage;
