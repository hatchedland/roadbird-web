import type { Metadata } from 'next'
import { Legal } from '@/components/legal'

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What Roadbird collects, why, who it is shared with, and how to delete it.', alternates: { canonical: '/privacy' } }
export default function Page() { return <Legal name="privacy" /> }
