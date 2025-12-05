
//src/pages/home.jsx
import { useState } from 'react';
import { Calendar, BookOpen, User, Plus, X } from 'lucide-react';
import logo from '../assets/logo_sgu.png';

export default function Home() {
    const [availableCourses] = useState([
        { id: 1, name: 'Lập trình Web', code: 'IT101', credits: 3, teacher: 'GV. Nguyễn Văn A' },
        { id: 2, name: 'Cơ sở dữ liệu', code: 'IT102', credits: 3, teacher: 'GV. Trần Thị B' },
        { id: 3, name: 'Mạng máy tính', code: 'IT103', credits: 3, teacher: 'GV. Lê Văn C' },
        { id: 4, name: 'Trí tuệ nhân tạo', code: 'IT104', credits: 4, teacher: 'GV. Phạm Thị D' },
        { id: 5, name: 'Phân tích thiết kế', code: 'IT105', credits: 3, teacher: 'GV. Hoàng Văn E' },
    ]);

    const [selectedCourses, setSelectedCourses] = useState([
        {
            id: 1,
            name: 'Lập trình Web',
            code: 'IT101',
            day: 'Thứ 2',
            time: '07:00 - 09:00',
            room: 'A101',
            color: 'bg-blue-100 border-blue-300'
        }
    ]);

    const daysOfWeek = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
    const timeSlots = [
        '07:00 - 09:00',
        '09:00 - 11:00',
        '13:00 - 15:00',
        '15:00 - 17:00',
        '17:00 - 19:00'
    ];

    const addCourse = (course) => {
        const colors = [
            'bg-blue-100 border-blue-300',
            'bg-green-100 border-green-300',
            'bg-purple-100 border-purple-300',
            'bg-pink-100 border-pink-300',
            'bg-yellow-100 border-yellow-300'
        ];

        const newCourse = {
            ...course,
            day: daysOfWeek[Math.floor(Math.random() * daysOfWeek.length)],
            time: timeSlots[Math.floor(Math.random() * timeSlots.length)],
            room: `A${Math.floor(Math.random() * 500) + 100}`,
            color: colors[selectedCourses.length % colors.length]
        };

        setSelectedCourses([...selectedCourses, newCourse]);
    };

    const removeCourse = (courseId) => {
        setSelectedCourses(selectedCourses.filter(c => c.id !== courseId));
    };

    const getCourseForSlot = (day, time) => {
        return selectedCourses.find(course => course.day === day && course.time === time);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-full mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Quản lý Thời khóa biểu</h1>
                            <p className="text-xs text-gray-500">Hệ thống hỗ trợ đăng ký học phần</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-700">Nguyễn Văn A</p>
                            <p className="text-xs text-gray-500">Sinh viên</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex max-w-full mx-auto p-6 gap-6">
                {/* Left Sidebar */}
                <div className="w-80 space-y-6">
                    {/* Available Courses */}
                    <div className="bg-white rounded-lg shadow-sm border">
                        <div className="p-4 border-b">
                            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-blue-600" />
                                Học phần có thể đăng ký
                            </h2>
                        </div>
                        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                            {availableCourses.map(course => (
                                <div key={course.id} className="p-3 border rounded-lg hover:bg-gray-50 transition">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-800">{course.name}</h3>
                                            <p className="text-xs text-gray-500 mt-1">{course.code} - {course.credits} tín chỉ</p>
                                            <p className="text-xs text-gray-600 mt-1">{course.teacher}</p>
                                        </div>
                                        <button
                                            onClick={() => addCourse(course)}
                                            className="p-1 hover:bg-blue-100 rounded transition"
                                            title="Thêm học phần"
                                        >
                                            <Plus className="w-5 h-5 text-blue-600" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Selected Courses */}
                    <div className="bg-white rounded-lg shadow-sm border">
                        <div className="p-4 border-b">
                            <h2 className="font-semibold text-gray-800">Môn đã chọn ({selectedCourses.length})</h2>
                            <p className="text-xs text-gray-500 mt-1">
                                Tổng: {selectedCourses.reduce((sum, c) => sum + (availableCourses.find(ac => ac.id === c.id)?.credits || 0), 0)} tín chỉ
                            </p>
                        </div>
                        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
                            {selectedCourses.length === 0 ? (
                                <p className="text-sm text-gray-400 text-center py-4">Chưa có môn học nào</p>
                            ) : (
                                selectedCourses.map(course => (
                                    <div key={`${course.id}-${course.day}-${course.time}`} className={`p-3 border-2 rounded-lg ${course.color}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-medium text-gray-800 text-sm">{course.name}</h3>
                                                <p className="text-xs text-gray-600 mt-1">{course.code}</p>
                                                <p className="text-xs text-gray-600 mt-1">
                                                    {course.day} | {course.time}
                                                </p>
                                                <p className="text-xs text-gray-600">Phòng: {course.room}</p>
                                            </div>
                                            <button
                                                onClick={() => removeCourse(course.id)}
                                                className="p-1 hover:bg-red-100 rounded transition"
                                                title="Xóa học phần"
                                            >
                                                <X className="w-4 h-4 text-red-600" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side - Schedule Table */}
                <div className="flex-1 bg-white rounded-lg shadow-sm border overflow-hidden">
                    <div className="p-4 border-b">
                        <h2 className="font-semibold text-gray-800 text-lg">Thời khóa biểu</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="border p-3 text-sm font-semibold text-gray-700 w-32">Thời gian</th>
                                    {daysOfWeek.map(day => (
                                        <th key={day} className="border p-3 text-sm font-semibold text-gray-700">
                                            {day}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {timeSlots.map(time => (
                                    <tr key={time}>
                                        <td className="border p-3 text-xs font-medium text-gray-600 bg-gray-50">
                                            {time}
                                        </td>
                                        {daysOfWeek.map(day => {
                                            const course = getCourseForSlot(day, time);
                                            return (
                                                <td key={`${day}-${time}`} className="border p-2 h-24 align-top">
                                                    {course && (
                                                        <div className={`p-2 rounded-lg h-full ${course.color}`}>
                                                            <p className="font-medium text-sm text-gray-800">{course.name}</p>
                                                            <p className="text-xs text-gray-600 mt-1">{course.code}</p>
                                                            <p className="text-xs text-gray-600">Phòng {course.room}</p>
                                                        </div>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}