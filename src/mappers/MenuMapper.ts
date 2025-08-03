
import { ApiMenu } from "@/types/apiTypes";
import { Menu } from "@/types/Menu";

export const mapApiToMenu = (data: ApiMenu): Menu => ({
    menuId: data.id,
    menuName: data.name,
    urlMenu: data.url,
    description: data.description || "", // assuming description is optional
    sortOrder: data.sort_order,
    parentId: data.parent_id,
    parentName: data.parent_name || "",
    isHidden: data.is_hidden || false,
    menuGroupId: data.menu_group_id || null, // optional for menus not in a group
});