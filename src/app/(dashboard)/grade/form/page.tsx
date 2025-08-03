'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "@/components/InputField";
import { useEffect, useState } from "react";
import { createItemJSON, fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { Grade } from "@/types/Grade";
import { mapApiToGrade } from "@/mappers/GradeMapper";
import SelectField from "@/components/SelectField";
import { Student } from "@/types/Student";
import { Subject } from "@/types/Subject";
import { mapApiToStudent } from "@/mappers/StudentMapper";
import { mapApiToSubject } from "@/mappers/SubjectMapper";
import { showSuccessToast } from "@/utils/toast";

const schema = z.object({
  student_id: z.coerce.number().min(1, { message: 'Please select a student' }),
  subject_id: z.coerce.number().min(1, { message: 'Please select a subject' }),
  score: z
    .string()
    .min(1, { message: 'Score is required' })
    .max(10, { message: 'Score must be at most 10 characters long' })
});

type FormInputs = {
  student_id: number;
  subject_id: number;
  score: string;
};

type Inputs = z.infer<typeof schema>;

const GradeForm = ({
  type,
  dataId,
  onSuccess,
}: {
  type: "create" | "update";
  dataId?: string | number;
  onSuccess?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [dropdownStudent, setDropdownStudent] = useState<any[]>([]);
  const [dropdownSubject, setDropdownSubject] = useState<any[]>([]);
  const [defaultValues, setDefaultValues] = useState<FormInputs>({
    student_id: 0,
    subject_id: 0,
    score: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  useEffect(() => {
    if (type === "update" && dataId) {
      const fetchItem = async () => {
        setLoading(true);
        try {
          const data = await fetchSingleData<Grade>(`grade/${dataId}`, mapApiToGrade);
          setDefaultValues({
            student_id: data.studentId,
            subject_id: data.subjectId,
            score: data.score
          });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch grade data");
        } finally {
          setLoading(false);
        }
      };
      fetchItem();
    }
  }, [type, dataId]);

  useEffect(() => {
    fetchStudentOptions();
    fetchSubjectOptions();
    reset(defaultValues);
  }, [defaultValues, reset]);

  const fetchStudentOptions = async () => {
    try {
      const { data } = await fetchData<Student>(`student`, mapApiToStudent);
      setDropdownStudent(
        data.map((item) => ({
          label: item.studentName,
          value: item.studentId,
        }))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to fetch students");
    }
  };

  const fetchSubjectOptions = async () => {
    try {
      const { data } = await fetchData<Subject>(`subject`, mapApiToSubject);
      setDropdownSubject(
        data.map((item) => ({
          label: item.subjectName,
          value: item.subjectId,
        }))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to fetch subjects");
    }
  };

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    const payload = {
      student_id: formData.student_id,
      subject_id: formData.subject_id,
      score: formData.score,
    };

    try {
      if (type === "create") {
        await createItemJSON(`/grade`, payload);
      } else if (type === "update" && dataId) {
        await updateItemJSON(`/grade`, dataId, payload);
      }

      showSuccessToast("Grade submitted successfully", onSuccess)

    } catch (error) {
      console.error(error);
      alert("Failed to submit grade");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create New Grade" : "Update Grade"}
      </h1>

      <SelectField
        label="Student"
        name="student_id"
        options={dropdownStudent}
        register={register}
        error={errors.student_id}
      />

      <SelectField
        label="Subject"
        name="subject_id"
        options={dropdownSubject}
        register={register}
        error={errors.subject_id}
      />

      <InputField
        label="Score"
        name="score"
        register={register}
        error={errors.score}
        placeholder="Enter score (e.g., 85, A, B+)"
      />

      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default GradeForm;
