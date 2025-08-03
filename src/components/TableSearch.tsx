'use client'
import Image from "next/image";
import { useEffect, useState } from "react";

type TableSearchProps = {
    onSearch: (search: string) => void;
}

const TableSearch = ({ onSearch }: TableSearchProps) => {
    const [keyword, setKeyword] = useState("");

    // Debounce search
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (keyword.length >= 3 || keyword.length === 0) {
                onSearch(keyword);
            }
        }, 500); // nunggu 500ms setelah berhenti ngetik

        return () => clearTimeout(delayDebounce);
    }, [keyword, onSearch]);

    return (
        <div className="w-full md:w-auto flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2">
            <Image src="/search.png" alt="search" width={14} height={14} />
            <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search..."
                className="w-[200px] p-2 bg-transparent outline-none"
            />
        </div>
    );
};

export default TableSearch;