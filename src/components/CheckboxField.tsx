'use client'

import { FieldError } from "react-hook-form";

type CheckboxFieldProps = {
    label: string;
    register: any;
    name: string;
    error?: FieldError;
    defaultChecked?: boolean;
    checkboxProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

const CheckboxField = ({
    label,
    register,
    name,
    error,
    defaultChecked,
    checkboxProps,
}: CheckboxFieldProps) => {
    return (
        <div className="flex items-center gap-2">
            <input
                type="checkbox"
                {...register(name)}
                defaultChecked={defaultChecked}
                className="w-4 h-4 text-groYellow border-gray-300 rounded"
                {...checkboxProps}
            />
            <label className="text-sm text-gray-700">{label}</label>
            {error?.message && (
                <p className="text-xs text-red-400">{error.message.toString()}</p>
            )}
        </div>
    );
};

export default CheckboxField;
