<script setup lang="ts">
import {Download} from "lucide-vue-next";

import type {Document} from "@/types/document.ts";

import Tooltip from "@components/ui/Tooltip.vue";

defineProps<{
  document: Document
}>()
</script>

<template>

  <Tooltip position="top" variant="light">
    <template #activator>
      <a :href="document.url"
         class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-accent/10 hover:text-accent"
         aria-label="Скачать документ"
         :download="`${document.name}.${document.type.toLowerCase()}`"
      >
        <Download :size="16" />
      </a>
    </template>

    <template #default>Скачать файл</template>
  </Tooltip>

</template>