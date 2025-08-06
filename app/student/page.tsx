'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentDashboard from '@/components/Dashboards/StudentDashboard'

export default function StudentPage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentDashboard />
      </Layout>
    </AuthProvider>
  )
}
