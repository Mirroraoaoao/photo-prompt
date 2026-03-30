<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

import PromptCard from './components/PromptCard.vue'
import { categories, promptEntries } from './data/prompts.js'

const searchKeyword = ref('')
const activeCategory = ref('all')
const copiedPromptId = ref('')
const toastText = ref('')

let toastTimer = 0

const filteredPrompts = computed(() => {
  const keyword = normalize(searchKeyword.value)

  return promptEntries.filter((entry) => {
    const matchesCategory = activeCategory.value === 'all' || entry.filterGroup === activeCategory.value

    if (!keyword) {
      return matchesCategory
    }

    const haystack = normalize(
      [
        entry.title,
        entry.titleZh,
        entry.categoryLabel,
        entry.filterLabel,
        entry.excerpt,
        entry.prompt,
        entry.tags.join(' '),
      ].join(' '),
    )

    return matchesCategory && haystack.includes(keyword)
  })
})

onBeforeUnmount(() => {
  clearTimeout(toastTimer)
})

async function handleCopy(entry) {
  await copyText(entry.prompt)
  copiedPromptId.value = entry.id
  toastText.value = `已复制 ${entry.title} 提示词`

  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    copiedPromptId.value = ''
    toastText.value = ''
  }, 2200)
}

function normalize(value) {
  return String(value ?? '').trim().toLowerCase()
}

async function copyText(value) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {
      // 剪贴板 API 失败时回退到隐藏文本域复制。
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
    <nav class="topbar" aria-label="主导航">
      <div class="topbar__left">
        <a class="brand" href="#top">The Radiant Curator</a>

        <div class="topbar__nav">
          <a href="#gallery">Gallery / 画廊</a>
          <a class="is-muted" href="#lexicon">Lexicon / 词典</a>
        </div>
      </div>

      <button class="language-pill" type="button" aria-label="语言切换">
        CN/EN
      </button>
    </nav>

    <main id="top" class="page-main">
      <header id="lexicon" class="hero">
        <h1 class="hero__title">
          Banana <span>Prompt</span><br />
          Lexicon.
        </h1>

        <p class="hero__lead">
          探索由 Banana 模型驱动的视觉艺术精选集。浏览、学习并复制这些精心策划的提示词。
          <span>
            Explore curated visual excellence powered by Banana. Browse, learn, and copy precise
            prompt specifications.
          </span>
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
              placeholder="搜索提示词或风格... Search prompts or styles..."
            />
          </label>

          <div class="filter-row" role="tablist" aria-label="词条分类">
            <button
              v-for="category in categories"
              :key="category.id"
              class="filter-chip"
              :class="{ 'filter-chip--active': activeCategory === category.id }"
              type="button"
              :aria-pressed="activeCategory === category.id"
              @click="activeCategory = category.id"
            >
              {{ category.label }} / {{ category.en }}
            </button>
          </div>
        </div>
      </header>

      <section
        v-if="filteredPrompts.length"
        id="gallery"
        class="prompt-grid"
        aria-label="提示词卡片"
      >
        <PromptCard
          v-for="(entry, index) in filteredPrompts"
          :key="entry.id"
          :entry="entry"
          :is-copied="copiedPromptId === entry.id"
          :is-offset="index % 2 === 1"
          @copy="handleCopy"
        />
      </section>

      <section v-else class="empty-state" aria-live="polite">
        <h2>没有匹配结果</h2>
        <p>试试更短的关键词，或切换回“全部 / All”分类。</p>
      </section>
    </main>

    <footer class="footer">
      <div class="footer__copyright">© 2024 The Radiant Curator. All rights reserved.</div>

      <div class="footer__links">
        <a class="footer__link" href="#">Privacy Policy</a>
        <a class="footer__link" href="#">Terms of Service</a>
      </div>
    </footer>

    <transition name="toast">
      <div v-if="toastText" class="toast" role="status" aria-live="polite">
        {{ toastText }}
      </div>
    </transition>
  </div>
</template>
