'use client'

import React, { useState } from 'react'

export default function AdminSettings() {
  // Trạng thái lưu trữ các cấu hình hệ thống
  const [siteName, setSiteName] = useState('Eduleb Classroom')
  const [adminEmail, setAdminEmail] = useState('contact@nguyenidia.edu.vn')
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [qrCodeLink, setQrCodeLink] = useState('https://img.vietqr.io/image/MB-123456789-print.png')
  const [smtpServer, setSmtpServer] = useState('smtp.gmail.com')

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    alert('🎉 Đã lưu cấu hình hệ thống thành công!')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Tiêu đề */}
      <div>
        <h1 className="text-2xl font-bold text-white">Cài đặt hệ thống</h1>
        <p className="text-slate-400 text-sm">Cấu hình các thông số vận hành, thông tin website và cổng thanh toán học phí.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Khối 1: Cấu hình chung */}
        <div className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-blue-400 flex items-center space-x-2">
            <span>⚙️</span>
            <span>Cài đặt chung</span>
          </h2>
          <hr className="border-slate-800/60" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase">Tên Website / Thương hiệu</label>
              <input 
                type="text" 
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase">Email quản trị hệ thống</label>
              <input 
                type="email" 
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-sm font-semibold text-slate-200">Chế độ bảo trì hệ thống</p>
              <p className="text-xs text-slate-500">Tạm thời khóa website để nâng cấp database.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={maintenanceMode}
                onChange={() => setMaintenanceMode(!maintenanceMode)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Khối 2: Cấu hình cổng thanh toán VietQR */}
        <div className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-emerald-400 flex items-center space-x-2">
            <span>💳</span>
            <span>Cổng thanh toán & QR Code</span>
          </h2>
          <hr className="border-slate-800/60" />
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase">Đường dẫn ảnh QR Code (VietQR)</label>
            <input 
              type="text" 
              value={qrCodeLink}
              onChange={(e) => setQrCodeLink(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-mono text-xs"
            />
            <p className="text-xs text-slate-500">Dùng để hiển thị popup thanh toán khi học viên đăng ký mua khóa học.</p>
          </div>

          <div className="flex items-start space-x-4 pt-2">
            <div className="bg-white p-2 rounded-lg shrink-0">
              {/* Ảnh demo QR Code */}
              <img 
                src="https://img.vietqr.io/image/970422-123456789-compact2.jpg?amount=100000&addInfo=Eduleb%20Classroom" 
                alt="QR Code Pay" 
                className="w-24 h-24 object-contain"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-200">Bản xem trước QR Code hiển thị ở client</p>
              <p className="text-xs text-slate-500">Mã QR động sẽ tự động điền số tài khoản ngân hàng, tên chủ tài khoản và số tiền của khóa học tương ứng khi chuyển khoản.</p>
            </div>
          </div>
        </div>

        {/* Khối 3: Cấu hình gửi Email (SMTP) */}
        <div className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-amber-500 flex items-center space-x-2">
            <span>✉️</span>
            <span>Cấu hình Email (SMTP)</span>
          </h2>
          <hr className="border-slate-800/60" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase">SMTP Server</label>
              <input 
                type="text" 
                value={smtpServer}
                onChange={(e) => setSmtpServer(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase">SMTP Port</label>
              <input 
                type="text" 
                defaultValue="587"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <p className="text-xs text-slate-500">Dùng để gửi thông tin kích hoạt tài khoản và hóa đơn tự động về hòm thư của học viên.</p>
        </div>

        {/* Nút lưu cấu hình */}
        <div className="flex justify-end pt-2">
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg text-sm shadow-lg shadow-blue-500/20 transition-all duration-200"
          >
            Lưu thay đổi hệ thống
          </button>
        </div>
      </form>
    </div>
  )
}