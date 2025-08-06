import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EduManage - School Management System',
  description: 'Complete school management solution for students, teachers, principals, and administrators',
  keywords: 'school management, student management, teacher management, principal management, admin dashboard',
  authors: [{ name: 'EduManage Team', url: 'https://edumanage.com' }],
  creator: 'EduManage Team',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
