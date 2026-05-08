'use client'

import React, { useState } from 'react'

interface Teacher {
  id: string
  name: string
  email: string
  specialization: string
  coursesCount: number
  status: 'active' | 'inactive'
}

export default function AdminTeachers() {
  // Dữ liệu mẫu danh sách Giảng viên
  const [teachers, setTeachers] = useState<Teacher[]>([
    { id: 'GV01', name: 'Phạm thị thu hương', email: 'dinhtrungnguyen@gmail.com', specialization: 'Next.js & TypeScript', coursesCount: 5, status: 'active' },
    { id: 'GV02', name: 'Dương Thùy Dung', email: 'phamhuonggiang@gmail.com', specialization: 'C++ & Algorithms', coursesCount: 3, status: 'active' },
    { id: 'GV03', name: 'Lưu Văn Dũng', email: 'thuyduong@gmail.com', specialization: 'SQL Server & Database', coursesCount: 2, status: 'inactive' },
  ])

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Quản lý giảng viên</h1>
          <p className="text-slate-400 text-sm">Quản lý thông tin hồ sơ, chuyên môn và danh sách khóa học phụ trách của giảng viên.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
          + Thêm giảng viên mới
        </button>
      </div>

      {/* Bộ lọc và Tìm kiếm */}
      <div className="flex space-x-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input 
          type="text" 
          placeholder="Tìm tên giảng viên..." 
          className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-80"
        />
        <select className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none">
          <option>Tất cả trạng thái</option>
          <option>Đang dạy (Active)</option>
          <option>Tạm nghỉ (Inactive)</option>
        </select>
      </div>

      {/* Bảng danh sách Giảng viên */}
      <div className="bg-slate-950 border border-slate-800/60 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-800 text-slate-400 text-xs uppercase font-semibold">
              <th className="p-4">Mã GV</th>
              <th className="p-4">Họ và Tên</th>
              <th className="p-4">Email liên hệ</th>
              <th className="p-4">Lĩnh vực giảng dạy</th>
              <th className="p-4 text-center">Số lớp phụ trách</th>
              <th className="p-4">Trạng thái</th>
              <th className="p-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 text-sm text-slate-300">
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-slate-900/20 transition-colors">
                <td className="p-4 font-mono text-slate-500">{teacher.id}</td>
                <td className="p-4 font-semibold text-slate-100">{teacher.name}</td>
                <td className="p-4 text-slate-400">{teacher.email}</td>
                <td className="p-4">
                  <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded-md font-medium">
                    {teacher.specialization}
                  </span>
                </td>
                <td className="p-4 text-center font-semibold text-slate-300">{teacher.coursesCount}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    teacher.status === 'active' 
                      ? 'bg-emerald-500/10 text-emerald-400' 
                      : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {teacher.status === 'active' ? 'Đang hoạt động' : 'Tạm nghỉ'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button className="text-blue-400 hover:text-blue-300 text-xs border border-blue-500/30 px-2.5 py-1 rounded">Sửa</button>
                  <button className="text-red-400 hover:text-red-300 text-xs border border-red-500/30 px-2.5 py-1 rounded">Đình chỉ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}