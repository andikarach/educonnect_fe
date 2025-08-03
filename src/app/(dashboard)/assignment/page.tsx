'use client'

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import { Assignment } from "@/types/Assignment";
import { mapApiToAssignment } from "@/mappers/AssignmentMapper";
import { useEffect, useState } from "react";
import FormModal from "@/components/FormModal";
import { fetchData } from "@/services/api";
import PageSizeSelector from "@/components/PageSizeSelector";
import Link from "next/link";
import { FaEdit } from "react-icons/fa";

const columns = [
  {
    header: 'No',
    accessor: 'no',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Title',
    accessor: 'assignmentTitle',
  },
  {
    header: 'Subject',
    accessor: 'subjectName',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Class',
    accessor: 'className',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Deadline',
    accessor: 'deadline',
    className: 'hidden lg:table-cell',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const AssignmentListPage = () => {
  const [items, setItems] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<{ page: number; totalPages: number } | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchItems = async (searchValue = "", pageNumber = 1) => {
    const { data, meta } = await fetchData<Assignment>(
      `assignment?search=${searchValue}&page=${pageNumber}&limit=${pageSize}`,
      mapApiToAssignment
    );
    setItems(data);
    setMeta(meta);
  };

  useEffect(() => {
    fetchItems(search, page);
  }, [search, page, pageSize]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const renderRow = (item: Assignment, index: number) => {
    return (
      <tr key={item.assignmentId} className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-groPurpleLight">
        <td className="hidden md:table-cell">
          {(meta ? (meta.page - 1) * pageSize : 0) + index + 1}
        </td>
        <td className="font-medium">{item.assignmentTitle}</td>
        <td className="hidden md:table-cell">{item.subjectName}</td>
        <td className="hidden md:table-cell">{item.className}</td>
        <td className="hidden lg:table-cell">{formatDate(item.deadline)}</td>
        <td>
          <div className="flex items-center justify-center gap-2">
            <Link href={`/assignment/update/${item.assignmentId}`} className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-500 text-center">
              <FaEdit size={16} className="text-white" />
            </Link>
            <FormModal table="assignment" type="delete" dataId={item.assignmentId} onSuccess={fetchItems} />
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">List Assignment</h1>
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

            <Link href="/assignment/create" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full">
              <Image src="/create.png" alt="add" width={14} height={14} />
            </Link>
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

export default AssignmentListPage;