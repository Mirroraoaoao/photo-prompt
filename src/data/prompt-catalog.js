const ALL_CATEGORY = {
  id: 'all',
  label: '全部',
  en: 'All',
}

const ALL_MODELS = {
  id: 'all',
  label: '全部模型',
  en: 'All Models',
}

export function buildCatalogCategories(categories) {
  return [ALL_CATEGORY, ...categories]
}

export function buildModelFamilies(entries) {
  const seen = new Set()
  const modelFamilies = [ALL_MODELS]

  for (const entry of entries) {
    if (!entry.modelFamily || seen.has(entry.modelFamily)) {
      continue
    }

    seen.add(entry.modelFamily)
    modelFamilies.push({
      id: entry.modelFamily,
      label: entry.modelLabel || entry.modelFamily,
      en: entry.modelLabel || entry.modelFamily,
    })
  }

  return modelFamilies
}

export function filterPromptEntries(entries, state) {
  const keyword = normalize(state.searchKeyword)

  return entries.filter((entry) => {
    const matchesCategory =
      state.activeCategory === 'all' || entry.filterGroup === state.activeCategory
    const matchesModel =
      state.activeModelFamily === 'all' || entry.modelFamily === state.activeModelFamily

    if (!keyword) {
      return matchesCategory && matchesModel
    }

    const haystack = normalize(
      [
        entry.title,
        entry.titleZh,
        entry.categoryLabel,
        entry.categoryTitle,
        entry.categoryTitleZh,
        entry.filterLabel,
        entry.excerpt,
        entry.prompt,
        entry.sourceLabel,
        entry.modelLabel,
        entry.tags.join(' '),
      ].join(' '),
    )

    return matchesCategory && matchesModel && haystack.includes(keyword)
  })
}

export function buildDisplayExcerpt(entry, locale) {
  if (locale === 'zh') {
    return entry.excerptZh || entry.excerpt || ''
  }

  return entry.excerpt || entry.excerptZh || ''
}

function normalize(value) {
  return String(value ?? '').trim().toLowerCase()
}
