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
</script>

<template>

  <div class="relative flex flex-col gap-5">
    <DocumentsCreate/>

    <DocumentsFilters/>

    <span class="font-semibold">Всего документов:
      <span class="text-accent">{{animatedTotal.toFixed(0)}}</span>
    </span>

    <DocumentsList :documents="documentsData"/>
  </div>

</template>