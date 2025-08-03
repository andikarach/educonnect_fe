'use client'
import Image from "next/image";

const FileUploadField = ({
  label,
  onChange,
  previewUrl,
  defaultUrl,
}: {
  label: string;
  onChange: (file: File) => void;
  previewUrl?: string | null;
  defaultUrl?: string | null;
}) => {
  const imageSrc = previewUrl || defaultUrl;

  return (
    <div className="flex flex-col gap-2 w-full md:w-1/4">
      <label htmlFor="logo" className="text-xs text-gray-500 flex items-center gap-2 cursor-pointer">
        <Image src="/upload.png" alt="" width={28} height={28} />
        <span>{label}</span>
      </label>
      <input
        type="file"
        id="logo"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange(file);
        }}
      />
      {imageSrc && (
        <Image src={imageSrc} alt="preview logo" width={100} height={100} />
      )}
    </div>
  );
};

export default FileUploadField;