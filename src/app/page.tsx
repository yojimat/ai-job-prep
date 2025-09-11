import ThemeToggle from '@/components/ui/ThemeToggle'
import { SignInButton, UserButton } from '@clerk/nextjs'
import React from 'react'

export default function HomePage() {
  return (
    <>
      <SignInButton />
      <UserButton />
      <ThemeToggle />
    </>
  )
}
