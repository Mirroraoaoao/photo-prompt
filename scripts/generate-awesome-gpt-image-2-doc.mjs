import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const SOURCE_REPO_URL = 'https://github.com/EvoLinkAI/awesome-gpt-image-2-prompts'
const SOURCE_RAW_BASE_URL =
  'https://raw.githubusercontent.com/EvoLinkAI/awesome-gpt-image-2-prompts/main'

const SOURCES = {
  zh: {
    url: `${SOURCE_RAW_BASE_URL}/README_zh-CN.md`,
    fallback: path.join(projectRoot, '.codex-temp', 'README_gpt_image_2_zh.md'),
    outputPath: path.join(projectRoot, 'docs', 'awesome-gpt-image-2-prompts.md'),
  },
  en: {
    url: `${SOURCE_RAW_BASE_URL}/README.md`,
    fallback: path.join(projectRoot, '.codex-temp', 'README_gpt_image_2_en.md'),
    outputPath: path.join(projectRoot, 'docs', 'awesome-gpt-image-2-prompts.en.md'),
  },
}

const CATEGORY_TITLE_MAP_ZH = {
  '人像与摄影案例': 'Portrait & Photography',
  '海报与插画案例': 'Poster & Illustration',
  '角色设计案例': 'Character Design',
  'UI 与社交媒体截图案例': 'UI & Social Media',
  '模型对比与社区案例': 'Model Comparison & Community',
}

const CATEGORY_TITLE_MAP_EN = {
  'Portrait & Photography Cases': 'Portrait & Photography',
  'Poster & Illustration Cases': 'Poster & Illustration',
  'Character Design Cases': 'Character Design',
  'UI & Social Media Mockup Cases': 'UI & Social Media',
  'Comparison & Community Examples': 'Model Comparison & Community',
}

function normalizeText(text) {
  return String(text ?? '').replace(/\r\n/g, '\n')
}

async function readSourceReadme(locale) {
  const source = SOURCES[locale]

  try {
    const response = await fetch(source.url, {
      headers: {
        'user-agent': 'photo-prompt-gpt-image-2-doc-generator',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    return normalizeText(await response.text())
  } catch (error) {
    return normalizeText(await fs.readFile(source.fallback, 'utf8'))
  }
}

function resolveImageUrl(imageUrl) {
  if (!imageUrl) {
    return ''
  }

  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl
  }

  if (imageUrl.startsWith('./')) {
    return `${SOURCE_RAW_BASE_URL}/${imageUrl.slice(2)}`
  }

  return `${SOURCE_RAW_BASE_URL}/${imageUrl.replace(/^\//, '')}`
}

function parseReadme(content, locale) {
  const categoryMap = locale === 'zh' ? CATEGORY_TITLE_MAP_ZH : CATEGORY_TITLE_MAP_EN
  const categoryPattern = /^## (.+)$/
  const lines = normalizeText(content).split('\n')
  const categories = []
  let currentCategory = null

  const finishCategory = () => {
    if (!currentCategory) {
      return
    }

    if (currentCategory.lines.some((line) => line.startsWith('### '))) {
      categories.push(currentCategory)
    }

    currentCategory = null
  }

  for (const line of lines) {
    const categoryMatch = line.match(categoryPattern)

    if (categoryMatch) {
      finishCategory()
      const rawTitle = categoryMatch[1].trim()
      const mappedTitle = categoryMap[rawTitle]

      currentCategory = mappedTitle
        ? {
            rawTitle,
            title: mappedTitle,
            lines: [],
          }
        : null
      continue
    }

    if (currentCategory) {
      currentCategory.lines.push(line)
    }
  }

  finishCategory()

  return categories.map((category, categoryIndex) => ({
    id: String(categoryIndex + 1),
    title: category.title,
    items: parseCaseBlocks(category.lines, locale, String(categoryIndex + 1)),
  }))
}

function parseCaseBlocks(lines, locale, categoryId) {
  const blocks = []
  let currentBlock = null

  const finishBlock = () => {
    if (!currentBlock) {
      return
    }

    blocks.push(parseCaseBlock(currentBlock, locale, categoryId))
    currentBlock = null
  }

  for (const line of lines) {
    if (line.startsWith('### ')) {
      finishBlock()
      currentBlock = {
        heading: line.trim(),
        lines: [],
      }
      continue
    }

    if (currentBlock) {
      currentBlock.lines.push(line)
    }
  }

  finishBlock()
  return blocks.filter((item) => item.prompt)
}

function parseCaseBlock(block, locale, categoryId) {
  const heading = parseCaseHeading(block.heading, locale)
  const body = normalizeText(block.lines.join('\n'))
  const promptMatch = body.match(/```([^\n`]*)\n([\s\S]*?)```/)
  const promptLanguage = promptMatch?.[1]?.trim() || 'text'
  const prompt = promptMatch?.[2]?.trim() || ''

  const imageUrls = Array.from(
    new Set(
      [...body.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)].map((match) => resolveImageUrl(match[1])),
    ),
  )

  return {
    id: `${categoryId}.${heading.caseIndex}`,
    title: heading.title,
    sourceLabel: heading.authorLabel,
    sourceUrl: heading.authorUrl,
    imageUrls,
    promptLanguage,
    prompt,
  }
}

function parseCaseHeading(heading, locale) {
  const pattern =
    locale === 'zh'
      ? /^###\s+案例\s*(\d+)\s*[:：]\s*\[(.+?)\]\((https?:\/\/[^)]+)\)\s+\(by\s+\[([^\]]+)\]\((https?:\/\/[^)]+)\)\)\s*$/
      : /^###\s+Case\s+(\d+)\s*:\s*\[(.+?)\]\((https?:\/\/[^)]+)\)\s+\(by\s+\[([^\]]+)\]\((https?:\/\/[^)]+)\)\)\s*$/

  const match = heading.match(pattern)

  if (!match) {
    return {
      caseIndex: '0',
      title: heading.replace(/^###\s+/, '').trim(),
      authorLabel: '',
      authorUrl: '',
    }
  }

  return {
    caseIndex: match[1],
    title: match[2].trim(),
    authorLabel: match[4].trim(),
    authorUrl: match[5],
  }
}

function buildMarkdown(locale, categories) {
  const items = categories.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      categoryId: category.id,
      categoryTitle: category.title,
    })),
  )
  const remoteImageCount = items.reduce((count, item) => count + item.imageUrls.length, 0)

  const lines = [
    locale === 'zh'
      ? '# Awesome GPT-image-2 Prompt Collection'
      : '# Awesome GPT-image-2 Prompt Collection',
    '',
    `- Source repo: ${SOURCE_REPO_URL}`,
    `- Extracted at: ${new Date().toISOString().slice(0, 10)}`,
    `- Prompt items: ${items.length}`,
    `- Remote images: ${remoteImageCount}`,
    '- License note: CC BY 4.0 (follow the source repository statement)',
    '',
    locale === 'zh'
      ? '> Note: this document is generated from the original `README_zh-CN.md`, preserving case titles, prompts, source attribution, and image references.'
      : '> Note: this document is generated from the original `README.md`, preserving case titles, prompts, source attribution, and image references.',
    '',
  ]

  let currentCategoryId = ''

  for (const item of items) {
    if (item.categoryId !== currentCategoryId) {
      currentCategoryId = item.categoryId
      lines.push(`## ${item.categoryId}. ${item.categoryTitle}`)
      lines.push('')
    }

    lines.push(`### ${item.id}. ${item.title}`)
    lines.push('')

    if (item.sourceLabel) {
      lines.push(`Source: [${item.sourceLabel}](${item.sourceUrl})`)
      lines.push('')
    }

    for (const imageUrl of item.imageUrls) {
      lines.push(`![${item.id} sample image](${imageUrl})`)
      lines.push('')
    }

    lines.push(`\`\`\`${item.promptLanguage}`)
    lines.push(item.prompt)
    lines.push('```')
    lines.push('')
  }

  return `${lines.join('\n').trim()}\n`
}

async function main() {
  const [zhReadme, enReadme] = await Promise.all([readSourceReadme('zh'), readSourceReadme('en')])
  const zhMarkdown = buildMarkdown('zh', parseReadme(zhReadme, 'zh'))
  const enMarkdown = buildMarkdown('en', parseReadme(enReadme, 'en'))

  await fs.mkdir(path.join(projectRoot, 'docs'), { recursive: true })
  await fs.writeFile(SOURCES.zh.outputPath, zhMarkdown, 'utf8')
  await fs.writeFile(SOURCES.en.outputPath, enMarkdown, 'utf8')

  console.log(`Generated GPT-image-2 docs at ${path.relative(projectRoot, SOURCES.zh.outputPath)}`)
  console.log(`Generated GPT-image-2 docs at ${path.relative(projectRoot, SOURCES.en.outputPath)}`)
}

await main()
