'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import TextareaField from "@/components/TextareaField";
import { createItemJSON, fetchData } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

const schema = z.object({
  title: z
    .string()
    .min(3, { message: 'Assignment title must be at least 3 characters long' })
    .max(100, { message: 'Assignment title must be at most 100 characters long' }),
  description: z
    .string()
    .min(10, { message: 'Description must be at least 10 characters long' }),
  subject_id: z
    .string()
    .min(1, { message: 'Please select a subject' }),
  class_id: z
    .string()
    .min(1, { message: 'Please select a class' }),
  deadline: z
    .string()
    .min(1, { message: 'Please select a deadline' }),
});

type Inputs = z.infer<typeof schema>;

const CreateAssignmentPage = ({
  type,
  data,
  onSuccess,
}: {
  type: "create";
  data?: any;
  onSuccess?: () => void;
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subjects, setSubjects] = useState<Array<{ label: string; value: string }>>([]);
  const [classes, setClasses] = useState<Array<{ label: string; value: string }>>([]);
  const [loading, setLoading] = useState(true);

  // Fetch subjects and classes data
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setLoading(true);
        
        // Fetch subjects
        const subjectsResponse = await fetchData('subject?all=true');
        const subjectOptions = subjectsResponse.data.map((subject: any) => ({
          label: subject.name,
          value: subject.id.toString(),
        }));
        setSubjects(subjectOptions);

        // Fetch classes
        const classesResponse = await fetchData('class?all=true');
        const classOptions = classesResponse.data.map((classItem: any) => ({
          label: classItem.name,
          value: classItem.id.toString(),
        }));
        setClasses(classOptions);
      } catch (error) {
        console.error('Error fetching options:', error);
        showErrorToast('Failed to load form options');
      } finally {
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);

    const payload = {
      title: formData.title,
      description: formData.description,
      subject_id: parseInt(formData.subject_id),
      class_id: parseInt(formData.class_id),
      deadline: formData.deadline,
    };

    try {
      const result = await createItemJSON<any>("assignment", payload);
      if (result.status) {
        showSuccessToast("Assignment successfully created!", backToAssignment);
      }
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to submit assignment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const backToAssignment = () => router.push("/assignment");

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      {/* TOP */}
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Create Assignment</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Link href="/assignment" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
            <Image src="/logout.png" alt="" width={14} height={14} />
          </Link>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Title"
          name="title"
          register={register}
          error={errors.title}
        />

        <TextareaField
          label="Description"
          name="description"
          register={register}
          error={errors.description}
        />

        <SelectField
          label="Subject"
          name="subject_id"
          register={register}
          options={subjects}
          error={errors.subject_id}
        />

        <SelectField
          label="Class"
          name="class_id"
          register={register}
          options={classes}
          error={errors.class_id}
        />

        <InputField
          label="Deadline"
          name="deadline"
          type="datetime-local"
          register={register}
          error={errors.deadline}
        />

        <button
          className="bg-blue-400 text-white p-2 rounded-md"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Create"}
        </button>
      </form>
    </div>
  );
};

export default CreateAssignmentPage;
