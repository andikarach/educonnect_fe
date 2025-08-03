'use client'

import { FieldError } from "react-hook-form";

type Option = {
    label: string;
    value: string | number;
};

type RadioGroupFieldProps = {
    label?: string;
    name: string;
    options: Option[];
    register: any;
    error?: FieldError;
    defaultValue?: string | number;
    radioProps?: React.InputHTMLAttributes<HTMLInputElement>;
};

const RadioGroupField = ({
    label,
    name,
    options,
    register,
    error,
    defaultValue,
    radioProps,
}: RadioGroupFieldProps) => {
    return (
        <div className="flex flex-col gap-1">
            {label && <p className="text-sm text-gray-700 mb-1">{label}</p>}
            <div className="flex flex-col gap-2">
                {options.map((option, idx) => (
                    <label key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <input
                            type="radio"
                            value={option.value}
                            defaultChecked={option.value === defaultValue}
                            {...register(name)}
                            className="w-4 h-4 text-groYellow border-gray-300"
                            {...radioProps}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
            {error?.message && (
                <p className="text-xs text-red-400">{error.message.toString()}</p>
            )}
        </div>
    );
};

export default RadioGroupField;
