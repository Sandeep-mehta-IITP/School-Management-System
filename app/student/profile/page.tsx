'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import StudentProfile from '@/components/Student/StudentProfile'

export default function StudentProfilePage() {
  return (
    <AuthProvider>
      <Layout>
        <StudentProfile />
      </Layout>
    </AuthProvider>
  )
}
