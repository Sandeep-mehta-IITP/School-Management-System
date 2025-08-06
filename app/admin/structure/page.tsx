'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminStructure from '@/components/Admin/AdminStructure'

export default function AdminStructurePage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminStructure />
      </Layout>
    </AuthProvider>
  )
}
