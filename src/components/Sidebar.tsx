// components/Sidebar.tsx
import React, { useEffect, useState } from 'react';
import SidebarMenu, { MenuItem, SidebarGroup } from './SidebarMenu';
import { fetchData } from '@/services/api';
import { apiClient } from '@/utils/apiClient';
import Link from 'next/link';
import { renderIcon } from "@/utils/render";

export default function Sidebar() {
    const [menus, setMenus] = useState<{ result: SidebarGroup[]; status?: boolean; message?: string }>({
        result: [],
    }); const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenus = async () => {
            try {

                const data = await apiClient<any>('menu/sidebar');

                setMenus(data);
            } catch (err) {
                console.error('Failed to fetch sidebar menu:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMenus();
    }, []);

    return (
        <div className='mt-4 text-sm'>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <>
                    <div className="mb-2">
                        <div className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase">
                            Main
                        </div>
                        <Link
                            href="/dashboard"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                            {renderIcon("FaTachometerAlt")}
                            Dashboard
                        </Link>
                    </div>
                    <SidebarMenu menuData={menus.result} />
                </>
            )}
        </div>
    );
}
