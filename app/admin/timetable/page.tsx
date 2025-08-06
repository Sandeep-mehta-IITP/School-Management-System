'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import AdminTimetable from '@/components/Admin/AdminTimetable'

export default function AdminTimetablePage() {
  return (
    <AuthProvider>
      <Layout>
        <AdminTimetable />
      </Layout>
    </AuthProvider>
  )
}
