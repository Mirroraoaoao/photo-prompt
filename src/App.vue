<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import PromptCard from './components/PromptCard.vue'
import { messages, resolveLocale, LOCALE_STORAGE_KEY } from './i18n.js'
import { categories, promptEntries } from './data/prompts.js'
import {
  buildCatalogCategories,
  buildModelFamilies,
  filterPromptEntries,
} from './data/prompt-catalog.js'

const searchKeyword = ref('')
const activeCategory = ref('all')
const activeModelFamily = ref('all')
const copiedPromptId = ref('')
const toastText = ref('')
const locale = ref('zh')

let toastTimer = 0

const text = computed(() => messages[locale.value])

const localizedCategories = computed(() =>
  buildCatalogCategories(categories).map((category) => ({
    ...category,
    displayLabel: locale.value === 'zh' ? category.label : category.en,
  })),
)

const localizedModelFamilies = computed(() =>
  buildModelFamilies(galleryEntries.value).map((modelFamily) => ({
    ...modelFamily,
    displayLabel: locale.value === 'zh' ? modelFamily.label : modelFamily.en,
  })),
)

const galleryEntries = computed(() => {
  const seenImages = new Set()

  return promptEntries.filter((entry) => {
    if (!entry.image) {
      return false
    }

    const imageKey = `${entry.modelFamily}:${String(entry.image)}`

    if (seenImages.has(imageKey)) {
      return false
    }

    seenImages.add(imageKey)
    return true
  })
})

const filteredPrompts = computed(() =>
  filterPromptEntries(galleryEntries.value, {
    activeCategory: activeCategory.value,
    activeModelFamily: activeModelFamily.value,
    searchKeyword: searchKeyword.value,
  }),
)

watch(
  locale,
  (value) => {
    syncDocument(value)

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, value)
    }
  },
  { immediate: true },
)

onMounted(() => {
  locale.value = getInitialLocale()
})

onBeforeUnmount(() => {
  clearTimeout(toastTimer)
})

async function handleCopy(entry) {
  await copyText(entry.prompt)
  copiedPromptId.value = entry.id
  toastText.value =
    locale.value === 'zh'
      ? `已复制 ${getDisplayTitle(entry)} 提示词`
      : `Copied prompt for ${getDisplayTitle(entry)}`

  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    copiedPromptId.value = ''
    toastText.value = ''
  }, 2200)
}

function toggleLocale() {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}

function getDisplayTitle(entry) {
  return locale.value === 'zh' ? entry.titleZh || entry.title : entry.title
}

function getInitialLocale() {
  if (typeof window === 'undefined') {
    return 'zh'
  }

  const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY)

  if (savedLocale) {
    return resolveLocale(savedLocale)
  }

  return resolveLocale(window.navigator.language)
}

function syncDocument(currentLocale) {
  if (typeof document === 'undefined') {
    return
  }

  const currentText = messages[currentLocale]
  document.documentElement.lang = currentLocale === 'zh' ? 'zh-CN' : 'en'
  document.title = currentText.metaTitle
  updateMeta('name', 'description', currentText.metaDescription)
  updateMeta('name', 'keywords', currentText.metaKeywords)
  updateMeta('property', 'og:title', currentText.metaTitle)
  updateMeta('property', 'og:description', currentText.metaDescription)
  updateMeta('name', 'twitter:title', currentText.metaTitle)
  updateMeta('name', 'twitter:description', currentText.metaDescription)
}

function updateMeta(attributeName, attributeValue, content) {
  if (typeof document === 'undefined') {
    return
  }

  const meta = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)

  if (meta) {
    meta.setAttribute('content', content)
  }
}

async function copyText(value) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {
      // 剪贴板 API 不可用时回退到 textarea 复制。
    }
  }

  if (typeof document === 'undefined') {
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', 'true')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}
</script>

<template>
  <div class="lexicon-page">
    <nav class="topbar" :aria-label="text.primaryNavAriaLabel">
      <div class="topbar__left">
        <a class="brand" href="#top">The Radiant Curator</a>

        <div class="topbar__nav">
          <a href="#gallery">{{ text.galleryNavLabel }}</a>
          <a class="is-muted" href="#lexicon">{{ text.lexiconNavLabel }}</a>
        </div>
      </div>

      <button
        class="language-pill"
        type="button"
        :aria-label="text.languageToggleLabel"
        @click="toggleLocale"
      >
        {{ text.languageSwitchText }}
      </button>
    </nav>

    <main id="top" class="page-main">
      <header id="lexicon" class="hero">
        <h1 class="hero__title">
          {{ text.heroTitlePrefix }} <span>{{ text.heroTitleEmphasis }}</span><br />
          {{ text.heroTitleSuffix }}
        </h1>

        <p class="hero__lead">
          {{ text.heroLead }}
          <span>{{ text.heroLeadSecondary }}</span>
        </p>

        <div class="discovery-bar">
          <label class="search-field" for="prompt-search">
            <svg class="search-field__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M10.5 4a6.5 6.5 0 1 0 4.033 11.6l4.434 4.433 1.414-1.414-4.433-4.434A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9Z"
                fill="currentColor"
              />
            </svg>
            <input
              id="prompt-search"
              v-model="searchKeyword"
              type="search"
              :placeholder="text.searchPlaceholder"
            />
          </label>

          <div class="filter-stack">
            <div class="filter-group">
              <span class="filter-group__label">{{ text.modelFilterLabel }}</span>
              <div class="filter-row" role="tablist" :aria-label="text.modelFilterAriaLabel">
                <button
                  v-for="modelFamily in localizedModelFamilies"
                  :key="modelFamily.id"
                  class="filter-chip"
                  :class="{ 'filter-chip--active': activeModelFamily === modelFamily.id }"
                  type="button"
                  :aria-pressed="activeModelFamily === modelFamily.id"
                  @click="activeModelFamily = modelFamily.id"
                >
                  {{ modelFamily.displayLabel }}
                </button>
              </div>
            </div>

            <div class="filter-group">
              <span class="filter-group__label">{{ text.categoryFilterLabel }}</span>
              <div class="filter-row" role="tablist" :aria-label="text.filterAriaLabel">
                <button
                  v-for="category in localizedCategories"
                  :key="category.id"
                  class="filter-chip"
                  :class="{ 'filter-chip--active': activeCategory === category.id }"
                  type="button"
                  :aria-pressed="activeCategory === category.id"
                  @click="activeCategory = category.id"
                >
                  {{ category.displayLabel }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section
        v-if="filteredPrompts.length"
        id="gallery"
        class="prompt-grid"
        :aria-label="text.galleryAriaLabel"
      >
        <PromptCard
          v-for="(entry, index) in filteredPrompts"
          :key="entry.id"
          :entry="entry"
          :locale="locale"
          :is-copied="copiedPromptId === entry.id"
          :is-offset="index % 2 === 1"
          @copy="handleCopy"
        />
      </section>

      <section v-else class="empty-state" aria-live="polite">
        <h2>{{ text.emptyTitle }}</h2>
        <p>{{ text.emptyDescription }}</p>
      </section>
    </main>

    <footer class="footer">
      <div class="footer__copyright">{{ text.footerCopyright }}</div>

      <div class="footer__links">
        <a class="footer__link" href="#">{{ text.footerPrivacy }}</a>
        <a class="footer__link" href="#">{{ text.footerTerms }}</a>
      </div>
    </footer>

    <transition name="toast">
      <div v-if="toastText" class="toast" role="status" aria-live="polite">
        {{ toastText }}
      </div>
    </transition>
  </div>
</template>
