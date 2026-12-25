export const TOPIC_SLUGS = ['engineering', 'ai', 'trading', 'work', 'notes'] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export interface TopicMeta {
  slug: TopicSlug;
  label: string;
  description: string;
}

export const TOPICS: Record<TopicSlug, TopicMeta> = {
  engineering: {
    slug: 'engineering',
    label: '工程實戰',
    description: '系統架構、除錯現場、效能取捨與統計驗證。',
  },
  ai: {
    slug: 'ai',
    label: 'AI 協作',
    description: '與 AI 共事的邊界、重構翻車、能力放大與判斷力。',
  },
  trading: {
    slug: 'trading',
    label: '交易思維',
    description: '自動交易系統、風險控制，以及從市場延伸出的決策觀。',
  },
  work: {
    slug: 'work',
    label: '工作與價值',
    description: '求職破圈、接案溝通、定價與經驗庫存。',
  },
  notes: {
    slug: 'notes',
    label: '思考隨筆',
    description: '學習與靈感、思考表達、隱私界線與好奇心。',
  },
};

export const TOPIC_LIST: TopicMeta[] = TOPIC_SLUGS.map((slug) => TOPICS[slug]);

export function sortPostsByDateDesc<T extends { id: string; data: { date: Date } }>(
  posts: ReadonlyArray<T>,
): T[] {
  return [...posts].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );
}

export function countPostsByTopic(
  posts: ReadonlyArray<{ data: { topics: TopicSlug[] } }>,
): Record<TopicSlug, number> {
  const counts = Object.fromEntries(TOPIC_SLUGS.map((slug) => [slug, 0])) as Record<
    TopicSlug,
    number
  >;
  for (const post of posts) {
    for (const topic of new Set(post.data.topics)) {
      counts[topic] += 1;
    }
  }
  return counts;
}
