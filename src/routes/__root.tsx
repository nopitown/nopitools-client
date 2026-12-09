import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { DashboardLayout } from '../components/DashboardLayout'
import logo from '../assets/nopitown-logo.svg?url'
import styles from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width,initial-scale=1' },
      { title: 'Nopi Tools' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: logo },
      { rel: 'stylesheet', href: styles },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
        <Scripts />
      </body>
    </html>
  )
}
