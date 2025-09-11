import { ClerkProvider as OriginalClerkProvider } from '@clerk/nextjs'

export default function ClerkProvider({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <OriginalClerkProvider>{children}</OriginalClerkProvider>
  )
}
