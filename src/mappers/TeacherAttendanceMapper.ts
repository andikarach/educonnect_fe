
import { ApiTeacherAttendance } from "@/types/apiTypes";
import { TeacherAttendance } from "@/types/TeacherAttendance";

export const mapApiToTeacherAttendance = (data: ApiTeacherAttendance): TeacherAttendance => ({
    teacherAttendanceId: data.id,
    teacherId: data.teacher_id,
    teacherName: data.teacher_name,
    attendanceDate: data.date,
    timeIn: data.time_in,
    timeOut: data.time_out,
    description: data.description || ""

});
