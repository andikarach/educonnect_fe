'use client';

import { useState, useEffect } from 'react';
import StatCard from '@/components/StatCard';
import { FaUsers, FaChalkboardTeacher, FaUserTie, FaBullhorn, FaEllipsisV, FaMale, FaFemale } from 'react-icons/fa';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';
import { fetchData } from '@/services/api';
import { mapApiToStudent } from '@/mappers/StudentMapper';
import { mapApiToTeacher } from '@/mappers/TeacherMapper';
import { mapApiToAnnouncement } from '@/mappers/AnnouncementMapper';
import { mapApiToAssignment } from '@/mappers/AssignmentMapper';
import { Student } from '@/types/Student';
import { Teacher } from '@/types/Teacher';
import { Announcement } from '@/types/Announcement';
import { Assignment } from '@/types/Assignment';
import Link from 'next/link';

// Sample data untuk assignment submission rate chart
const assignmentSubmissionData = [
    { month: 'Jan', submitted: 85, pending: 15 },
    { month: 'Feb', submitted: 90, pending: 10 },
    { month: 'Mar', submitted: 78, pending: 22 },
    { month: 'Apr', submitted: 88, pending: 12 },
    { month: 'May', submitted: 92, pending: 8 },
    { month: 'Jun', submitted: 85, pending: 15 },
    { month: 'Jul', submitted: 89, pending: 11 },
    { month: 'Aug', submitted: 94, pending: 6 },
    { month: 'Sep', submitted: 87, pending: 13 },
    { month: 'Oct', submitted: 91, pending: 9 },
    { month: 'Nov', submitted: 86, pending: 14 },
    { month: 'Dec', submitted: 93, pending: 7 }
];

const attendanceData = [
    { day: 'Mon', present: 85, absent: 15 },
    { day: 'Tue', present: 90, absent: 10 },
    { day: 'Wed', present: 78, absent: 22 },
    { day: 'Thu', present: 88, absent: 12 },
    { day: 'Fri', present: 92, absent: 8 }
];

export default function Dashboard() {
    const [students, setStudents] = useState<Student[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch data dari API
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                
                // Fetch students data
                const studentsResponse = await fetchData<Student>('student', mapApiToStudent);
                setStudents(studentsResponse.data);

                // Fetch teachers data
                const teachersResponse = await fetchData<Teacher>('teacher', mapApiToTeacher);
                setTeachers(teachersResponse.data);

                // Fetch announcements data
                const announcementsResponse = await fetchData<Announcement>('announcement', mapApiToAnnouncement);
                setAnnouncements(announcementsResponse.data);

                // Fetch assignments data
                const assignmentsResponse = await fetchData<Assignment>('assignment', mapApiToAssignment);
                setAssignments(assignmentsResponse.data);

            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError('Gagal memuat data dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Hitung statistik dari data real
    const totalStudents = students.length;
    const totalTeachers = teachers.length;
    const activeAnnouncements = announcements.length;
    
    // Hitung distribusi gender untuk students
    const maleStudents = students.filter(student => student.gender === 'male').length;
    const femaleStudents = students.filter(student => student.gender === 'female').length;

    const studentsData = [
        { name: 'Boys', value: maleStudents, color: '#FF6B6B' },
        { name: 'Girls', value: femaleStudents, color: '#4ECDC4' }
    ];

    // Ambil 5 teacher pertama untuk ditampilkan di tabel
    const displayedTeachers = teachers.slice(0, 5);

    if (loading) {
        return (
            <div className="p-4 flex items-center justify-center h-64">
                <div className="text-gray-500">Loading dashboard data...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 flex items-center justify-center h-64">
                <div className="text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6">
            {/* Top Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={<div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <FaUsers className="text-blue-600" size={20} />
                    </div>}
                    title="Total students"
                    value={totalStudents.toLocaleString()}
                />
                <StatCard
                    icon={<div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <FaChalkboardTeacher className="text-green-600" size={20} />
                    </div>}
                    title="Number of Teacher"
                    value={totalTeachers.toLocaleString()}
                />
                <StatCard
                    icon={<div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <FaUserTie className="text-orange-600" size={20} />
                    </div>}
                    title="Number of Employee"
                    value="508"
                />
                <StatCard
                    icon={<div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <FaBullhorn className="text-purple-600" size={20} />
                    </div>}
                    title="Active Announcements"
                    value={activeAnnouncements.toLocaleString()}
                />
            </div>

            {/* Middle Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Students Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Students</h2>
                        <Link
                            href="/student"
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <FaEllipsisV />
                        </Link>
                    </div>
                    <div className="relative h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={studentsData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {studentsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-3xl font-bold">{totalStudents}</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center space-x-6 mt-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                            <span className="text-sm text-gray-600">Boys - {maleStudents}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                            <span className="text-sm text-gray-600">Girls - {femaleStudents}</span>
                        </div>
                    </div>
                </div>

                {/* Teacher List */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Teacher List</h2>
                        <Link
                            href="/teacher"
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <FaEllipsisV />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-gray-500 text-sm border-b">
                                    <th className="pb-3 font-medium">Name</th>
                                    <th className="pb-3 font-medium">NIP</th>
                                    <th className="pb-3 font-medium">Gender</th>
                                    <th className="pb-3 font-medium">Email</th>
                                    <th className="pb-3 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayedTeachers.map((teacher) => (
                                    <tr key={teacher.teacherId} className="border-b border-gray-100">
                                        <td className="py-3">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                                    <span className="text-sm font-medium text-gray-600">
                                                        {teacher.firstName[0]}{teacher.lastName[0]}
                                                    </span>
                                                </div>
                                                <span className="font-medium">{teacher.teacherName}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 text-gray-600">{teacher.nip}</td>
                                        <td className="py-3 text-gray-600">
                                            <div className="flex items-center space-x-2">
                                                {teacher.gender === 'male' ? (
                                                    <>
                                                        <FaMale className="text-blue-500" size={16} />
                                                        <span>Male</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <FaFemale className="text-pink-500" size={16} />
                                                        <span>Female</span>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3 text-gray-600">{teacher.email}</td>
                                        <td className="py-3">
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <FaEllipsisV />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {displayedTeachers.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                Tidak ada data teacher
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Assignment Submission Rate Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Assignment Submission Rate</h2>
                        <select className="text-sm border border-gray-300 rounded px-2 py-1">
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="flex items-center space-x-4 mb-4 text-sm">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span>Submitted</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                            <span>Pending</span>
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={assignmentSubmissionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis 
                                    dataKey="month" 
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#666' }}
                                />
                                <YAxis 
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#666' }}
                                />
                                <Tooltip />
                                <Line 
                                    type="monotone" 
                                    dataKey="submitted" 
                                    stroke="#10B981" 
                                    strokeWidth={3}
                                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="pending" 
                                    stroke="#F87171" 
                                    strokeWidth={3}
                                    dot={{ fill: '#F87171', strokeWidth: 2, r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Attendance Percentage - tetap sama */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Attendance Percentage</h2>
                        <select className="text-sm border border-gray-300 rounded px-2 py-1">
                            <option>This week</option>
                        </select>
                    </div>
                    <div className="flex items-center space-x-4 mb-4 text-sm">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                            <span>Total Present</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                            <span>Total Absent</span>
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={attendanceData} barSize={30}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#666' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#666' }}
                                />
                                <Tooltip />
                                <Bar
                                    dataKey="present"
                                    fill="#8B5CF6"
                                    radius={[4, 4, 0, 0]}
                                />
                                <Bar
                                    dataKey="absent"
                                    fill="#FB923C"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}