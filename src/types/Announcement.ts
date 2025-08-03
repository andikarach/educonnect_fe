
export type Announcement = {
    id: string;
    title: string;
    content: string;
    target_role: string;
    target_class_id: number | null;
    expires_at: string;
};
