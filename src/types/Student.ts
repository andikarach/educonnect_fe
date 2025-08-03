
export type Student = {
    studentId: number;
    studentName: string;
    userId: number | null;
    classId: number;
    className: string;
    firstName: string;
    lastName: string | null;
    gender: string;
    dateOfBirth?: string | null;
    address: string | null;
};
