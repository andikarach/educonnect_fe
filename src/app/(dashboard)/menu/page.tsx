'use client'

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import { Menu } from "@/types/Menu";
import { mapApiToMenu } from "@/mappers/MenuMapper";
import { useEffect, useState } from "react";
import FormModal from "@/components/FormModal";
import { fetchData } from "@/services/api";
import PageSizeSelector from "@/components/PageSizeSelector";
import Link from "next/link";

const columns = [
  {
    header: 'No',
    accessor: 'no',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Parent Menu',
    accessor: 'parentName',
  },
  {
    header: 'Name',
    accessor: 'menuName',
  },
  {
    header: 'URL',
    accessor: 'menuUrl',
  },
  {
    header: 'Description',
    accessor: 'description',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const MenuListPage = () => {
  const [items, setItems] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<{ page: number; totalPages: number } | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchItems = async (searchValue = "", pageNumber = 1) => {
    const { data, meta } = await fetchData<Menu>(
      `menu?search=${searchValue}&page=${pageNumber}&limit=${pageSize}`,
      mapApiToMenu
    );
    setItems(data);
    setMeta(meta);
  };

  useEffect(() => {
    fetchItems(search, page);
  }, [search, page, pageSize]);

  const renderRow = (item: Menu, index: number) => {
    return (
      <tr key={item.menuId} className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-groPurpleLight">
        <td className="hidden md:table-cell">
          {(meta ? (meta.page - 1) * pageSize : 0) + index + 1}
        </td>
        <td className="hidden md:table-cell">{item.parentName}</td>
        <td className="hidden md:table-cell">{item.menuName}</td>
        <td className="hidden md:table-cell">{item.urlMenu}</td>
        <td className="hidden md:table-cell">{item.description}</td>
        <td className="hidden md:table-cell">
          <div className="flex items-center justify-center gap-2">
            <FormModal table="menu" type="update" dataId={item.menuId} onSuccess={fetchItems} />
            <FormModal table="menu" type="delete" dataId={item.menuId} onSuccess={fetchItems} />
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">List menu</h1>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <TableSearch onSearch={(value) => {
            setPage(1);
            setSearch(value);
          }} />
          <div className="flex items-center gap-4 self-end">
            <PageSizeSelector
              pageSize={pageSize}
              onChange={(newSize) => {
                setPageSize(newSize);
                setPage(1);
              }}
            />
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/filter.png" alt="filter" width={14} height={14} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/sort.png" alt="sort" width={14} height={14} />
            </button>
            <FormModal table="menu" type="create" onSuccess={fetchItems} />
          </div>
        </div>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <Table columns={columns} renderRow={renderRow} data={items} />
      )}

      {meta && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          onPageChange={(newPage) => fetchItems(search, newPage)}
        />
      )}
    </div>
  );
};

export default MenuListPage;
