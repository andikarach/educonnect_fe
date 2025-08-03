
import { ApiClass } from "@/types/apiTypes";
import { Class } from "@/types/Class";

export const mapApiToClass = (data: ApiClass): Class => ({
    classId: data.id,
    className: data.name,
    homeroomTeacherId: data.homeroom_teacher_id,
    academicYearId: data.academic_year_id,
    homeroomTeacherName: data.homeroom_teacher_name,
    academicYearName: data.academic_year_name,
    isActive: data.is_active,
});
