'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import TextareaField from "@/components/TextareaField";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Assignment } from "@/types/Assignment";
import { fetchSingleData, updateItemJSON, fetchData } from "@/services/api";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import { mapApiToAssignment } from "@/mappers/AssignmentMapper";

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

const AssignmentUpdatePage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subjects, setSubjects] = useState<Array<{ label: string; value: string }>>([]);
  const [classes, setClasses] = useState<Array<{ label: string; value: string }>>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const fetchOptionsAndData = async () => {
      try {
        setLoading(true);
        
        // Fetch subjects and classes options
        const [subjectsResponse, classesResponse, assignmentData] = await Promise.all([
          fetchData('subject?all=true'),
          fetchData('class?all=true'),
          fetchSingleData<any>(`assignment/${params.id}`)
        ]);

        // Set subject options
        const subjectOptions = subjectsResponse.data.map((subject: any) => ({
          label: subject.name,
          value: subject.id.toString(),
        }));
        setSubjects(subjectOptions);

        // Set class options
        const classOptions = classesResponse.data.map((classItem: any) => ({
          label: classItem.name,
          value: classItem.id.toString(),
        }));
        setClasses(classOptions);

        // Map assignment data and set form values
        const mappedAssignment = mapApiToAssignment(assignmentData);
        
        // Format deadline for datetime-local input
        const formattedDeadline = new Date(mappedAssignment.deadline).toISOString().slice(0, 16);
        
        // Set form values
        setValue('title', mappedAssignment.assignmentTitle);
        setValue('description', assignmentData.description || '');
        setValue('subject_id', mappedAssignment.subjectId.toString());
        setValue('class_id', mappedAssignment.classId.toString());
        setValue('deadline', formattedDeadline);

      } catch (error) {
        console.error("Failed to fetch data", error);
        showErrorToast("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchOptionsAndData();
  }, [params.id, setValue]);

  const backToList = () => router.push("/assignment");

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
      const result = await updateItemJSON<any>("assignment", params.id, payload);
      if (result.status) {
        showSuccessToast("Assignment successfully updated!", backToList);
      }
    } catch (error) {
      console.error("Failed to update", error);
      showErrorToast("Failed to update assignment");
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <h1 className="text-xl font-semibold">Update Assignment</h1>
        <Link href="/assignment" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
          <Image src="/logout.png" alt="" width={14} height={14} />
        </Link>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* FORM */}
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
          {isSubmitting ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default AssignmentUpdatePage;
