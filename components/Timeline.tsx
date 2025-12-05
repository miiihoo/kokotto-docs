import PostCard from './PostCard'
import { mockPosts } from '@/lib/mock-data'

export default function Timeline() {
  return (
    <div className="space-y-4">
      {mockPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}






