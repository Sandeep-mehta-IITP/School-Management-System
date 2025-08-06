'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalOverview from '@/components/Principal/PrincipalOverview'

export default function PrincipalOverviewPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalOverview />
      </Layout>
    </AuthProvider>
  )
}
