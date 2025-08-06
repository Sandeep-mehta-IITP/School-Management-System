'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherAttendance from '@/components/Teacher/TeacherAttendance'

export default function TeacherAttendancePage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherAttendance />
      </Layout>
    </AuthProvider>
  )
}
