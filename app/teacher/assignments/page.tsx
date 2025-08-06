'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherAssignments from '@/components/Teacher/TeacherAssignments'

export default function TeacherAssignmentsPage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherAssignments />
      </Layout>
    </AuthProvider>
  )
}
