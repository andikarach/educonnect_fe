
        import { ApiRoleAccess } from "@/types/apiTypes";
        import { RoleAccess } from "@/types/RoleAccess";

        export const mapApiToRoleAccess = (data: ApiRoleAccess): RoleAccess => ({
            roleAccessId: data.id,
            roleAccessName: data.name,
        });
  