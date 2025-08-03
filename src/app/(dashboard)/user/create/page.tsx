'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import { createItemJSON, fetchData } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import { Role } from "@/types/Role";
import { mapApiToRole } from "@/mappers/RoleMapper";

const schema = z.object({
  username: z
    .string()
    .min(3, { message: 'Username must be at least 3 characters long' })
    .max(50, { message: 'Username must be at most 50 characters long' }),
  first_name: z
    .string()
    .min(2, { message: 'First name must be at least 2 characters long' })
    .max(50, { message: 'First name must be at most 50 characters long' }),
  last_name: z
    .string()
    .min(2, { message: 'Last name must be at least 2 characters long' })
    .max(50, { message: 'Last name must be at most 50 characters long' }),
  email: z
    .string()
    .email({ message: 'Please enter a valid email address' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters long' })
    .max(100, { message: 'Password must be at most 100 characters long' }),
  role_id: z.coerce.number().min(1, { message: 'Please select a role' }),
});

type FormInputs = {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role_id: number;
};

type Inputs = z.infer<typeof schema>;

const CreateUserPage = ({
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
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      role_id: 0,
    }
  });

  const router = useRouter();
  const [dropdownRole, setDropdownRole] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchRoleOptions();
  }, []);

  const fetchRoleOptions = async () => {
    try {
      const { data } = await fetchData<Role>(`role`, mapApiToRole);
      setDropdownRole(
        data.map((item) => ({
          label: item.roleName,
          value: item.roleId,
        }))
      );
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to fetch roles");
    }
  };

  const backToList = () => router.push("/user");

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    setIsSubmitting(true);

    const payload = {
      username: formData.username,
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      password: formData.password,
      role_id: formData.role_id,
    };

    try {
      const result = await createItemJSON("user", payload);
      showSuccessToast("User successfully created!", backToList);
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to create user");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Create User</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Link href="/user/list" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
            <Image src="/logout.png" alt="" width={14} height={14} />
          </Link>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Username"
          name="username"
          register={register}
          error={errors.username}
          placeholder="Enter username"
        />

        <InputField
          label="First Name"
          name="first_name"
          register={register}
          error={errors.first_name}
          placeholder="Enter first name"
        />

        <InputField
          label="Last Name"
          name="last_name"
          register={register}
          error={errors.last_name}
          placeholder="Enter last name"
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email}
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password}
          placeholder="Enter password"
        />

        <SelectField
          label="Role"
          name="role_id"
          options={dropdownRole}
          register={register}
          error={errors.role_id}
        />

        <button
          className="bg-blue-400 text-white p-2 rounded-md"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create User"}
        </button>
      </form>
    </div>
  );
};

export default CreateUserPage;
