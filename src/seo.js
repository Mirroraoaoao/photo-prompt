import { promptEntries } from './data/prompts.js'

export function buildStructuredData() {
  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Banana Prompt Lexicon',
    inLanguage: 'zh-CN',
    description: '探索由 Banana 模型驱动的视觉艺术精选集，支持搜索、分类筛选与一键复制提示词。',
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: promptEntries.length,
      itemListElement: promptEntries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${entry.titleZh} | ${entry.title}`,
        description: entry.excerpt,
      })),
    },
  }

  return `<script type="application/ld+json">${JSON.stringify(collectionPage)}</script>`
}
