'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import TeacherClasses from '@/components/Teacher/TeacherClasses'

export default function TeacherClassesPage() {
  return (
    <AuthProvider>
      <Layout>
        <TeacherClasses />
      </Layout>
    </AuthProvider>
  )
}
