<script setup>
const props = defineProps({
  entry: {
    type: Object,
    required: true,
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
</script>

<template>
  <article
    :id="entry.slug"
    class="prompt-card"
    :class="{ 'prompt-card--offset': isOffset }"
    :aria-labelledby="`${entry.slug}-title`"
  >
    <div class="prompt-card__media">
      <img :src="entry.image" :alt="entry.imageAlt" loading="lazy" />
    </div>

    <div class="prompt-card__body">
      <div class="prompt-card__heading">
        <h2 :id="`${entry.slug}-title`" class="prompt-card__title">{{ entry.title }}</h2>
        <span class="prompt-card__badge">{{ entry.categoryLabel }}</span>
      </div>

      <p class="prompt-card__excerpt">{{ entry.excerpt }}</p>

      <div class="prompt-card__meta">
        <div>
          <span class="prompt-card__meta-label">Seed</span>
          <span class="prompt-card__meta-value">{{ entry.seed }}</span>
        </div>

        <div>
          <span class="prompt-card__meta-label">Guidance</span>
          <span class="prompt-card__meta-value">{{ entry.guidance }}</span>
        </div>
      </div>

      <button
        class="prompt-card__button"
        type="button"
        :aria-label="`复制 ${entry.title} 提示词`"
        @click="emit('copy', entry)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M8 7a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-1v-2h1a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v1H8V7Zm-5 4a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7Zm3-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H6Z"
            fill="currentColor"
          />
        </svg>
        {{ props.isCopied ? 'Copied' : 'Copy Prompt' }}
      </button>
    </div>
  </article>
</template>
