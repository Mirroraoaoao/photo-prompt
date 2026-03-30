import { promptMetadataEntries } from './data/prompts.metadata.generated.js'

export function buildStructuredData() {
  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Banana Prompt Lexicon',
    inLanguage: 'zh-CN',
    description: '收录的 Nano Banana 提示词与示例图，支持搜索、分类筛选与一键复制。',
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: promptMetadataEntries.length,
      itemListElement: promptMetadataEntries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: entry.titleZh && entry.titleZh !== entry.title ? `${entry.titleZh} | ${entry.title}` : entry.title,
        description: entry.excerpt,
      })),
    },
  }

  return `<script type="application/ld+json">${JSON.stringify(collectionPage)}</script>`
}
