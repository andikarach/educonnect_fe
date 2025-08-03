'use client'

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import { Schedule } from "@/types/Schedule";
import { mapApiToSchedule } from "@/mappers/ScheduleMapper";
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
    header: 'Class',
    accessor: 'className',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Subject',
    accessor: 'subjectName',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Day',
    accessor: 'day',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Start Time',
    accessor: 'startTime',
    className: 'hidden md:table-cell',
  },
  {
    header: 'End Time',
    accessor: 'endTime',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const ScheduleListPage = () => {
  const [items, setItems] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<{ page: number; totalPages: number } | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchItems = async (searchValue = "", pageNumber = 1) => {
    setLoading(true);
    try {
      const { data, meta } = await fetchData<Schedule>(
        `schedule?search=${searchValue}&page=${pageNumber}&limit=${pageSize}`,
        mapApiToSchedule
      );
      setItems(data);
      setMeta(meta);
    } catch (error) {
      console.error('Error fetching schedules:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems(search, page);
  }, [search, page, pageSize]);

  const formatTime = (timeString?: string) => {
    if (!timeString) return '-';
    return timeString;
  };

  const formatDay = (day: string) => {
    return day.charAt(0).toUpperCase() + day.slice(1);
  };

  const renderRow = (item: Schedule, index: number) => {
    return (
      <tr key={item.scheduleId} className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-groPurpleLight">
        <td className="hidden md:table-cell p-4">
          {(meta ? (meta.page - 1) * pageSize : 0) + index + 1}
        </td>
        <td className="hidden md:table-cell p-4 font-medium">{item.className}</td>
        <td className="hidden md:table-cell p-4">{item.subjectName}</td>
        <td className="hidden md:table-cell p-4">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
            {formatDay(item.day)}
          </span>
        </td>
        <td className="hidden md:table-cell p-4">{formatTime(item.startTime)}</td>
        <td className="hidden md:table-cell p-4">{formatTime(item.endTime)}</td>
        <td className="p-4">
          <div className="flex items-center justify-center gap-2">
            <Link href={`/schedule/update/${item.scheduleId}`} className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-500 text-center">
              <FaEdit size={16} className="text-white" />
            </Link>
            <FormModal table="schedule" type="delete" dataId={item.scheduleId} onSuccess={() => fetchItems(search, page)} />
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="bg-white p-4 rounded-md flex-1 m-4 mt-0">
      <div className="flex items-center justify-between">
        <h1 className="hidden md:block text-xl font-semibold">Schedule Management</h1>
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
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full hover:bg-yellow-500 transition-colors">
              <Image src="/filter.png" alt="filter" width={14} height={14} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full hover:bg-yellow-500 transition-colors">
              <Image src="/sort.png" alt="sort" width={14} height={14} />
            </button>
            <Link href="/schedule/create" className="w-8 h-8 flex items-center justify-center bg-groYellow rounded-full hover:bg-yellow-500 transition-colors">
              <Image src="/create.png" alt="add" width={14} height={14} />
            </Link>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      ) : (
        <Table columns={columns} renderRow={renderRow} data={items} />
      )}

      {meta && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          onPageChange={(newPage) => {
            setPage(newPage);
            fetchItems(search, newPage);
          }}
        />
      )}
    </div>
  );
};

export default ScheduleListPage;
