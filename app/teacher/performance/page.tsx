'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherPerformance from '@/components/Teacher/TeacherPerformance'

export default function TeacherPerformancePage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherPerformance />
      </Layout>
    </AuthProvider>
  )
}
