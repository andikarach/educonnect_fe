import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as FaIcons from "react-icons/fa";
import { renderIcon } from "@/utils/render";

export type MenuItem = {
  icon: string;
  label: string;
  href: string | null;
  visible: string[];
  children: MenuItem[];
};

export type SidebarGroup = {
  title: string;
  items: MenuItem[];
};

type Props = {
  menuData: SidebarGroup[];
};

export default function SidebarMenu({ menuData }: Props) {
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const renderItems = (items: MenuItem[], depth = 0) =>
    items.map((item) => {
      const hasChildren = item.children && item.children.length > 0;
      const isOpen = openMenus[item.label];

      return (
        <div key={item.label}>
          <div
            className={`flex items-center justify-between cursor-pointer px-4 py-2 hover:bg-gray-100 ${depth > 0 ? "pl-8" : ""
              }`}
            onClick={() => hasChildren && toggleMenu(item.label)}
          >
            {item.href && !hasChildren ? (
              <Link
                href={item.href}
                className="flex items-center flex-grow text-sm text-gray-700"
              >
                {renderIcon(item.icon)}
                {item.label}
              </Link>
            ) : (
              <div className="flex items-center flex-grow text-sm text-gray-700">
                {renderIcon(item.icon)}
                {item.label}
              </div>
            )}

            {hasChildren && (
              <span className="text-xs">
                {isOpen ? <FaIcons.FaChevronDown /> : <FaIcons.FaChevronRight />}
              </span>
            )}
          </div>

          {hasChildren && isOpen && (
            <div>{renderItems(item.children, depth + 1)}</div>
          )}
        </div>
      );
    });

  return (
    <div className="w-full text-sm">
      {menuData.map((group) => (
        <div key={group.title} className="mb-2">
          <div className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase">
            {group.title}
          </div>
          {renderItems(group.items)}
        </div>
      ))}
    </div>
  );
}
