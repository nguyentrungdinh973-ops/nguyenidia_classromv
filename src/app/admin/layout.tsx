'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getImgPath } from '@/app/utils/paths'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [activeTab, setActiveTab] = useState('dashboard')

const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', href: '/admin' },
    { id: 'courses', label: 'Quản lý khóa học', icon: '📚', href: '/admin/courses' },
    { id: 'users', label: 'Quản lý học viên', icon: '👨‍🎓', href: '/admin/users' },
    { id: 'teachers', label: 'Quản lý giảng viên', icon: '👨‍🏫', href: '/admin/teachers' }, // Bạn có thể tạo thêm trang tương tự nếu cần
    { id: 'settings', label: 'Cài đặt hệ thống', icon: '⚙️', href: '/admin/settings' },
  ]

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans">
      {/* 1. SIDEBAR BÊN TRÁI */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-center">
            <Link href="/">
              <Image
                src={getImgPath('/images/logo/white-logo.svg')}
                alt="NguyenIdia Admin"
                width={130}
                height={48}
                className="object-contain"
                priority
              />
            </Link>
          </div>

          {/* Menu Navigation */}
          <nav className="mt-6 px-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase px-3 mb-2">Điều hướng</div>
            {menuItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Thông tin tài khoản Admin ở cuối Sidebar */}
        <div className="p-4 border-t border-slate-800 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white shadow-md">
            AD
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-300">Đinh Trung Nguyên</p>
            <p className="text-[10px] text-slate-500">Quản trị viên tối cao</p>
          </div>
        </div>
      </aside>

      {/* 2. KHU VỰC CHÍNH BÊN PHẢI */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Header trên cùng */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <span className="text-slate-400">Trang chủ</span>
            <span className="text-slate-600">/</span>
            <span className="text-blue-400 font-medium capitalize">{activeTab}</span>
          </div>

          <div className="flex items-center space-x-6">
            {/* Thanh Tìm kiếm */}
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm thông tin..."
                className="w-64 bg-slate-900 text-sm text-slate-200 pl-10 pr-4 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <span className="absolute left-3 top-2.5 text-slate-500">🔍</span>
            </div>

            {/* Nút đăng xuất quay lại trang chính */}
            <Link 
              href="/" 
              className="text-xs text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-500/30 px-3 py-2 rounded-lg transition-all"
            >
              Thoát Admin 🚪
            </Link>
          </div>
        </header>

        {/* Nội dung chi tiết của từng trang */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}