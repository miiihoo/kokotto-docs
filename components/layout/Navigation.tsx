'use client'

import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-border-gray sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 max-w-2xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-rounded font-bold text-pastel-pink">
            ここっと
          </Link>
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-full hover:bg-default-gray transition-colors"
              aria-label="通知"
            >
              <svg
                className="w-6 h-6 text-text-gray"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <button
              className="p-2 rounded-full hover:bg-default-gray transition-colors"
              aria-label="プロフィール"
            >
              <svg
                className="w-6 h-6 text-text-gray"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}






