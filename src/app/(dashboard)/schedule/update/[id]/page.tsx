'use client';

import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import { fetchData, fetchSingleData, updateItemJSON } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

const schema = z.object({
  class_id: z
    .string()
    .min(1, { message: 'Class is required' }),
  subject_id: z
    .string()
    .min(1, { message: 'Subject is required' }),
  day: z
    .string()
    .min(1, { message: 'Day is required' }),
  start_time: z
    .string()
    .min(1, { message: 'Start time is required' })
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Start time must be in HH:MM format' }),
  end_time: z
    .string()
    .optional()
    .refine((val) => !val || /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(val), {
      message: 'End time must be in HH:MM format'
    }),
});

type Inputs = z.infer<typeof schema>;

const UpdateSchedulePage = ({ params }: { params: { id: string } }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [classOptions, setClassOptions] = useState<{ label: string; value: string }[]>([]);
  const [subjectOptions, setSubjectOptions] = useState<{ label: string; value: string }[]>([]);

  const dayOptions = [
    { label: 'Monday', value: 'monday' },
    { label: 'Tuesday', value: 'tuesday' },
    { label: 'Wednesday', value: 'wednesday' },
    { label: 'Thursday', value: 'thursday' },
    { label: 'Friday', value: 'friday' },
    { label: 'Saturday', value: 'saturday' },
    { label: 'Sunday', value: 'sunday' },
  ];

  // Watch start_time to validate end_time
  const startTime = watch('start_time');

  // Helper function to format time from API response
  const formatTimeForInput = (timeStr: string | null | undefined): string => {
    if (!timeStr) return '';
    
    // If it's already in HH:MM format, return as is
    if (/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeStr)) {
      return timeStr;
    }
    
    // If it's in HH:MM:SS format, extract HH:MM
    if (/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/.test(timeStr)) {
      return timeStr.substring(0, 5);
    }
    
    return '';
  };

  useEffect(() => {
    const fetchOptionsAndData = async () => {
      try {
        setLoading(true);
        
        // Fetch classes, subjects options, and schedule data
        const [classesResponse, subjectsResponse, scheduleData] = await Promise.all([
          fetchData('class?all=true'),
          fetchData('subject?all=true'),
          fetchSingleData<any>(`schedule/${params.id}`)
        ]);

        // Set class options
        const classOpts = classesResponse.data.map((cls: any) => ({
          label: cls.name,
          value: cls.id.toString()
        }));
        setClassOptions(classOpts);

        // Set subject options
        const subjectOpts = subjectsResponse.data.map((subject: any) => ({
          label: subject.name,
          value: subject.id.toString()
        }));
        setSubjectOptions(subjectOpts);

        // Set form values with existing data
        if (scheduleData) {
          console.log('Schedule data from API:', scheduleData); // Debug log
          setValue('class_id', scheduleData.class_id?.toString() || '');
          setValue('subject_id', scheduleData.subject_id?.toString() || '');
          setValue('day', scheduleData.day || '');
          setValue('start_time', formatTimeForInput(scheduleData.start_time));
          setValue('end_time', formatTimeForInput(scheduleData.end_time));
        }

      } catch (error) {
        console.error('Error fetching data:', error);
        showErrorToast('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchOptionsAndData();
  }, [params.id, setValue]);

  const backToList = () => router.push("/schedule");

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    setIsSubmitting(true);

    // Validate end_time is after start_time if provided
    if (formData.end_time && formData.start_time) {
      const startTimeMinutes = timeToMinutes(formData.start_time);
      const endTimeMinutes = timeToMinutes(formData.end_time);
      
      // Fixed: end_time should be AFTER start_time (greater than)
      if (endTimeMinutes <= startTimeMinutes) {
        showErrorToast('End time must be after start time');
        setIsSubmitting(false);
        return;
      }
    }

    const payload = {
      class_id: parseInt(formData.class_id),
      subject_id: parseInt(formData.subject_id),
      day: formData.day,
      start_time: formData.start_time,
      end_time: formData.end_time || null,
    };
    console.log('Form data being submitted:', formData);

    try {
      const result = await updateItemJSON<any>("schedule", params.id, payload);
      if (result.status) {
        showSuccessToast("Schedule successfully updated!", backToList);
      }
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to update schedule");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper function to convert time string to minutes for comparison
  const timeToMinutes = (timeStr: string): number => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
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
        <h1 className="hidden md:block text-xl font-semibold">Update Schedule</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <button 
            onClick={backToList}
            className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full hover:bg-yellow-500 transition-colors"
          >
            <Image src="/logout.png" alt="back" width={14} height={14} />
          </button>
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300" />

      {/* CONTENT */}
      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectField
            label="Class *"
            name="class_id"
            register={register}
            options={classOptions}
            error={errors.class_id}
          />

          <SelectField
            label="Subject *"
            name="subject_id"
            register={register}
            options={subjectOptions}
            error={errors.subject_id}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SelectField
            label="Day *"
            name="day"
            register={register}
            options={dayOptions}
            error={errors.day}
          />

          <InputField
            label="Start Time *"
            type="time"
            name="start_time"
            register={register}
            error={errors.start_time}
          />

          <InputField
            label="End Time"
            type="time"
            name="end_time"
            register={register}
            error={errors.end_time}
          />
        </div>

        <div className="flex gap-4 mt-4">
          <button
            type="button"
            onClick={backToList}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Updating..." : "Update Schedule"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateSchedulePage;
