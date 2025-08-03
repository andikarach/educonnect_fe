'use client'

import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import Image from "next/image";
import { TeacherAttendance } from "@/types/TeacherAttendance";
import { mapApiToTeacherAttendance } from "@/mappers/TeacherAttendanceMapper";
import { useEffect, useState } from "react";
import FormModal from "@/components/FormModal";
import { fetchData } from "@/services/api";
import PageSizeSelector from "@/components/PageSizeSelector";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import { FaUser, FaAlgolia, FaDownload, FaClock, FaUserTimes, FaUserClock, FaEdit } from "react-icons/fa";

const columns = [
  {
    header: 'No',
    accessor: 'no',
    className: 'hidden md:table-cell',
  },
  {
    header: 'Name',
    accessor: 'teacherName',
  },
  {
    header: 'Time In',
    accessor: 'timeIn',
  },
  {
    header: 'Time Out',
    accessor: 'timeOut',
  },
  {
    header: 'Actions',
    accessor: 'actions',
  },
];

const TeacherAttendanceListPage = () => {
  const [items, setItems] = useState<TeacherAttendance[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<{ page: number; totalPages: number } | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchItems = async (searchValue = "", pageNumber = 1) => {
    const { data, meta } = await fetchData<TeacherAttendance>(
      `teacher-attendance?search=${searchValue}&page=${pageNumber}&limit=${pageSize}`,
      mapApiToTeacherAttendance
    );
    setItems(data);
    setMeta(meta);
  };

  useEffect(() => {
    fetchItems(search, page);
  }, [search, page, pageSize]);

  const renderRow = (item: TeacherAttendance, index: number) => {
    return (
      <tr key={item.teacherId} className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-groPurpleLight">
        <td className="hidden md:table-cell">
          {(meta ? (meta.page - 1) * pageSize : 0) + index + 1}
        </td>
        <td className="hidden md:table-cell">{item.teacherName}</td>
        <td className="hidden md:table-cell">{item.timeIn}</td>
        <td className="hidden md:table-cell">{item.timeOut}</td>
        <td className="hidden md:table-cell">
          <div className="flex items-center justify-center gap-2">
            <Link href={`/teacher/update/${item.teacherId}`} className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-500 text-center">
              <FaEdit size={16} className="text-white" />
            </Link>
            <FormModal table="teacher" type="delete" dataId={item.teacherId} onSuccess={fetchItems} />
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="m-4 mt-0 flex flex-col gap-4">
      <div className="bg-white p-4 rounded-md shadow-sm flex items-center justify-between">
        {/* Kiri - Title */}
        <h1 className="text-md font-semibold">Teacher Attendance</h1>

        {/* Tengah - Menu Tabs */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-6">
          <button className="pb-2 border-b-2 border-blue-600 text-blue-600 font-medium">
            Clock-In/Out
          </button>
          <button className="pb-2 text-gray-500 hover:text-blue-600">
            Report
          </button>
          <button className="pb-2 text-gray-500 hover:text-blue-600">
            Working Hours
          </button>
        </div>
      </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={<FaUser className="text-blue-600" size={18} />}
          title="Total Teacher Present"
          value={120}
          trend="up"
          delta="5%"
          deltaDesc="from yesterday"
        />
        <StatCard
          icon={<FaUserClock className="text-indigo-600" size={18} />}
          title="Late Arrivals Today"
          value={15}
          trend="up"
          delta="3 people"
          deltaDesc="compared to last week"
        />
        <StatCard
          icon={<FaUserTimes className="text-red-600" size={18} />}
          title="Teacher Absent"
          value={8}
          trend="down"
          delta="2 people"
          deltaDesc="compared to last Monday"
        />
        <StatCard
          icon={<FaClock className="text-purple-600" size={18} />}
          title="Average Check-In Time"
          value={<span>08:25 <span className="text-base align-top">AM</span></span>}
          footnote="Consistent with last week"
        />
      </section>
      <section className="bg-white p-4 rounded-md flex-1 shadow-sm border border-gray-100">
        {/* Filter bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <div className="flex flex-wrap gap-3">
            {/* Date picker sementara */}
            <input
              type="date"
              className="border border-gray-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <TableSearch
              onSearch={(value) => {
                setPage(1);
                setSearch(value);
              }}
            />

            <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700">
              <FaDownload size={16} />
              Download data
            </button>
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
            onPageChange={(newPage) => {
              setPage(newPage);
              fetchItems(search, newPage);
            }}
          />
        )}
      </section>
    </div>
  );
};

export default TeacherAttendanceListPage;
