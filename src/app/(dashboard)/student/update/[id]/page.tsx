'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import RadioGroupField from "@/components/RadioGroupField";
import TextareaField from "@/components/TextareaField";
import { fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { Student } from "@/types/Student";
import { mapApiToStudent } from "@/mappers/StudentMapper";

const schema = z.object({
  user_id: z.string().nullable(),
  class_id: z.string().min(1, "Class is required!"),
  first_name: z.string().min(1, "First name is required!"),
  last_name: z.string(),
  gender: z.string(),
  date_of_birth: z.string().nullable(),
  address: z.string().nullable(),
});

type Inputs = z.infer<typeof schema>;

const StudentUpdatePage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [classes, setClasses] = useState<Array<{ label: string; value: string }>>([]);
  const [users, setUsers] = useState<Array<{ label: string; value: string }>>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const genderOptions = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ];

  useEffect(() => {
    const fetchOptionsAndData = async () => {
      try {
        // Fetch classes
        const classResponse = await fetchData<any>("class?all=true");
        const classOptions = classResponse.data.map((item: any) => ({
          label: item.name || `Class ${item.id}`,
          value: item.id.toString(),
        }));
        setClasses(classOptions);

        // Fetch users (optional)
        // const userResponse = await fetchData<any>("user?all=true");
        // const userOptions = userResponse.data.map((item: any) => ({
        //   label: item.username || item.email || `User ${item.id}`,
        //   value: item.id.toString(),
        // }));
        // setUsers(userOptions);

        // Fetch student data

        const data = await fetchSingleData<Student>(`student/${params.id}`);
        reset(data);
      } catch (error) {
        console.error("Failed to fetch options:", error);
        showErrorToast("Failed to load student data");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchOptionsAndData();
  }, [params.id, reset]);

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);

    const payload = {
      user_id: formData.user_id ? parseInt(formData.user_id) : null,
      class_id: parseInt(formData.class_id),
      first_name: formData.first_name,
      last_name: formData.last_name || null,
      gender: formData.gender,
      date_of_birth: formData.date_of_birth || null,
      address: formData.address || null,
    };

    try {
      const result = await updateItemJSON<any>("student", params.id, payload);
      if (result.status) {
        showSuccessToast("Student successfully updated!");
        router.push("/student");
      }
    } catch (error) {
      console.error("Failed to update student:", error);
      showErrorToast("Failed to update student");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Update Student</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Link href="/student" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
            <Image src="/logout.png" alt="back" width={14} height={14} />
          </Link>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            label="User (Optional)"
            name="user_id"
            register={register}
            options={users}
            error={errors.user_id}
          />

          <SelectField
            label="Class *"
            name="class_id"
            register={register}
            options={classes}
            error={errors.class_id}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="First Name *"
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RadioGroupField
            label="Gender *"
            name="gender"
            register={register}
            options={genderOptions}
            error={errors.gender}
          />

          <InputField
            label="Date of Birth"
            name="date_of_birth"
            type="date"
            register={register}
            error={errors.date_of_birth}
          />
        </div>

        <TextareaField
          label="Address"
          name="address"
          register={register}
          error={errors.address}
          textareaProps={{ rows: 4 }}
        />

        <button
          className="bg-blue-400 text-white p-2 rounded-md disabled:bg-gray-400"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update Student"}
        </button>
      </form>
    </div>
  );
};

export default StudentUpdatePage;
