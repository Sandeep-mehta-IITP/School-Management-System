'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalReports from '@/components/Principal/PrincipalReports'

export default function PrincipalReportsPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalReports />
      </Layout>
    </AuthProvider>
  )
}
