'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminReports from '@/components/Admin/AdminReports'

export default function AdminReportsPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminReports />
      </Layout>
    </AuthProvider>
  )
}
