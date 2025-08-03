
import { ApiUser } from "@/types/apiTypes";
import { User } from "@/types/User";

export const mapApiToUser = (data: ApiUser): User => ({
    userId: data.id,
    username: data.username,
    password: data.password,
    firstName: data.first_name,
    lastName: data.last_name,
    fullname: data.first_name + " " + data.last_name,
    email: data.email,
    roleId: data.role_id,
    roleName: data.role_name || ""
});
