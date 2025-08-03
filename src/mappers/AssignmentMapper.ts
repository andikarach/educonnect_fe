
import { ApiAssignment } from "@/types/apiTypes";
import { Assignment } from "@/types/Assignment";

export const mapApiToAssignment = (data: ApiAssignment): Assignment => ({
    assignmentId: data.id,
    assignmentTitle: data.title,
    subjectId: data.subject_id,
    classId: data.class_id,
    deadline: data.deadline,
    subjectName: data.subject_name,
    className: data.class_name
});
