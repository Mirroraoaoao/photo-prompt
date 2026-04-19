<script setup>
import { computed } from 'vue'
import { buildDisplayExcerpt } from '../data/prompt-catalog.js'

const props = defineProps({
  entry: {
    type: Object,
    required: true,
  },
  locale: {
    type: String,
    default: 'zh',
  },
  isCopied: {
    type: Boolean,
    default: false,
  },
  isOffset: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['copy'])

const isChinese = computed(() => props.locale === 'zh')
const displayTitle = computed(() =>
  isChinese.value ? props.entry.titleZh || props.entry.title : props.entry.title,
)
const displayCategory = computed(() =>
  isChinese.value ? props.entry.categoryTitleZh || props.entry.categoryTitle : props.entry.categoryTitle,
)
const imageAlt = computed(() => `${displayTitle.value}${isChinese.value ? ' 示例图' : ' sample image'}`)
const primaryMetaLabel = computed(() => (isChinese.value ? '分类' : 'Category'))
const primaryMetaValue = computed(() => displayCategory.value || '-')
const secondaryMetaLabel = computed(() => {
  if (props.entry.sourceLabel) {
    return isChinese.value ? '来源' : 'Source'
  }

  return isChinese.value ? '格式' : 'Format'
})
const secondaryMetaValue = computed(() => props.entry.sourceLabel || props.entry.guidance || '-')
const modelMetaLabel = computed(() => (isChinese.value ? '模型' : 'Model'))
const modelMetaValue = computed(() => props.entry.modelLabel || '-')
const displayExcerpt = computed(() => buildDisplayExcerpt(props.entry, props.locale))
const copyButtonText = computed(() =>
  props.isCopied ? (isChinese.value ? '已复制' : 'Copied') : isChinese.value ? '复制提示词' : 'Copy Prompt',
)
const copyAriaLabel = computed(() =>
  isChinese.value ? `复制 ${displayTitle.value} 提示词` : `Copy prompt for ${displayTitle.value}`,
)
</script>

<template>
  <article
    :id="entry.slug"
    class="prompt-card"
    :class="{ 'prompt-card--offset': isOffset }"
    :aria-labelledby="`${entry.slug}-title`"
  >
    <div class="prompt-card__media">
      <img v-if="entry.image" :src="entry.image" :alt="imageAlt" loading="lazy" />
    </div>

    <div class="prompt-card__body">
      <div class="prompt-card__heading">
        <h2 :id="`${entry.slug}-title`" class="prompt-card__title">{{ displayTitle }}</h2>
        <span class="prompt-card__badge">{{ entry.seed }}</span>
      </div>

      <p class="prompt-card__excerpt">{{ displayExcerpt }}</p>

      <div class="prompt-card__meta">
        <div>
          <span class="prompt-card__meta-label">{{ primaryMetaLabel }}</span>
          <span class="prompt-card__meta-value" :title="primaryMetaValue">{{ primaryMetaValue }}</span>
        </div>

        <div>
          <span class="prompt-card__meta-label">{{ secondaryMetaLabel }}</span>
          <span class="prompt-card__meta-value" :title="secondaryMetaValue">
            {{ secondaryMetaValue }}
          </span>
        </div>

        <div>
          <span class="prompt-card__meta-label">{{ modelMetaLabel }}</span>
          <span class="prompt-card__meta-value" :title="modelMetaValue">{{ modelMetaValue }}</span>
        </div>
      </div>

      <button
        class="prompt-card__button"
        type="button"
        :aria-label="copyAriaLabel"
        @click="emit('copy', entry)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M8 7a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-1v-2h1a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v1H8V7Zm-5 4a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7Zm3-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H6Z"
            fill="currentColor"
          />
        </svg>
        {{ copyButtonText }}
      </button>
    </div>
  </article>
</template>
