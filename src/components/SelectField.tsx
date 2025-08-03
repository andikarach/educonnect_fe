'use client'

import { FieldError } from "react-hook-form";

type Option = {
    label: string;
    value: string;
}

type SelectFieldProps = {
    label: string;
    name: string;
    register: any;
    options: Option[];
    defaultValue?: string;
    error?: FieldError;
    selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
    defaultStyle?: string;
}

const SelectField = ({
    label,
    name,
    register,
    options,
    defaultValue,
    error,
    selectProps,
    defaultStyle = "md:w-full",
}: SelectFieldProps) => {
    return (
        <div className={`flex flex-col gap-2 w-full ${defaultStyle}`}>
            <label className="text-xs text-gray-500">{label}</label>
            <select
                {...register(name)}
                defaultValue={defaultValue || ""}
                className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
                {...selectProps}
            >
                <option value="">-- Select --</option>
                {options.map((opt, i) => (
                    <option key={i} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error?.message && (
                <p className="text-xs text-red-400">{error.message.toString()}</p>
            )}
        </div>
    );
};

export default SelectField;
