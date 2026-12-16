import Link from 'next/link'
import { Footer, Nav, Road } from '@/components/ui'

export default function NotFound() {
  return <><header className="top"><Nav /><div id="main" className="lead wrap"><h1>This road doesn’t go anywhere</h1><p>The page isn’t here. <Link href="/">Go back to the start</Link>.</p></div></header><Road /><Footer animated={false} /></>
}
