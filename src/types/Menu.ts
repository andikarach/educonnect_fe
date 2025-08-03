
export type Menu = {
    menuId: string;
    menuName: string;
    description: string;
    urlMenu: string;
    sortOrder: number;
    parentId: number | null;
    menuGroupId: number | null; // optional for menus not in a group
    parentName?: string; // optional for nested menus
    isHidden?: boolean; // optional for hidden menus
};
