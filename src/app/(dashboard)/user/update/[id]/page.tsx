'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { User } from "@/types/User";
import { mapApiToUser } from "@/mappers/UserMapper";
import { fetchSingleData, updateItemJSON, fetchData } from "@/services/api";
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
    .refine((val) => val === "" || val.length >= 6, {
      message: 'Password must be at least 6 characters long'
    })
    .refine((val) => val === "" || val.length <= 100, {
      message: 'Password must be at most 100 characters long'
    })
    .optional(),
  role_id: z.coerce.number().min(1, { message: 'Please select a role' }),
});

type FormInputs = {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  password?: string;
  role_id: number;
};

type Inputs = z.infer<typeof schema>;

const UserUpdatePage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dropdownRole, setDropdownRole] = useState<any[]>([]);
  const [userData, setUserData] = useState<User | null>(null); // Tambahkan state untuk user data

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch, // Tambahkan watch untuk memantau perubahan form
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  // Watch role_id untuk mendapatkan nilai terkini
  const currentRoleId = watch("role_id");

  const backToList = () => router.push("/user");

  useEffect(() => {
    const fetchUpdate = async () => {
      try {
        const data = await fetchSingleData<User>(`user/${params.id}`, mapApiToUser);
        setUserData(data); // Simpan data user ke state
        reset({
          username: data.username,
          first_name: data.firstName,
          last_name: data.lastName,
          email: data.email,
          role_id: data.roleId,
          password: "", // Don't populate password for security
        });
      } catch (error) {
        console.error("Failed to fetch data", error);
        showErrorToast("Failed to load user data");
      } finally {
        setLoading(false);
      }
    };

    const fetchRoleOptions = async () => {
      try {
        const { data } = await fetchData<Role>(`role`, mapApiToRole);
        setDropdownRole(
          data.map((item) => ({
            label: item.roleName,
            value: item.roleId.toString(), // Pastikan value berupa string
          }))
        );
      } catch (error) {
        console.error(error);
        showErrorToast("Failed to fetch roles");
      }
    };

    if (params.id) {
      fetchUpdate();
      fetchRoleOptions();
    }
  }, [params.id, reset]);

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    setIsSubmitting(true);

    const payload: any = {
      username: formData.username,
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      role_id: formData.role_id,
    };

    // Only include password if it's provided
    if (formData.password && formData.password.trim() !== "") {
      payload.password = formData.password;
    }

    try {
      const result = await updateItemJSON("user", params.id, payload);
      showSuccessToast("User successfully updated!", backToList);
    } catch (error) {
      console.error("Failed to update", error);
      showErrorToast("Failed to update user");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Update User</h1>
        <Link href="/user/list" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
          <Image src="/logout.png" alt="" width={14} height={14} />
        </Link>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* FORM */}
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
          label="Password (Leave empty to keep current password)"
          name="password"
          type="password"
          register={register}
          error={errors.password}
          placeholder="Enter new password (optional)"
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
          {isSubmitting ? "Updating..." : "Update User"}
        </button>
      </form>
    </div>
  );
};

export default UserUpdatePage;
