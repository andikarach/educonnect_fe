
import { ApiGrade } from "@/types/apiTypes";
import { Grade } from "@/types/Grade";

export const mapApiToGrade = (data: ApiGrade): Grade => ({
    gradeId: data.id,
    studentId: data.student_id,
    studentName: data.student_name || "", // assuming student_name is optional
    subjectId: data.subject_id,
    subjectName: data.subject_name || "", // assuming subject_name is optional
    score: data.score || "", // assuming score is optional
});
