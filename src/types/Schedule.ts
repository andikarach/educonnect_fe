
export type Schedule = {
    scheduleId: string;
    classId: number;
    className: string;
    subjectId: number;
    subjectName: string;
    day: string;
    startTime: string;
    endTime?: string;
    createdAt: string;
    updatedAt: string;
};