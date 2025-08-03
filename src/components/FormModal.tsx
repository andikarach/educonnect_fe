'use client'

import Image from "next/image";
import { useState } from "react";
import { deleteItem } from "@/services/api";
import dynamic from "next/dynamic";
import { Bounce, toast } from "react-toastify";
import { showErrorToast } from "@/utils/toast";
import { FaTrashAlt, FaPenAlt } from "react-icons/fa";
import GradeForm from "@/app/(dashboard)/grade/form/page";


const AcademicYearForm = dynamic(() => import("../app/(dashboard)/academic-year/form/page"), { loading: () => <h1>Loading...</h1> });
const Announcement = dynamic(() => import("../app/(dashboard)/announcement/form/page"), { loading: () => <h1>Loading...</h1> });

const Class = dynamic(() => import("../app/(dashboard)/class/form/page"), { loading: () => <h1>Loading...</h1> });

const Subject = dynamic(() => import("../app/(dashboard)/subject/form/page"), { loading: () => <h1>Loading...</h1> });

const MenuForm = dynamic(() => import("../app/(dashboard)/menu/form/page"), { loading: () => <h1>Loading...</h1> });
const RoleForm = dynamic(() => import("../app/(dashboard)/role/form/page"), { loading: () => <h1>Loading...</h1> });
// const FacilityTypeForm = dynamic(() => import("../app/(dashboard)/facility-type/form/FacilityTypeForm"), { loading: () => <h1>Loading...</h1> });
// const NationalHolidayForm = dynamic(() => import("../app/(dashboard)/national-holiday/form/NationalHolidayForm"), { loading: () => <h1>Loading...</h1> });

type FormMap = {
    [key: string]: (type: "create" | "update", dataId?: number | string, onSuccess?: () => void) => JSX.Element;
};

const forms: FormMap = {
    "academic-year": (type, dataId, onSuccess) => <AcademicYearForm type={type} dataId={dataId} onSuccess={onSuccess} />,
    "announcement": (type, dataId, onSuccess) => <Announcement type={type} dataId={dataId} onSuccess={onSuccess} />,
    "class": (type, dataId, onSuccess) => <Class type={type} dataId={dataId} onSuccess={onSuccess} />,
    "subject": (type, dataId, onSuccess) => <Subject type={type} dataId={dataId} onSuccess={onSuccess} />,
    "teacher": (type, dataId, onSuccess) => <Subject type={type} dataId={dataId} onSuccess={onSuccess} />,
    menu: (type, dataId, onSuccess) => <MenuForm type={type} dataId={dataId} onSuccess={onSuccess} />,
    role: (type, dataId, onSuccess) => <RoleForm type={type} dataId={dataId} onSuccess={onSuccess} />,
    "grade": (type, dataId, onSuccess) => <GradeForm type={type} dataId={dataId} onSuccess={onSuccess} />
};

const FormModal = ({ table, type, dataId, onSuccess }: {
    table: "academic-year" | "announcement" | "class" | "subject" | "student" | "role" | "menu" | "teacher" | "assignment" | "schedule" | "grade" | "user";
    type: "create" | "update" | "delete";
    dataId?: any;
    onSuccess?: () => void;

}) => {
    const size = type === "create" ? "w-8 h-8" : "w-7 h-7"
    const bgColor = type === "create" ? "bg-groYellow" : type === "update" ? "bg-groYellow" : "bg-groPurple"
    const [open, setOpen] = useState(false)

    const handleDelete = async () => {
        try {
            await deleteItem(table, dataId!);
            setOpen(false);
            toast.success('Item Successfully Deleted!', {
                position: "top-right",
                autoClose: 500,
                theme: "light",
                transition: Bounce,
                onClose: () => {
                    onSuccess?.();
                }
            });
        } catch (error) {
            console.error(error);
            showErrorToast("Failed to delete item");
        }
    };

    const Form = () => {
        return type === 'delete' && dataId ? (
            <form className="p-6 flex flex-col gap-6 text-center">
                <div className="flex flex-col items-center gap-2">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Delete Confirmation
                    </h2>
                    <p className="text-sm text-gray-600">
                        All data will be lost. Are you sure you want to delete this data?
                    </p>
                </div>

                <div className="flex justify-center gap-4 mt-4">
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </form>
        ) : type === 'create' || type === 'update' ? (
            forms[table](type, dataId, () => {
                onSuccess?.();
                setOpen(false)
            })
        ) : "Form Not Found"
    }

    return (
        <>
            <button
                className={`${size} flex items-center justify-center rounded-full transition 
                    ${type === "delete"
                        ? "bg-red-500 hover:bg-red-600" : type === "update"
                        ? "bg-yellow-500 hover:bg-yellow-600" : bgColor
                    }
                `}
                onClick={() => setOpen(true)}
            >
                {type === "delete" ? (
                    <FaTrashAlt size={16} />
                ) : type === "update" ? (
                    <FaPenAlt size={16} />
                ) : (
                    <Image src={`/${type}.png`} alt="" width={16} height={16} />
                )}
            </button>
            {open && (
                <div className="w-screen h-screen absolute left-0 top-0 bg-black bg-opacity-60 z-50 flex justify-center items-center">
                    <div className="bg-white rounded-md p-4 m-5 relative w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%] custom-scroll">
                        <Form />
                        <div className="absolute top-4 right-4 cursor-pointer" onClick={() => setOpen(false)}>
                            <Image src="/close.png" alt="" width={14} height={14} />
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default FormModal