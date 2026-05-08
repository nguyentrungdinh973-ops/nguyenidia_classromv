'use client'

import React from 'react'

export default function AdminDashboard() {
  // Dữ liệu mẫu hiển thị thống kê
  const stats = [
    { title: 'Tổng Doanh Thu', value: '45,250,000 đ', change: '+12.5%', isPositive: true, icon: '💵', color: 'text-emerald-500' },
    { title: 'Học Viên Mới', value: '1,248 học viên', change: '+8.2%', isPositive: true, icon: '👨‍🎓', color: 'text-blue-500' },
    { title: 'Khóa Học Đang Bán', value: '32 khóa học', change: '0%', isPositive: true, icon: '📚', color: 'text-amber-500' },
    { title: 'Tỷ Lệ Hoàn Thành', value: '87.4%', change: '-1.5%', isPositive: false, icon: '🎯', color: 'text-rose-500' },
  ]

  // Dữ liệu mẫu danh sách khóa học
  const recentCourses = [
    { id: 1, name: 'Lập trình Web nâng cao với Next.js & TypeScript', category: 'Web Development', students: 145, price: '1,200,000 đ' },
    { id: 2, name: 'Cấu trúc dữ liệu và giải thuật thực chiến với C++', category: 'Computer Science', students: 98, price: '850,000 đ' },
    { id: 3, name: 'Xây dựng cơ sở dữ liệu chuẩn 3NF với SQL Server', category: 'Database', students: 76, price: '600,000 đ' },
  ]

  return (
    <div className="space-y-8">
      {/* Tiêu đề Chào mừng */}
      <div>
        <h1 className="text-2xl font-bold text-white">Tổng quan hệ thống</h1>
        <p className="text-slate-400 text-sm mt-1">Chào mừng quay trở lại, Nguyên. Dưới đây là hoạt động của trường học hôm nay.</p>
      </div>

      {/* 1. GRID THÔNG SỐ THỐNG KÊ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-slate-950 border border-slate-800/60 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700 transition-all duration-300">
            <div className="space-y-2">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{stat.title}</span>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <p className="text-xs flex items-center space-x-1">
                <span className={stat.isPositive ? 'text-emerald-500' : 'text-rose-500'}>{stat.change}</span>
                <span className="text-slate-600">so với tháng trước</span>
              </p>
            </div>
            <div className={`text-3xl p-3 bg-slate-900 rounded-xl border border-slate-800 ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* 2. GRID BẢNG CHI TIẾT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Danh sách Khóa học bên Trái (Chiếm 2/3) */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800/60 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Khóa học nổi bật gần đây</h2>
            <button className="text-xs text-blue-500 hover:underline">Xem tất cả</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 text-xs uppercase font-semibold">
                  <th className="pb-3">Tên khóa học</th>
                  <th className="pb-3">Danh mục</th>
                  <th className="pb-3 text-center">Học viên</th>
                  <th className="pb-3 text-right">Học phí</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40 text-sm">
                {recentCourses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="py-4 font-medium text-slate-200">{course.name}</td>
                    <td className="py-4 text-slate-400">{course.category}</td>
                    <td className="py-4 text-center text-slate-300 font-semibold">{course.students}</td>
                    <td className="py-4 text-right text-emerald-400 font-bold">{course.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Log hoạt động bên Phải (Chiếm 1/3) */}
        <div className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white">Hoạt động gần đây</h2>
          <div className="space-y-4">
            <div className="flex space-x-3">
              <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
              <div>
                <p className="text-sm text-slate-200 font-medium">Học viên mới đăng ký</p>
                <p className="text-xs text-slate-500">Nguyễn Khánh Linh vừa tham gia lớp Next.js • 5 phút trước</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
              <div>
                <p className="text-sm text-slate-200 font-medium">Thanh toán hoàn thành</p>
                <p className="text-xs text-slate-500">Học viên chuyển khoản học phí mã #NL990 • 12 phút trước</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
              <div>
                <p className="text-sm text-slate-200 font-medium">Cập nhật tài liệu giảng dạy</p>
                <p className="text-xs text-slate-500">Giảng viên vừa thêm bài tập 3NF SQL Server • 1 giờ trước</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}