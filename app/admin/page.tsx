'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminDashboard from '@/components/Dashboards/AdminDashboard'

export default function AdminPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminDashboard />
      </Layout>
    </AuthProvider>
  )
}
