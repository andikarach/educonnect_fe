
import { ApiAcademicYear } from "@/types/apiTypes";
import { AcademicYear } from "@/types/AcademicYear";

export const mapApiToAcademicYear = (data: ApiAcademicYear): AcademicYear => ({
    academicYearId: data.id,
    academicYearName: data.name,
});
