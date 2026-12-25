<script setup lang="ts">
import type { Document } from '@/types/document.ts'

import DocumentItem from "@components/block/documents/item/DocumentItem.vue";

defineProps<{
  documents: Document[]
}>()
</script>

<template>
  <section>
    <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <li v-for="document in documents"
          :key="document.id"
      >
        <DocumentItem :document="document"/>
      </li>
    </ul>
  </section>
</template>