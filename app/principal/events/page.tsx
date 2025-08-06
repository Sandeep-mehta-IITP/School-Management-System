'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalEvents from '@/components/Principal/PrincipalEvents'

export default function PrincipalEventsPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalEvents />
      </Layout>
    </AuthProvider>
  )
}
