// app/layout.tsx
import './globals.css'
import React from 'react'
import Navbar from './Navbar' // استيراد الشريط

export const metadata = {
  title: 'السماء الواعية',
  description: 'الجيل القادم من أنظمة الطقس',
  manifest: '/manifest.json', // تمهيداً للـ PWA
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="pb-20 md:pb-0 md:pl-20"> {/* مساحة للشريط لكي لا يغطي المحتوى */}
        {children}
        <Navbar />
      </body>
    </html>
  )
}
