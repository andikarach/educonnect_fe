
import { ApiRole } from "@/types/apiTypes";
import { Role } from "@/types/Role";

export const mapApiToRole = (data: ApiRole): Role => ({
    roleId: data.id,
    roleName: data.name,
    description: data.description
});
