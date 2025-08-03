
import { ApiSchedule } from "@/types/apiTypes";
import { Schedule } from "@/types/Schedule";

export const mapApiToSchedule = (data: ApiSchedule): Schedule => ({
    scheduleId: data.id,
    classId: data.class_id,
    className: data.class_name,
    subjectId: data.subject_id,
    subjectName: data.subject_name,
    day: data.day,
    startTime: data.start_time,
    endTime: data.end_time,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
});