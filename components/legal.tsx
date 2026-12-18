import { readFileSync } from 'node:fs'
import { Footer, Nav } from './ui'

/** The wording lives in content/, as plain HTML. */
export const Legal = ({ name }: { name: 'privacy' | 'terms' }) => (
  <><Nav />
    <main id="main" className="legal" dangerouslySetInnerHTML={{ __html: readFileSync(`content/${name}.html`, 'utf8') }} />
    <Footer animated={false} /></>
)
