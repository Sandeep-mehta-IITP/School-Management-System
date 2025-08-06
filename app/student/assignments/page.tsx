'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentAssignments from '@/components/Student/StudentAssignments'

export default function StudentAssignmentsPage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentAssignments />
      </Layout>
    </AuthProvider>
  )
}
