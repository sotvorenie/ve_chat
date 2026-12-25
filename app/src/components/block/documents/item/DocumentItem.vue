<script setup lang="ts">
import type { Document } from '@/types/document.ts'

import {documentStyles} from "@constants/documents.ts";

import DocumentItemDownload from "@components/block/documents/item/DocumentItemDownload.vue";
import DocumentItemDelete from "@components/block/documents/item/DocumentItemDelete.vue";
import DocumentItemUpdate from "@components/block/documents/item/DocumentItemUpdate.vue";

defineProps<{
  document: Document
}>()

const formatSize = (size: number): string => {
  if (size < 1024) return `${size} Б`
  if (size < 1024 ** 2) return `${(size / 1024).toFixed(1)} КБ`
  return `${(size / 1024 ** 2).toFixed(1)} МБ`
}
</script>

<template>

  <article class="group flex min-w-0 flex-col gap-4 rounded-2xl border border-white/5 bg-dark-alt p-4 transition duration-300 hover:border-accent/30 hover:bg-dark-15 hover:shadow-xl">
    <div class="relative flex items-start justify-between gap-3">
      <div
          :class="[
                  'flex size-14 shrink-0 items-center justify-center rounded-xl border transition duration-300 group-hover:scale-105',
                  documentStyles[document.type].bg,
                  documentStyles[document.type].border,
                  documentStyles[document.type].color,
                ]"
      >
        <Component :is="documentStyles[document.type].icon" :size="26" :stroke-width="1.8" />
      </div>

      <div class="flex items-center gap-1 opacity-60 transition duration-200 group-hover:opacity-100">
        <DocumentItemDownload :document="document"/>

        <DocumentItemUpdate :document="document"/>

        <DocumentItemDelete :document="document"/>
      </div>
    </div>

    <div class="relative mt-auto min-w-0">
      <h3 class="truncate text-sm font-medium text-light" :title="document.name">
        {{ document.name }}
      </h3>

      <div class="mt-1.5 flex items-center gap-2 text-xs text-light/40">
          <span
              :class="[
                'rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide',
                documentStyles[document.type].bg,
                documentStyles[document.type].color,
              ]"
          >
            {{ documentStyles[document.type].label }}
          </span>
        <span class="size-1 rounded-full bg-light/20" />
        <span>{{ formatSize(document.size) }}</span>
      </div>
    </div>
  </article>

</template>