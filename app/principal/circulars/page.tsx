'use client'

import React from 'react'
import { AuthProvider } from '@/contexts/AuthContext'
import Layout from '@/components/Layout/Layout'
import PrincipalCirculars from '@/components/Principal/PrincipalCirculars'

export default function PrincipalCircularsPage() {
  return (
    <AuthProvider>
      <Layout>
        <PrincipalCirculars />
      </Layout>
    </AuthProvider>
  )
}
