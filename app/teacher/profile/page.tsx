'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherProfile from '@/components/Teacher/TeacherProfile'

export default function TeacherProfilePage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherProfile />
      </Layout>
    </AuthProvider>
  )
}
