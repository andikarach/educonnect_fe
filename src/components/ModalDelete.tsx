"use client";

import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import { deleteItem } from "@/services/api";
import Image from "next/image";
type ModalDeleteProps = {
    table: string;
    id: string | number;
    type: "delete";
    onSuccess?: () => void;
};

export default function ModalDelete({ table, id, type, onSuccess }: ModalDeleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        setLoading(true);
        try {
            const result = await deleteItem(table, id);
            if (result.status) {
                showSuccessToast("Item deleted successfully");
                onSuccess?.();
                setIsOpen(false);
            } else {
                throw new Error("Delete failed");
            }
        } catch (err) {
            console.error(err);
            showErrorToast("Failed to delete item");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>

            <button
                className="w-7 h-7 flex items-center justify-center rounded-full bg-groPurple"
                onClick={() => setIsOpen(true)}
            >
                <Image src="/delete.png" alt="" width={16} height={16} />
            </button>

            <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
                <div className="fixed inset-0 bg-black/25" aria-hidden="true" />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <div className="bg-white rounded p-6">
                        <h2 className="text-lg font-semibold">Delete Confirmation</h2>

                        <p className="text-sm text-gray-500">
                            Are you sure you want to delete this item?
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                className="px-4 py-2 text-sm rounded bg-gray-200 hover:bg-gray-300"
                                onClick={() => setIsOpen(false)}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-4 py-2 text-sm rounded bg-red-500 text-white hover:bg-red-600"
                                onClick={handleDelete}
                                disabled={loading}
                            >
                                {loading ? "Menghapus..." : "Hapus"}
                            </button>
                        </div>
                    </div>
                </div>
            </Dialog>
        </>
    );
}
