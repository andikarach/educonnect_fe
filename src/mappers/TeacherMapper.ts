
import { ApiTeacher } from "@/types/apiTypes";
import { Teacher } from "@/types/Teacher";

export const mapApiToTeacher = (data: ApiTeacher): Teacher => ({
    teacherId: data.id,
    teacherName: data.first_name + " " + (data.last_name ?? ''),
    nip: data.nip,
    firstName: data.first_name,
    lastName: data.last_name,
    gender: data.gender,
    dateOfBirth: data.date_of_birth,
    address: data.address,
    phone: data.phone,
    email: data.email

});
