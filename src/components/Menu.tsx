import { role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { logout } from "@/utils/auth";
const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "/home.png",
        label: "Home",
        href: "/",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/teacher.png",
        label: "Teacher",
        href: "/teacher",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/parent.png",
        label: "Inventory",
        href: "/list/parents",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/parent.png",
        label: "Customers",
        href: "/list/parents",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/subject.png",
        label: "Schedule",
        href: "/shipping",
        visible: ["admin"],
      },
      {
        icon: "/class.png",
        label: "Management",
        href: "/management/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/class.png",
        label: "Property",
        href: "/property/list",
        visible: ["admin", "teacher"],
      },
    ],
  },
  {
    title: "Master Data",
    items: [
      {
        icon: "/teacher.png",
        label: "Bank",
        href: "/bank/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/parent.png",
        label: "National Holiday",
        href: "/national-holiday/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/teacher.png",
        label: "Menus",
        href: "/menu/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/student.png",
        label: "Roles",
        href: "/role/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/teacher.png",
        label: "Academic Year",
        href: "/academic-year/list",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/parent.png",
        label: "Facility Type",
        href: "/facility-type/list",
        visible: ["admin", "teacher"],
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: "/profile.png",
        label: "Profile",
        href: "/profile",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/setting.png",
        label: "Settings",
        href: "/settings",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/logout.png",
        label: "Logout",
        href: "/sign-out",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
];

const Menu = () => {
  return (
    <div className='mt-4 text-sm'>
      {menuItems.map(i => (
        <div className='flex flex-col gap-2' key={i.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">{i.title}</span>
          {i.items.map((item) => {
            if (item.visible.includes(role)) {
              return <Link href={item.href} key={item.label} className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 md:px-2 rounded-md hover:bg-groSkyLight">
                <Image src={item.icon} alt="" width={20} height={20} />
                <span className="hidden lg:block">{item.label}</span>
              </Link>
            }
          })}
        </div>
      ))}
    </div>
  )
}

export default Menu