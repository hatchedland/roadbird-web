import type { Metadata } from 'next'
import { Legal } from '@/components/legal'

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What Roadbird collects, why, who it is shared with, and how to delete it.' }
export default function Page() { return <Legal name="privacy" /> }
