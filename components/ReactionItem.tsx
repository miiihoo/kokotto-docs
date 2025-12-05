import { formatDate } from '@/lib/utils'
import type { Reaction } from '@/lib/mock-data'

interface ReactionItemProps {
  reaction: Reaction
}

export default function ReactionItem({ reaction }: ReactionItemProps) {
  return (
    <div className="p-4 bg-default-gray rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-medium text-text-gray">
          {reaction.user_display_name}
        </span>
        <span className="text-pastel-pink font-medium">
          「{reaction.reaction_text}」
        </span>
      </div>
      {reaction.comment && (
        <p className="text-text-gray text-sm mb-2">{reaction.comment}</p>
      )}
      <span className="text-xs text-text-gray/70">
        {formatDate(reaction.created_at)}
      </span>
    </div>
  )
}






