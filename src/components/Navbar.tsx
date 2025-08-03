'use client'
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
    const router = useRouter();
    const [sessionName, setSessionName] = useState("");
    const [sessionEmail, setSessionEmail] = useState("");
    const [role, setRole] = useState("Administrator");
    // Dropdown states
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [showMessageDropdown, setShowMessageDropdown] = useState(false);
    const [showAnnouncementDropdown, setShowAnnouncementDropdown] = useState(false);

    const messageRef = useRef<HTMLDivElement>(null);
    const announcementRef = useRef<HTMLDivElement>(null);
    const userRef = useRef<HTMLDivElement>(null);

    const messages = [
        { id: 1, text: "New message from A" },
        { id: 2, text: "Project update available" },
        { id: 3, text: "Reminder: meeting 3PM" },
        { id: 4, text: "Support ticket replied" },
        { id: 5, text: "Team chat summary" },
    ];

    const announcements = [
        { id: 1, text: "System maintenance Sunday" },
        { id: 2, text: "New feature released" },
        { id: 3, text: "Policy update posted" },
        { id: 4, text: "Happy holiday!" },
        { id: 5, text: "Security tips update" },
    ];

    useEffect(() => {
        const storedName = localStorage.getItem("name");
        const storedEmail = localStorage.getItem("email");
        if (storedName) {
            setSessionName(storedName);
        }

        if (storedEmail) {
            setSessionEmail(storedEmail);
        }

    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                !messageRef.current?.contains(e.target as Node) &&
                !announcementRef.current?.contains(e.target as Node) &&
                !userRef.current?.contains(e.target as Node)
            ) {
                setShowMessageDropdown(false);
                setShowAnnouncementDropdown(false);
                setShowUserDropdown(false);
            }
        };
        // Attach the event listener
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="flex items-center justify-between p-4 relative">
            {/* SEARCH BAR */}
            <div className="hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2">
                <Image src="/search.png" alt="search" width={14} height={14} />
                <input
                    type="text"
                    placeholder="Search..."
                    className="w-[200px] p-2 bg-transparent outline-none"
                />
            </div>

            {/* ICONS AND USER */}
            <div className="flex items-center gap-6 justify-end w-full relative z-50">
                {/* Message Icon */}
                <div ref={messageRef} className="relative">
                    <div
                        className="bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer"
                        onClick={() => {
                            setShowMessageDropdown(!showMessageDropdown);
                            setShowAnnouncementDropdown(false);
                            setShowUserDropdown(false);
                        }}
                    >
                        <Image src="/message.png" alt="message" width={20} height={20} />
                    </div>
                    {showMessageDropdown && (
                        <div className="absolute top-12 right-0 bg-white shadow-md rounded-md p-4 w-64 z-50 text-sm transition-all duration-200 scale-95 origin-top-right">
                            <h4 className="text-sm font-medium mb-2">Latest Messages</h4>
                            <ul className="text-xs text-gray-700 max-h-48 overflow-auto">
                                {messages.map((msg) => (
                                    <li key={msg.id} className="border-b py-1">{msg.text}</li>
                                ))}
                            </ul>
                            <button
                                className="text-purple-600 text-xs mt-2 underline"
                                onClick={() => router.push('/messages')}
                            >
                                See More
                            </button>
                        </div>
                    )}
                </div>

                {/* Announcement Icon */}
                <div ref={announcementRef} className="relative">
                    <div
                        className="bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative"
                        onClick={() => {
                            setShowAnnouncementDropdown(!showAnnouncementDropdown);
                            setShowMessageDropdown(false);
                            setShowUserDropdown(false);
                        }}
                    >
                        <Image src="/announcement.png" alt="announcement" width={20} height={20} />
                        <div className="absolute -top-3 -right-3 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs">9</div>
                    </div>
                    {showAnnouncementDropdown && (
                        <div className="absolute top-12 right-0 bg-white shadow-md rounded-md p-4 w-64 z-50 text-sm transition-all duration-200 scale-95 origin-top-right">
                            <h4 className="text-sm font-medium mb-2">Latest Announcements</h4>
                            <ul className="text-xs text-gray-700 max-h-48 overflow-auto">
                                {announcements.map((ann) => (
                                    <li key={ann.id} className="border-b py-1">{ann.text}</li>
                                ))}
                            </ul>
                            <button
                                className="text-purple-600 text-xs mt-2 underline"
                                onClick={() => router.push('/announcements')}
                            >
                                See More
                            </button>
                        </div>
                    )}
                </div>


                {/* User Info */}
                <div className="flex flex-col text-right">
                    <span className="text-xs leading-3 font-medium">{sessionName || "Loading..."}</span>
                    <span className="text-[10px] text-gray-500">{sessionEmail || "Loading..."}</span>
                </div>

                <div ref={userRef} className="relative">
                    <div
                        className="cursor-pointer"
                        onClick={() => {
                            setShowUserDropdown(!showUserDropdown);
                            setShowMessageDropdown(false);
                            setShowAnnouncementDropdown(false);
                        }}
                    >
                        <Image src="/avatar.png" alt="avatar" width={36} height={36} className="rounded-full" />
                    </div>
                    {showUserDropdown && (
                        <div className="absolute top-12 right-0 bg-white shadow-md rounded-md p-4 w-64 z-50 text-sm">
                            <div className="mb-2">
                                <div className="font-medium">{sessionName || "Unknown User"}</div>
                                <div className="text-xs text-gray-500">{sessionEmail || "No email"}</div>
                            </div>
                            <div className="mb-2">
                                <span className="text-xs text-gray-400">Role</span>
                                <div className="text-sm font-semibold">{role || "User"}</div>
                            </div>
                            <hr className="my-2 border-gray-200" />
                            <div>
                                <Link href="/sign-out" key="sign-out" className="flex items-center justify-center lg:justify-start gap-4 text-white-500 py-2 md:px-2 rounded-md hover:bg-red-300">
                                    <Image src="/logout.png" alt="" width={20} height={20} />
                                    <span className="hidden lg:block">Logout</span>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
}

export default Navbar