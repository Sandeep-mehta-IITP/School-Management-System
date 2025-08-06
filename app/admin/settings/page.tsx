'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminSettings from '@/components/Admin/AdminSettings'

export default function AdminSettingsPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminSettings />
      </Layout>
    </AuthProvider>
  )
}
