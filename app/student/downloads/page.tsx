'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentDownloads from '@/components/Student/StudentDownloads'

export default function StudentDownloadsPage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentDownloads />
      </Layout>
    </AuthProvider>
  )
}
