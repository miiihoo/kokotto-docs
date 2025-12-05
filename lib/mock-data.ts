export interface Post {
  id: string
  user_id: string
  user_display_name: string
  content: string
  background_color: string
  tags: string[]
  reaction_count: number
  comment_count: number
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface Reaction {
  id: string
  post_id: string
  user_id: string
  user_display_name: string
  reaction_type: 'standard' | 'custom'
  reaction_text: string
  comment?: string
  created_at: string
}

export const mockPosts: Post[] = [
  {
    id: '1',
    user_id: 'user-1',
    user_display_name: 'みか',
    content: '今日は過去問2年分解いた。緊張するけど一歩前進できた',
    background_color: 'pastel_sky',
    tags: ['#緊張', '#一歩前進'],
    reaction_count: 3,
    comment_count: 1,
    is_public: true,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    user_id: 'user-2',
    user_display_name: 'ゆう',
    content: '断られたけど課題をメモできた',
    background_color: 'pastel_pink',
    tags: ['#もやもや', '#少し前進'],
    reaction_count: 2,
    comment_count: 0,
    is_public: true,
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    user_id: 'user-3',
    user_display_name: 'さな',
    content: '朝カフェでピンク背景に「#ありがとう #ちょっと疲れた」と投稿。フリーランスコミュニティから「わかる！」を受け取る。',
    background_color: 'pastel_lemon',
    tags: ['#ありがとう', '#ちょっと疲れた'],
    reaction_count: 5,
    comment_count: 2,
    is_public: true,
    created_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockReactions: Reaction[] = [
  {
    id: 'reaction-1',
    post_id: '1',
    user_id: 'user-2',
    user_display_name: 'ゆう',
    reaction_type: 'standard',
    reaction_text: 'わかる',
    comment: '同じ気持ちです。一緒に深呼吸しましょう。',
    created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'reaction-2',
    post_id: '1',
    user_id: 'user-3',
    user_display_name: 'さな',
    reaction_type: 'standard',
    reaction_text: 'できるよ',
    comment: '一歩前進できたの、すごくえらいよ。',
    created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
]






