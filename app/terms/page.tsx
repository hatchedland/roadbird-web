import type { Metadata } from 'next'
import { Legal } from '@/components/legal'

export const metadata: Metadata = { title: 'Terms of Use', description: 'The rules for using Roadbird.' }
export default function Page() { return <Legal name="terms" /> }
