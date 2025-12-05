'use client'

import Link from 'next/link'
import { getBackgroundColorClass, formatDate } from '@/lib/utils'
import TagChip from './ui/TagChip'
import ReactionButton from './ReactionButton'
import ReactionList from './ReactionList'
import type { Post, Reaction } from '@/lib/mock-data'

interface PostDetailProps {
  post: Post
  reactions: Reaction[]
}

export default function PostDetail({ post, reactions }: PostDetailProps) {
  const bgColorClass = getBackgroundColorClass(post.background_color)

  return (
    <div className="min-h-screen bg-default-gray">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-gray hover:text-pastel-pink mb-4 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>戻る</span>
        </Link>

        <div className={`post-card ${bgColorClass} mb-6`}>
          <div className="mb-4">
            <p className="text-text-gray whitespace-pre-wrap leading-relaxed text-lg">
              {post.content}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, index) => (
              <TagChip key={index} tag={tag} />
            ))}
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-white/30">
            <span className="text-sm text-text-gray font-medium">
              {post.user_display_name}
            </span>
            <span className="text-xs text-text-gray/70">
              {formatDate(post.created_at)}
            </span>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-lg font-bold text-text-gray mb-4">リアクション</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            <ReactionButton reactionText="頑張れ" />
            <ReactionButton reactionText="わかる" />
            <ReactionButton reactionText="できるよ" />
            <ReactionButton reactionText="+ カスタム" />
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold text-text-gray mb-4">
            リアクション一覧（{reactions.length}件）
          </h2>
          <ReactionList reactions={reactions} />
        </div>
      </div>
    </div>
  )
}






