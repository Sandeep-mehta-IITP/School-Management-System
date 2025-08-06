'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentTimetable from '@/components/Student/StudentTimetable'

export default function StudentTimetablePage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentTimetable />
      </Layout>
    </AuthProvider>
  )
}
