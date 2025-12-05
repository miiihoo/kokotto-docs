'use client'

import Link from 'next/link'

export default function CreatePostButton() {
  return (
    <Link
      href="/posts/create"
      className="fixed bottom-6 right-6 w-14 h-14 bg-pastel-pink text-white rounded-full shadow-lg flex items-center justify-center hover:bg-pastel-pink/90 transition-all duration-200 active:scale-95 z-40"
      aria-label="投稿を作成"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 4v16m8-8H4"
        />
      </svg>
    </Link>
  )
}






