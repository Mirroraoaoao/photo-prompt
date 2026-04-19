import test from 'node:test'
import assert from 'node:assert/strict'

import {
  buildCatalogCategories,
  filterPromptEntries,
  buildModelFamilies,
  buildDisplayExcerpt,
} from '../src/data/prompt-catalog.js'
import { parsePromptDoc } from '../src/data/prompt-doc-parser.js'
import { promptMetadataEntries } from '../src/data/prompts.metadata.generated.js'

const sampleEntries = [
  {
    id: 'banana-1',
    title: 'Banana Portrait',
    titleZh: '香蕉人像',
    filterGroup: 'portrait',
    categoryLabel: '1.1',
    categoryTitle: 'Portrait',
    categoryTitleZh: '人像',
    filterLabel: '人像 / Portrait',
    excerpt: 'banana sample',
    prompt: 'cinematic portrait',
    sourceLabel: '@banana',
    modelFamily: 'banana',
    modelLabel: 'Banana',
    tags: ['banana', 'portrait'],
  },
  {
    id: 'gpt-1',
    title: 'Poster Builder',
    titleZh: '海报生成',
    filterGroup: 'poster',
    categoryLabel: '2.1',
    categoryTitle: 'Poster',
    categoryTitleZh: '海报',
    filterLabel: '海报 / Poster',
    excerpt: 'gpt sample',
    prompt: 'poster layout',
    sourceLabel: '@gpt',
    modelFamily: 'gpt-image-2',
    modelLabel: 'GPT-image-2',
    tags: ['gpt-image-2', 'poster'],
  },
]

test('buildCatalogCategories prepends all option', () => {
  const categories = buildCatalogCategories([
    {
      id: 'portrait',
      label: '人像',
      en: 'Portrait',
    },
  ])

  assert.equal(categories[0].id, 'all')
  assert.deepEqual(categories[1], {
    id: 'portrait',
    label: '人像',
    en: 'Portrait',
  })
})

test('buildModelFamilies returns model family filters', () => {
  const models = buildModelFamilies(sampleEntries)

  assert.deepEqual(models, [
    { id: 'all', label: '全部模型', en: 'All Models' },
    { id: 'banana', label: 'Banana', en: 'Banana' },
    { id: 'gpt-image-2', label: 'GPT-image-2', en: 'GPT-image-2' },
  ])
})

test('filterPromptEntries filters by model family', () => {
  const filtered = filterPromptEntries(sampleEntries, {
    activeCategory: 'all',
    activeModelFamily: 'gpt-image-2',
    searchKeyword: '',
  })

  assert.deepEqual(filtered.map((entry) => entry.id), ['gpt-1'])
})

test('filterPromptEntries matches title and source labels', () => {
  const filtered = filterPromptEntries(sampleEntries, {
    activeCategory: 'all',
    activeModelFamily: 'all',
    searchKeyword: 'banana',
  })

  assert.deepEqual(filtered.map((entry) => entry.id), ['banana-1'])
})

test('buildDisplayExcerpt switches by locale', () => {
  const entry = {
    excerpt: 'English excerpt',
    excerptZh: '中文摘要',
  }

  assert.equal(buildDisplayExcerpt(entry, 'en'), 'English excerpt')
  assert.equal(buildDisplayExcerpt(entry, 'zh'), '中文摘要')
})

test('GPT-image-2 metadata falls back to English excerpt for non-English source text', () => {
  const fallbackTargets = [
    'A/B Test Signed Output',
    'duct-tape-1 Text Rendering Showcase',
    'MAI-Image-2 vs GPT vs Nano Banana Pro',
  ]

  for (const title of fallbackTargets) {
    const entry = promptMetadataEntries.find((item) => item.title === title)

    assert.ok(entry, `Missing metadata entry: ${title}`)
    assert.equal(entry.excerpt, `Case study: ${title}.`)
  }
})

test('GPT-image-2 metadata uses English titles in English locale data', () => {
  const expectedTitles = new Map([
    ['低角度 POV 时尚大片', 'Low-Angle POV Fashion Editorial'],
    ['创意书法字体设计', 'Creative Calligraphy Lettering Design'],
    ['四模型写实角色设定表对决', 'Four-Model Realistic Character Sheet Comparison'],
    ['四提示词创意截图组', 'Four-Prompt Creative Screenshot Set'],
    ['特朗普与拜登在椭圆形办公室握手', 'Trump and Biden Handshake in the Oval Office'],
  ])

  for (const [titleZh, expectedEnglishTitle] of expectedTitles) {
    const entry = promptMetadataEntries.find((item) => item.titleZh === titleZh)

    assert.ok(entry, `Missing metadata entry: ${titleZh}`)
    assert.equal(entry.title, expectedEnglishTitle)
  }
})

test('parsePromptDoc builds category and model fields per source', () => {
  const markdown = `
## 1. Portrait & Photography

### 1.1. Convenience Store Neon Portrait

夜间霓虹便利店人像案例。
Source: [@BubbleBrain](https://x.com/BubbleBrain)

![1.1 sample image](https://example.com/output.jpg)

\`\`\`text
cinematic portrait
\`\`\`
`

  const parsed = parsePromptDoc(markdown, {
    modelFamily: 'gpt-image-2',
    modelLabel: 'GPT-image-2',
    categoryPrefix: 'gpt-image-2',
    categoryLabelMap: {
      'Portrait & Photography': '人像与摄影',
    },
  })

  assert.deepEqual(parsed.categories, [
    {
      index: '1',
      title: 'Portrait & Photography',
      id: 'gpt-image-2-category-1',
      labelZh: '人像与摄影',
    },
  ])

  assert.equal(parsed.entries[0].modelFamily, 'gpt-image-2')
  assert.equal(parsed.entries[0].modelLabel, 'GPT-image-2')
  assert.equal(parsed.entries[0].filterGroup, 'gpt-image-2-category-1')
})
