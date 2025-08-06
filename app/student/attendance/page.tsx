'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentAttendance from '@/components/Student/StudentAttendance'

export default function StudentAttendancePage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentAttendance />
      </Layout>
    </AuthProvider>
  )
}
