import { createFileRoute } from '@tanstack/react-router'
import { PostGenerator } from '../features/post-me/PostGenerator'

export const Route = createFileRoute('/post-me')({
  component: PostGenerator,
})
