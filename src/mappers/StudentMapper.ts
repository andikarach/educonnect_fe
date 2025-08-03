
import { ApiStudent } from "@/types/apiTypes";
import { Student } from "@/types/Student";

export const mapApiToStudent = (data: ApiStudent): Student => ({
    studentId: data.id,
    studentName: data.first_name + " " + (data.last_name ?? ''),
    classId: data.class_id,
    className: data.class_name,
    firstName: data.first_name,
    lastName: data.last_name,
    gender: data.gender,
    dateOfBirth: data.date_of_birth,
    address: data.address,
    userId: data.user_id
});
