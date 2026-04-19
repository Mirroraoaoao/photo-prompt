import { promptMetadataEntries } from './data/prompts.metadata.generated.js'

export function buildStructuredData() {
  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Multi-Model Prompt Atlas',
    inLanguage: 'zh-CN',
    description:
      '收录 Banana 与 GPT-image-2 的提示词和案例图，支持搜索、模型筛选、内容分类与一键复制。',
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
