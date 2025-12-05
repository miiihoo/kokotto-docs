interface TagChipProps {
  tag: string
}

export default function TagChip({ tag }: TagChipProps) {
  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white/50 text-text-gray border border-white/30">
      {tag}
    </span>
  )
}






