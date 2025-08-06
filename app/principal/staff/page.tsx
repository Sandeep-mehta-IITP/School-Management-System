'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalStaff from '@/components/Principal/PrincipalStaff'

export default function PrincipalStaffPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalStaff />
      </Layout>
    </AuthProvider>
  )
}
