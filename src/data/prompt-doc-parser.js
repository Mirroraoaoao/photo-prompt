const ZH_CATEGORY = '分类'
const ZH_SOURCE = '来源'
const ZH_FORMAT = '格式'
const ZH_SAMPLE = '示例图'

export function parsePromptDoc(markdown, options = {}) {
  const {
    modelFamily = 'unknown',
    modelLabel = modelFamily,
    categoryPrefix = modelFamily,
    categoryLabelMap = {},
    titleZhMap = {},
  } = options

  const lines = normalizeText(markdown).split('\n')
  const categories = []
  const entries = []

  let currentCategory = null
  let currentEntry = null
  let inCodeBlock = false

  const finishEntry = () => {
    if (!currentCategory || !currentEntry) {
      currentEntry = null
      inCodeBlock = false
      return
    }

    const prompt = currentEntry.promptLines.join('\n').trim()

    if (!prompt) {
      currentEntry = null
      inCodeBlock = false
      return
    }

    const description = compactText(currentEntry.descriptionLines.join(' '))
    const source = parseSource(currentEntry.sourceLine)
    const primaryImage = currentEntry.images[0] ?? ''
    const sectionToken = currentEntry.sectionId.replace(/\./g, '-')

    entries.push({
      id: `${modelFamily}-doc-${sectionToken}`,
      slug: `${modelFamily}-prompt-${sectionToken}`,
      title: currentEntry.title,
      titleZh: titleZhMap[currentEntry.title] ?? currentEntry.title,
      filterGroup: currentCategory.id,
      filterLabel: `${currentCategory.labelZh} / ${currentCategory.title}`,
      categoryLabel: currentEntry.sectionId,
      categoryTitle: currentCategory.title,
      categoryTitleZh: currentCategory.labelZh,
      image: primaryImage,
      imageAlt: `${currentEntry.title} ${ZH_SAMPLE}`,
      excerpt: buildExcerpt(description, prompt),
      prompt,
      seed: currentEntry.sectionId,
      guidance: currentEntry.promptLanguage.toUpperCase(),
      tags: buildTags(currentCategory, currentEntry, source, modelFamily, modelLabel),
      metaPrimaryLabel: ZH_CATEGORY,
      metaPrimaryValue: currentCategory.labelZh,
      metaSecondaryLabel: source.label ? ZH_SOURCE : ZH_FORMAT,
      metaSecondaryValue: source.label || currentEntry.promptLanguage.toUpperCase(),
      sourceLabel: source.label,
      sourceUrl: source.url,
      promptLanguage: currentEntry.promptLanguage,
      modelFamily,
      modelLabel,
    })

    currentEntry = null
    inCodeBlock = false
  }

  for (const line of lines) {
    if (!inCodeBlock) {
      const categoryMatch = line.match(/^## (\d+)\.\s+(.+)$/)
      if (categoryMatch) {
        finishEntry()
        const categoryTitle = categoryMatch[2].trim()
        currentCategory = {
          index: categoryMatch[1],
          title: categoryTitle,
          id: `${categoryPrefix}-category-${categoryMatch[1]}`,
          labelZh: categoryLabelMap[categoryTitle] ?? categoryTitle,
        }
        categories.push(currentCategory)
        continue
      }

      const sectionMatch = line.match(/^### (\d+\.\d+)\.\s+(.+)$/)
      if (sectionMatch) {
        finishEntry()
        currentEntry = {
          sectionId: sectionMatch[1],
          title: sectionMatch[2].trim(),
          descriptionLines: [],
          sourceLine: '',
          images: [],
          promptLanguage: 'text',
          promptLines: [],
        }
        continue
      }
    }

    if (!currentEntry) {
      continue
    }

    if (inCodeBlock) {
      if (line.startsWith('```')) {
        inCodeBlock = false
        continue
      }

      currentEntry.promptLines.push(line)
      continue
    }

    const codeBlockStart = line.match(/^```([^\n`]*)$/)
    if (codeBlockStart) {
      currentEntry.promptLanguage = codeBlockStart[1].trim() || 'text'
      inCodeBlock = true
      continue
    }

    const sourceMatch = line.match(/^Source:\s+(.+)$/)
    if (sourceMatch) {
      currentEntry.sourceLine = sourceMatch[1].trim()
      continue
    }

    const imageMatch = line.match(/^!\[[^\]]*]\(([^)]+)\)$/)
    if (imageMatch) {
      currentEntry.images.push(imageMatch[1].trim())
      continue
    }

    const fallbackImageMatch = line.match(/^- (https?:\/\/\S+)$/)
    if (fallbackImageMatch) {
      currentEntry.images.push(fallbackImageMatch[1].trim())
      continue
    }

    if (line.trim() === '' || line.startsWith('> ') || line.startsWith('Image download failed')) {
      continue
    }

    currentEntry.descriptionLines.push(line.trim())
  }

  finishEntry()

  return {
    categories: dedupeCategories(categories),
    entries,
  }
}

export function filterEntriesWithImages(entryList, hasImageFile = () => true) {
  const seenImages = new Set()

  return entryList.filter((entry) => {
    if (!entry.image) {
      return false
    }

    if (!hasImageFile(entry.image)) {
      return false
    }

    if (seenImages.has(entry.image)) {
      return false
    }

    seenImages.add(entry.image)
    return true
  })
}

function normalizeText(value) {
  return String(value ?? '').replace(/\r\n/g, '\n')
}

function compactText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

function buildExcerpt(description, prompt) {
  const baseText = compactText(description || prompt)

  if (baseText.length <= 180) {
    return baseText
  }

  return `${baseText.slice(0, 177).trim()}...`
}

function buildTags(category, entry, source, modelFamily, modelLabel) {
  const tagText = [
    category.title,
    category.labelZh,
    category.index,
    entry.sectionId,
    entry.title,
    entry.titleZh,
    source.label,
    entry.promptLanguage,
    modelFamily,
    modelLabel,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return Array.from(new Set(tagText.match(/[a-z0-9\u4e00-\u9fa5-]+/g) ?? []))
}

function parseSource(sourceLine) {
  if (!sourceLine) {
    return { label: '', url: '' }
  }

  const urlMatch = sourceLine.match(/\((https?:\/\/[^)\s]+)\)/)

  return {
    label: compactText(sourceLine.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')),
    url: urlMatch?.[1] ?? '',
  }
}

function dedupeCategories(categoryList) {
  const seen = new Set()

  return categoryList.filter((category) => {
    if (seen.has(category.id)) {
      return false
    }

    seen.add(category.id)
    return true
  })
}
