'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherAnnouncements from '@/components/Teacher/TeacherAnnouncements'

export default function TeacherAnnouncementsPage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherAnnouncements />
      </Layout>
    </AuthProvider>
  )
}
