'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentAnnouncements from '@/components/Student/StudentAnnouncements'

export default function StudentAnnouncementsPage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentAnnouncements />
      </Layout>
    </AuthProvider>
  )
}
