import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../index.css'

export const metadata: Metadata = {
  title: 'NUCFRLANMPE — Peace and Labour Justice',
  description: 'National Union of Chemical, Footwear, Rubber, Leather and Non-Metallic Products Employees.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en-NG"><body>{children}</body></html>
}
