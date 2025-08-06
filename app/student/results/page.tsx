'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentResults from '@/components/Student/StudentResults'

export default function StudentResultsPage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentResults />
      </Layout>
    </AuthProvider>
  )
}
