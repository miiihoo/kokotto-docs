import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-default-gray flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-gray mb-4">404</h1>
        <p className="text-text-gray/70 mb-8">ページが見つかりませんでした</p>
        <Link
          href="/"
          className="btn-primary inline-block"
        >
          ホームに戻る
        </Link>
      </div>
    </div>
  )
}






