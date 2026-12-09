import { createFileRoute } from '@tanstack/react-router'
import { IconGenerator } from '../features/icon-me/IconGenerator'

export const Route = createFileRoute('/icon-me')({
  component: IconGenerator,
})
