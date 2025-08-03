'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchData, updateItemJSON } from "@/services/api";
import { showSuccessToast } from "@/utils/toast";
import { FaArrowLeft } from "react-icons/fa";

type Permission = {
  menu_id: number;
  menu_name: string;
  can_read: boolean;
  can_create: boolean;
  can_update: boolean;
  can_delete: boolean;
  children?: Permission[];

};

const RoleAccessPage = () => {
  const router = useRouter();
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const params = useParams();
  const roleId = params.id as string;

  useEffect(() => {
    const fetchDataAccess = async () => {
      try {
        const res = await fetchData<any>(`role-access?role_id=${roleId}`);
        const data = res.data;

        setPermissions(data); // backend udah nested tree
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDataAccess();
  }, [roleId]);

  const togglePermission = (
    nodes: Permission[],
    menu_id: number,
    field: keyof Omit<Permission, 'menu_id' | 'menu_name' | 'children'> // hanya ambil field yang bisa di toggle
  ): Permission[] => {
    return nodes.map(node => {
      if (node.menu_id === menu_id) {
        return { ...node, [field]: !node[field] };
      }
      if (node.children && node.children.length > 0) {
        return { ...node, children: togglePermission(node.children, menu_id, field) };
      }
      return node;
    });
  };

  const handleToggle = (menu_id: number, field: keyof Omit<Permission, "menu_id" | "menu_name" | "children">) => {
    setPermissions(prev => togglePermission(prev, menu_id, field));
  };

  const flattenPermissions = (nodes: Permission[]): any[] => {
    let flat: any[] = [];
    nodes.forEach(node => {
      flat.push({
        menu_id: node.menu_id,
        can_read: node.can_read,
        can_create: node.can_create,
        can_update: node.can_update,
        can_delete: node.can_delete
      });
      if (node.children && node.children.length > 0) {
        flat = flat.concat(flattenPermissions(node.children));
      }
    });
    return flat;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // mapping dari state ke format API
      const flattened = flattenPermissions(permissions);

      const payload = {
        access: flattened.map(perm => ({
          menu_id: perm.menu_id,
          can_read: perm.can_read,
          can_create: perm.can_create,
          can_update: perm.can_update,
          can_delete: perm.can_delete
        }))
      };

      console.log("Submit payload:", payload);

      const res = await updateItemJSON(`role-access`, roleId, payload, 'PATCH');
      showSuccessToast("Role Access successfully updated!");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to save permissions.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderTree = (nodes: Permission[], level = 0): React.ReactNode[] => {
    return nodes.flatMap(node => {
      const isParent = node.children && node.children.length > 0;

      const row = (
        <tr key={node.menu_id} className="hover:bg-gray-50">
          <td className="border p-2 font-semibold" style={{ paddingLeft: `${level + 20}px` }}>
            {node.menu_name}
          </td>
          {isParent ? (
            <>
              <td className="border p-2 text-center" colSpan={4}>
                <span className="text-gray-500 italic">Parent menu - no access control</span>
              </td>
            </>
          ) : (
            <>
              <td className="border p-2 text-center">
                <input type="checkbox" checked={node.can_read} onChange={() => handleToggle(node.menu_id, "can_read")} />
              </td>
              <td className="border p-2 text-center">
                <input type="checkbox" checked={node.can_create} onChange={() => handleToggle(node.menu_id, "can_create")} />
              </td>
              <td className="border p-2 text-center">
                <input type="checkbox" checked={node.can_update} onChange={() => handleToggle(node.menu_id, "can_update")} />
              </td>
              <td className="border p-2 text-center">
                <input type="checkbox" checked={node.can_delete} onChange={() => handleToggle(node.menu_id, "can_delete")} />
              </td>
            </>
          )}
        </tr>
      );

      const children = isParent ? renderTree(node.children ?? [], 30) : [];

      return [row, ...children];
    });
  };

  return (
    <>
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 mb-1 text-blue-600 hover:text-blue-800 transition m-4"
      >
        <FaArrowLeft />
        Back
      </button>
      <div className="bg-white p-6 rounded-md shadow m-4">

        <h1 className="text-2xl font-semibold mb-6">Role Access Management</h1>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2 text-left">Menu</th>
                <th className="border p-2">Read</th>
                <th className="border p-2">Create</th>
                <th className="border p-2">Update</th>
                <th className="border p-2">Delete</th>
              </tr>
            </thead>
            <tbody>
              {!isLoading && renderTree(permissions)}
            </tbody>
          </table>
        </div>
        <button
          className="mt-6 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300 transition"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Permissions"}
        </button>
      </div>
    </>

  );
};

export default RoleAccessPage;
