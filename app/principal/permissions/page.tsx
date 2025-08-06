'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalPermissions from '@/components/Principal/PrincipalPermissions'

export default function PrincipalPermissionsPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalPermissions />
      </Layout>
    </AuthProvider>
  )
}
