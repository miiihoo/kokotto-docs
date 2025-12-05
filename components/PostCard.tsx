'use client'

import Link from 'next/link'
import { getBackgroundColorClass, formatDate } from '@/lib/utils'
import TagChip from './ui/TagChip'
import ReactionButton from './ReactionButton'
import type { Post } from '@/lib/mock-data'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const bgColorClass = getBackgroundColorClass(post.background_color)

  return (
    <Link href={`/posts/${post.id}`}>
      <div className={`post-card ${bgColorClass} cursor-pointer`}>
        <div className="mb-3">
          <p className="text-text-gray whitespace-pre-wrap leading-relaxed">
            {post.content}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag, index) => (
            <TagChip key={index} tag={tag} />
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/30">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-gray font-medium">
              {post.user_display_name}
            </span>
            <span className="text-xs text-text-gray/70">
              {formatDate(post.created_at)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-text-gray/70">
              {post.reaction_count}件のリアクション
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}






