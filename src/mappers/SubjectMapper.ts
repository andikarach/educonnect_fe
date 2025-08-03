
import { ApiSubject } from "@/types/apiTypes";
import { Subject } from "@/types/Subject";

export const mapApiToSubject = (data: ApiSubject): Subject => ({
    subjectId: data.id,
    subjectName: data.name,
    teacherId: data.teacher_id,
    teacherName: data.teacher_name || "", // assuming teacher_name is optional
});
