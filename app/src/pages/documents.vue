<script setup lang="ts">
import {onBeforeMount, ref} from "vue";
import {TransitionPresets, useTransition} from "@vueuse/core";
import {definePage} from "unplugin-vue-router/runtime";

import type {Document} from "@/types/document.ts";

import {getErrMessage, isCanceledErr} from "@/api";
import {DocumentsService} from "@api/documents/DocumentsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import DocumentsList from "@components/block/documents/DocumentsList.vue";
import DocumentsFilters from "@components/block/documents/DocumentsFilters.vue";
import DocumentsCreate from "@components/block/documents/DocumentsCreate.vue";

import DocumentsSkeleton from "@components/ui/skeletons/DocumentsSkeleton.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();

definePage({
  meta:{
    pageScroll: false,
  },
})

const {nextSignal, isCurrent, abort} = useAbortableRequest()

const isLoading = ref<boolean>(false)
const page = ref<number>(1)
const total = ref<number>(0)
const hasMore = ref<boolean>(false)

const documents = ref<Document[]>([])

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

const getDocuments = async () => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    const response = await DocumentsService.getDocuments({
      page: page.value,
      signal,
    })

    if (isCurrent(signal)) {
      documents.value = response.data
      page.value += 1
      total.value = response.meta.total
      hasMore.value = response.meta.hasMore
    }
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const createDocuments = (newDocuments: Document[]) => {
  documents.value = [...newDocuments, ...documents.value]
  total.value += newDocuments.length
}

const deleteDocument = (id: number) => {
  documents.value = documents.value.filter(document => document.id !== id)
  total.value = Math.max(0, total.value - 1)
}

onBeforeMount(getDocuments)
</script>

<template>

  <div class="relative flex-1 min-h-0">
    <div class="relative h-full overflow-y-auto"
         ref="containerRef"
         @scroll="onScroll"
    >
      <div class="sticky top-0 z-100 bg-dark/50 backdrop-blur-lg flex flex-col gap-5 pb-5">
        <DocumentsCreate @create="createDocuments"/>

        <DocumentsFilters @update="abort"/>

        <span class="font-semibold">Всего документов:
          <span class="text-accent">{{animatedTotal.toFixed(0)}}</span>
        </span>
      </div>

      <DocumentsSkeleton v-if="isLoading && page === 1"/>


      <DocumentsList v-if="!isLoading"
                     :documents="documents"
                     @delete="deleteDocument"
      />
    </div>

    <Transition name="fade">
      <div v-if="!isBottom" class="absolute pointer-events-none bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-dark to-transparent"/>
    </Transition>
  </div>

</template>