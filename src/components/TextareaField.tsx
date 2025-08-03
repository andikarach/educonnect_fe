'use client'

import { FieldError } from "react-hook-form";

type TextareaFieldProps = {
    label: string;
    register: any;
    name: string;
    defaultValue?: string;
    error?: FieldError;
    textareaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
    defaultStyle?: string;
}

const TextareaField = ({
    label,
    register,
    name,
    defaultValue,
    error,
    textareaProps,
    defaultStyle = "md:w-full",
}: TextareaFieldProps) => {
    return (
        <div className={`flex flex-col gap-2 w-full ${defaultStyle}`}>
            <label className="text-xs text-gray-500">{label}</label>
            <textarea
                {...register(name)}
                defaultValue={defaultValue}
                className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
                {...textareaProps}
            />
            {error?.message && (
                <p className="text-xs text-red-400">{error.message.toString()}</p>
            )}
        </div>
    );
};

export default TextareaField;
