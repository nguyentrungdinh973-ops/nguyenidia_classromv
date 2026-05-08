'use client'

import React, { useState } from 'react'

interface Course {
  id: string
  name: string
  category: string
  price: string
  students: number
  status: 'active' | 'draft'
}

export default function AdminCourses() {
  // Dữ liệu danh sách khóa học mẫu để hiển thị lên bảng
  const [courses, setCourses] = useState<Course[]>([
    { id: 'KH01', name: 'Lập trình Web nâng cao với Next.js & TypeScript', category: 'Web Development', price: '1,200,000 đ', students: 145, status: 'active' },
    { id: 'KH02', name: 'Cấu trúc dữ liệu và giải thuật thực chiến với C++', category: 'Computer Science', price: '850,000 đ', students: 98, status: 'active' },
    { id: 'KH03', name: 'Xây dựng cơ sở dữ liệu chuẩn 3NF với SQL Server', category: 'Database', price: '600,000 đ', students: 76, status: 'draft' },
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Quản lý khóa học</h1>
          <p className="text-slate-400 text-sm">Thêm, sửa, xóa và cấu hình các khóa học trên hệ thống.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
          + Thêm khóa học mới
        </button>
      </div>

      {/* Bộ lọc nhanh */}
      <div className="flex space-x-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <input 
          type="text" 
          placeholder="Tìm tên khóa học..." 
          className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-80"
        />
        <select className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none">
          <option>Tất cả danh mục</option>
          <option>Web Development</option>
          <option>Database</option>
        </select>
      </div>

      {/* Bảng danh sách khóa học */}
      <div className="bg-slate-950 border border-slate-800/60 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-800 text-slate-400 text-xs uppercase font-semibold">
              <th className="p-4">Mã KH</th>
              <th className="p-4">Tên khóa học</th>
              <th className="p-4">Danh mục</th>
              <th className="p-4">Học phí</th>
              <th className="p-4 text-center">Học viên</th>
              <th className="p-4">Trạng thái</th>
              <th className="p-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 text-sm text-slate-300">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-slate-900/20 transition-colors">
                <td className="p-4 font-mono text-slate-500">{course.id}</td>
                <td className="p-4 font-semibold text-slate-100">{course.name}</td>
                <td className="p-4 text-slate-400">{course.category}</td>
                <td className="p-4 text-emerald-400 font-bold">{course.price}</td>
                <td className="p-4 text-center font-semibold">{course.students}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    course.status === 'active' 
                      ? 'bg-emerald-500/10 text-emerald-400' 
                      : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {course.status === 'active' ? 'Đang bán' : 'Bản nháp'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button className="text-blue-400 hover:text-blue-300 text-xs border border-blue-500/30 px-2 py-1 rounded">Sửa</button>
                  <button className="text-red-400 hover:text-red-300 text-xs border border-red-500/30 px-2 py-1 rounded">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}