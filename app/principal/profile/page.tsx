'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalProfile from '@/components/Principal/PrincipalProfile'

export default function PrincipalProfilePage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalProfile />
      </Layout>
    </AuthProvider>
  )
}
