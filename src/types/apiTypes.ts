
// AUTO-GENERATED: Do not edit manually
// This file is generated from entities.json

export type ApiRole = {
    id: string;
    name: string;
    description: string;
};

export type ApiMenu = {
    id: string;
    name: string;
    url: string;
    description?: string; // optional for menus without description
    sort_order: number;
    parent_id: number | null;
    parent_name?: string; // optional for nested menus
    is_hidden?: boolean; // optional for hidden menus
    menu_group_id?: number | null; // optional for menu groups
};

export type ApiMenuGroup = {
    id: string;
    name: string;
};


export type ApiRoleAccess = {
    id: string;
    name: string;
};


export type ApiAcademicYear = {
    id: string;
    name: string;
};


export type ApiAnnouncement = {
    id: string;
    name: string;
};


export type ApiAssignment = {
    id: string;
    title: string;
    description: string;
    class_id: number;
    subject_id: number;
    deadline: string;
    class_name: string;
    subject_name: string;
};


export type ApiAssignmentSubmission = {
    id: string;
    name: string;
};


export type ApiClass = {
    id: string;
    name: string;
    homeroom_teacher_id: number | null;
    homeroom_teacher_name: string | null;
    academic_year_id: number | null;
    academic_year_name: string | null;
    is_active: number;
};


export type ApiSchedule = {
    id: string;
    class_id: number;
    class_name: string;
    subject_id: number;
    subject_name: string;
    day: string;
    start_time: string;
    end_time?: string;
    createdAt: string;
    updatedAt: string;
};


export type ApiStudent = {
    id: number;
    class_id: number;
    class_name: string;
    user_id: number;
    first_name: string;
    last_name: string;
    gender: string;
    date_of_birth: string;
    address: string;
};


export type ApiSubject = {
    id: number;
    name: string;
    teacher_id: number;
    teacher_name: string;
};


export type ApiTeacher = {
    id: number;
    first_name: string;
    last_name: string;
    gender: string;
    date_of_birth: string;
    address: string;
    email: string;
    phone: string;
    nip: string;
};

export type ApiTeacherAttendance = {
    id: number;
    teacher_id: number;
    teacher_name: string;
    date: string;
    time_in: string;
    time_out: string;
    description?: string;
}

export type ApiUser = {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    password: string;
    email: string;
    role_id: number;
    role_name: string;
};

export type ApiGrade = {
    id: number;
    student_id: number;
    student_name: string;
    subject_id: number;
    subject_name: string;
    score: string;
}
