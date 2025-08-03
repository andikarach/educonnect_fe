'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { set, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState, useCallback } from "react";
import { Bounce, toast } from "react-toastify";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Menu } from "@/types/Menu";
import { mapApiToMenu } from "@/mappers/MenuMapper";
import SelectField from "@/components/SelectField";
import { MenuGroup } from "@/types/MenuGroup";

const schema = z.object({
  name: z.string()
    .min(3, { message: 'Menu name must be at least 3 characters long' })
    .max(50, { message: 'Menu name must be at most 50 characters long' }),
  url: z.string().optional(),
  sortOrder: z.coerce.number().optional(),
  parentId: z.coerce.number().nullable().optional(), // <-- penting integer
  menuGroupId: z.coerce.number().nullable().optional(), // <-- penting integer
});

type Inputs = z.infer<typeof schema>;

const MenuForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [dropdownParent, setDropdownParent] = useState<{ label: string; value: string }[]>([]);
  const [dropdownMenuGroup, setDropdownMenuGroup] = useState<{ label: string; value: string }[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      url: "",
      sortOrder: 0,
      parentId: 0
    },
  });

  const fetchParentOptions = useCallback(async () => {
    try {
      const { data } = await fetchData<Menu>(`menu`, mapApiToMenu);
      setDropdownParent(
        data
          .filter((item) => !item.parentId)
          .map((item) => ({
            label: item.menuName,
            value: item.menuId,
          }))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch parent menus");
    }
  }, []);

  const fetchMenuGroupOptions = useCallback(async () => {
    try {
      const { data } = await fetchData<MenuGroup>(`menu-group`);
      setDropdownMenuGroup(
        data
          .map((item) => ({
            label: item.name,
            value: item.id,
          }))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch parent menus");
    }
  }, []);

  useEffect(() => {
    fetchParentOptions();
    fetchMenuGroupOptions();
  }, [fetchParentOptions, fetchMenuGroupOptions]);

  useEffect(() => {
    if (type === "update" && dataId) {
      const fetchItem = async () => {
        setLoading(true);
        try {
          const data = await fetchSingleData<Menu>(`menu/${dataId}`, mapApiToMenu);
          reset({
            name: data.menuName,
            url: data.urlMenu || "",
            sortOrder: data.sortOrder || 0,
            parentId: data.parentId,
            menuGroupId: data.menuGroupId || 0, // default to 0 if no group
          });
        } catch (error) {
          console.error(error);
          toast.error("Failed to fetch menu data");
        } finally {
          setLoading(false);
        }
      };
      fetchItem();
    }
  }, [type, dataId, reset]);

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    const payload = {
      name: formData.name,
      url: formData.url || "",
      sort_order: formData.sortOrder || 0,
      parent_id: formData.parentId === 0 ? null : formData.parentId, // convert 0 to null for API compatibility
      menu_group_id: formData.menuGroupId === 0 ? null : formData.menuGroupId, // convert 0 to null for API compatibility
    };

    try {
      if (type === "create") {
        await createItemJSON(`/menu`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`/menu`, dataId, payload);
      }

      toast.success(`Menu successfully ${type}d!`, {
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
      toast.error("Failed to submit menu");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New Menu" : "Update Menu"}
      </h1>

      <InputField
        label="Menu Name"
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
        label="Parent Menu"
        name="parentId"
        options={dropdownParent}
        register={register}
        error={errors.parentId}
      />

      <SelectField
        label="Menu Group"
        name="menuGroupId"
        options={dropdownMenuGroup}
        register={register}
        error={errors.menuGroupId}
      />

      <button
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition"
        type="submit"
      >
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default MenuForm;
