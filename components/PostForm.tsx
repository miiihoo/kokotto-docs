'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const BACKGROUND_COLORS = [
  { value: 'pastel_sky', label: 'Sky', color: 'bg-pastel-sky' },
  { value: 'pastel_pink', label: 'Pink', color: 'bg-pastel-pink' },
  { value: 'pastel_lemon', label: 'Lemon', color: 'bg-pastel-lemon' },
  { value: 'pastel_lavender', label: 'Lavender', color: 'bg-pastel-lavender' },
  { value: 'pastel_mint', label: 'Mint', color: 'bg-pastel-mint' },
  { value: 'gray', label: 'グレー', color: 'bg-default-gray' },
]

const RECOMMENDED_TAGS = [
  '#模試おつかれ',
  '#過去問チャレンジ',
  '#緊張',
  '#一歩前進',
  '#もやもや',
  '#ほっとした',
  '#ありがとう',
]

export default function PostForm() {
  const router = useRouter()
  const [content, setContent] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [backgroundColor, setBackgroundColor] = useState('gray')
  const [isPublic, setIsPublic] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsSubmitting(true)
    // TODO: API呼び出しを実装
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    router.push('/')
  }

  return (
    <div>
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

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-text-gray mb-2">
            投稿内容
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="今日の気持ちを1行から気軽に書いてみてください"
            className="w-full min-h-[120px] p-3 border border-border-gray rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-pastel-pink focus:border-transparent"
            maxLength={5000}
          />
          <p className="text-xs text-text-gray/70 mt-1 text-right">
            {content.length} / 5000文字
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-gray mb-2">
            感情タグを選ぶ（複数選択可）
          </label>
          <div className="flex flex-wrap gap-2">
            {RECOMMENDED_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                  selectedTags.includes(tag)
                    ? 'bg-pastel-pink text-white'
                    : 'bg-white border border-border-gray text-text-gray hover:bg-default-gray'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-gray mb-2">
            背景色を選ぶ
          </label>
          <div className="flex flex-wrap gap-2">
            {BACKGROUND_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => setBackgroundColor(color.value)}
                className={`w-12 h-12 rounded-lg border-2 transition-all ${
                  backgroundColor === color.value
                    ? 'border-pastel-pink scale-110'
                    : 'border-border-gray hover:border-pastel-pink/50'
                } ${color.color}`}
                aria-label={color.label}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-gray mb-2">
            公開設定
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                checked={isPublic}
                onChange={() => setIsPublic(true)}
                className="w-4 h-4 text-pastel-pink focus:ring-pastel-pink"
              />
              <span className="text-text-gray">公開</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                checked={!isPublic}
                onChange={() => setIsPublic(false)}
                className="w-4 h-4 text-pastel-pink focus:ring-pastel-pink"
              />
              <span className="text-text-gray">非公開</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-secondary flex-1"
          >
            キャンセル
          </button>
          <button
            type="submit"
            disabled={!content.trim() || isSubmitting}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? '投稿中...' : '投稿する'}
          </button>
        </div>
      </form>
    </div>
  )
}




