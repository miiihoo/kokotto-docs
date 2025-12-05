'use client'

interface ReactionButtonProps {
  reactionText: string
  onClick?: () => void
  isActive?: boolean
}

export default function ReactionButton({
  reactionText,
  onClick,
  isActive = false,
}: ReactionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? 'bg-pastel-pink text-white'
          : 'bg-white/50 text-text-gray border border-white/30 hover:bg-white/70'
      } active:scale-95`}
      aria-label={`${reactionText}でリアクション`}
    >
      {reactionText}
    </button>
  )
}






