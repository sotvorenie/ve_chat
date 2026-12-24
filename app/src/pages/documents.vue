<script setup lang="ts">
import {ref} from "vue";
import {TransitionPresets, useTransition} from "@vueuse/core";
import {definePage} from "unplugin-vue-router/runtime";

import {documentsData} from "@data/documents.ts";

import DocumentsList from "@components/block/documents/DocumentsList.vue";
import DocumentsFilters from "@components/block/documents/DocumentsFilters.vue";
import DocumentsCreate from "@components/block/documents/DocumentsCreate.vue";

definePage({
  meta:{
    pageScroll: false,
  },
})

const total = ref<number>(0)

setTimeout(() => {
  total.value = 12
}, 2000)

const animatedTotal = useTransition(total, {
  duration: 600,
  easing: TransitionPresets.easeOutCubic,
})

const containerRef = ref<HTMLElement | null>(null)
const isBottom = ref<boolean>(false)

const onScroll = () => {
  if (!containerRef.value) return

  const container = containerRef.value

  isBottom.value = container.scrollHeight - container.clientHeight - container.scrollTop <= 10
}
</script>

<template>

  <div class="relative flex-1 min-h-0">
    <div class="relative h-full overflow-y-auto"
         ref="containerRef"
         @scroll="onScroll"
    >
      <div class="sticky top-0 z-100 bg-dark/50 backdrop-blur-lg flex flex-col gap-5 pb-5">
        <DocumentsCreate/>

        <DocumentsFilters/>

        <span class="font-semibold">Всего документов:
      <span class="text-accent">{{animatedTotal.toFixed(0)}}</span>
    </span>
      </div>

      <DocumentsList :documents="documentsData"/>
    </div>

    <Transition name="fade">
      <div v-if="!isBottom" class="absolute pointer-events-none bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-dark to-transparent"/>
    </Transition>
  </div>

</template>