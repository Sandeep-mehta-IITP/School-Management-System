'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminRoles from '@/components/Admin/AdminRoles'

export default function AdminRolesPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminRoles />
      </Layout>
    </AuthProvider>
  )
}
