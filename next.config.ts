import type { NextConfig } from 'next'

// GitHub Pages serves plain files, so the build exports them to out/.
export default { output: 'export', images: { unoptimized: true } } satisfies NextConfig
