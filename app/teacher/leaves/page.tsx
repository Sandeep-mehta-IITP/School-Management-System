'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherLeaves from '@/components/Teacher/TeacherLeaves'

export default function TeacherLeavesPage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherLeaves />
      </Layout>
    </AuthProvider>
  )
}
