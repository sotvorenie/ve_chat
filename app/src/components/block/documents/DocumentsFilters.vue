<script setup lang="ts">
import {ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {useDebounceFn} from "@vueuse/core";

import {sortOptions, typeOptions} from "@constants/documents.ts";

import InputUi from "@components/ui/InputUi.vue";
import SelectUi from "@components/ui/SelectUi.vue";

const router = useRouter()
const route = useRoute()

const emit = defineEmits<{
  update: []
}>()

const searchName = ref<string>(typeof route.query.s === 'string' ? route.query.s : '')
const type = ref<string>(typeof route.query.type === 'string' ? route.query.type : '')
const sort = ref<string>(typeof route.query.sort === 'string' ? route.query.sort : '')

const updateSelect = (value: string, type: 'type' | 'sort') => {
  emit('update')
  router.replace({
    query: {
      ...route.query,
      [type]: value || undefined,
    },
  })
}

watch(
    searchName,
    useDebounceFn(() => {
      emit('update')
      router.replace({
        query: {
          ...route.query,
          s: searchName.value || undefined,
        },
      })
    }, 500)
)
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