'use client'

import React, { useState } from 'react'

interface Student {
  id: string
  name: string
  email: string
  joinDate: string
  role: string
}

export default function AdminUsers() {
  const [students] = useState<Student[]>([
    { id: 'HV01', name: 'Nguyễn Khánh Linh', email: 'khanhlinh@gmail.com', joinDate: '08/05/2026', role: 'Học viên' },
    { id: 'HV02', name: 'Đinh Trung Nguyên', email: 'trungnguyen@gmail.com', joinDate: '01/05/2026', role: 'Quản trị viên' },
    { id: 'HV03', name: 'Phạm Minh Tuấn', email: 'tuangaming@gmail.com', joinDate: '28/04/2026', role: 'Học viên' },
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Quản lý học viên</h1>
        <p className="text-slate-400 text-sm">Xem thông tin chi tiết và phân quyền cho người dùng trên hệ thống.</p>
      </div>

      <div className="bg-slate-950 border border-slate-800/60 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-800 text-slate-400 text-xs uppercase font-semibold">
              <th className="p-4">Mã HV</th>
              <th className="p-4">Họ và Tên</th>
              <th className="p-4">Email</th>
              <th className="p-4">Ngày tham gia</th>
              <th className="p-4">Vai trò</th>
              <th className="p-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 text-sm text-slate-300">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-900/20 transition-colors">
                <td className="p-4 font-mono text-slate-500">{student.id}</td>
                <td className="p-4 font-semibold text-slate-100">{student.name}</td>
                <td className="p-4 text-slate-400">{student.email}</td>
                <td className="p-4 text-slate-400">{student.joinDate}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    student.role === 'Quản trị viên' 
                      ? 'bg-blue-500/10 text-blue-400' 
                      : 'bg-slate-500/10 text-slate-400'
                  }`}>
                    {student.role}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-blue-400 hover:text-blue-300 text-xs border border-blue-500/30 px-2 py-1 rounded">Xem chi tiết</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}