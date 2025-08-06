'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminAnnouncements from '@/components/Admin/AdminAnnouncements'

export default function AdminAnnouncementsPage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminAnnouncements />
      </Layout>
    </AuthProvider>
  )
}
