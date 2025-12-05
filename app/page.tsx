import Timeline from '@/components/Timeline'
import Navigation from '@/components/layout/Navigation'
import CreatePostButton from '@/components/CreatePostButton'

export default function Home() {
  return (
    <div className="min-h-screen bg-default-gray">
      <Navigation />
      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <Timeline />
        <CreatePostButton />
      </main>
    </div>
  )
}






