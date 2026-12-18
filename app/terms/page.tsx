import type { Metadata } from 'next'
import { Legal } from '@/components/legal'

export const metadata: Metadata = { title: 'Terms of Use', description: 'The rules for using Roadbird.', alternates: { canonical: '/terms' } }
export default function Page() { return <Legal name="terms" /> }
