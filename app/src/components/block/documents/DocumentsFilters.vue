<script setup lang="ts">
import {onBeforeMount, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {useDebounceFn} from "@vueuse/core";

import type {FiltersForDocuments} from "@/types/filters.ts";

import {sortOptions, typeOptions} from "@constants/documents.ts";

import InputUi from "@components/ui/InputUi.vue";
import SelectUi from "@components/ui/SelectUi.vue";

const router = useRouter()
const route = useRoute()

const emit = defineEmits<{
  update: [filters: FiltersForDocuments]
}>()

const searchName = ref<string | undefined>(typeof route.query.s === 'string' ? route.query.s : undefined)
const type = ref<string | undefined>(typeof route.query.type === 'string' ? route.query.type : undefined)
const sort = ref<string | undefined>(typeof route.query.sort === 'string' ? route.query.sort : undefined)

const emitFilters = () => {
  emit('update', {
    search: searchName.value,
    type: type.value,
    sort_by: sort.value,
  })
}

const updateSelect = (value: string | undefined, filterType: 'type' | 'sort') => {
  emitFilters()
  router.replace({
    query: {
      ...route.query,
      [filterType]: value || undefined,
    },
  })
}

watch(
    searchName,
    useDebounceFn(() => {
      emitFilters()
      router.replace({
        query: {
          ...route.query,
          s: searchName.value || undefined,
        },
      })
    }, 500)
)

onBeforeMount(() => {
  if (typeof route.query.s === 'string' || typeof route.query.type === 'string' || typeof route.query.sort === 'string') {
    emitFilters()
  }
})
</script>

<template>

  <section class="flex gap-2">
    <InputUi v-model="searchName"
             placeholder="Введите название файла.."
             visible-clear
             class="h-full"
    />

    <SelectUi v-model="type"
              placeholder="Тип"
              :options="typeOptions"
              is-absolute
              @select="updateSelect($event.value, 'type')"
    />

    <SelectUi v-model="sort"
              placeholder="Сортировка"
              :options="sortOptions"
              is-absolute
              @select="updateSelect($event.value, 'sort')"
    />
  </section>

</template>