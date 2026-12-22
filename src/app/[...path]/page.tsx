import App from '../../App'
import { routes } from '../../site-data'

export const dynamicParams = false

export function generateStaticParams() {
  return routes.map(({ href }) => ({ path: href.split('/').filter(Boolean) }))
}

export default async function SectionPage({ params }: { params: Promise<{ path: string[] }> }) {
  return <App path={`/${(await params).path.join('/')}/`} />
}
