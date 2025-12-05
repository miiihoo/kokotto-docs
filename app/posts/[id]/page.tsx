import { notFound } from 'next/navigation'
import PostDetail from '@/components/PostDetail'
import { mockPosts, mockReactions } from '@/lib/mock-data'

interface PostDetailPageProps {
  params: {
    id: string
  }
}

export default function PostDetailPage({ params }: PostDetailPageProps) {
  const post = mockPosts.find((p) => p.id === params.id)
  const reactions = mockReactions.filter((r) => r.post_id === params.id)

  if (!post) {
    notFound()
  }

  return <PostDetail post={post} reactions={reactions} />
}






