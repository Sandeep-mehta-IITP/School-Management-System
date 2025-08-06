'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminUsers from '@/components/Admin/AdminUsers'

export default function AdminUsersPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminUsers />
      </Layout>
    </AuthProvider>
  )
}
