import ReactionItem from './ReactionItem'
import type { Reaction } from '@/lib/mock-data'

interface ReactionListProps {
  reactions: Reaction[]
}

export default function ReactionList({ reactions }: ReactionListProps) {
  if (reactions.length === 0) {
    return (
      <p className="text-text-gray/70 text-center py-8">
        まだリアクションがありません
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {reactions.map((reaction) => (
        <ReactionItem key={reaction.id} reaction={reaction} />
      ))}
    </div>
  )
}






