'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalDashboard from '@/components/Dashboards/PrincipalDashboard'

export default function PrincipalPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalDashboard />
      </Layout>
    </AuthProvider>
  )
}
