'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherDashboard from '@/components/Dashboards/TeacherDashboard'

export default function TeacherPage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherDashboard />
      </Layout>
    </AuthProvider>
  )
}
