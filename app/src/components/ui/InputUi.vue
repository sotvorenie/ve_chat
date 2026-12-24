<script setup lang="ts">
import {X} from "lucide-vue-next";

defineProps<{
  title?: string
  visibleCounter?: boolean
  visibleClear?: boolean
  maxLength?: number
}>()

defineOptions({
  inheritAttrs: false
})

const value = defineModel<string>()
</script>

<template>

  <label class="relative block w-full">
    <span v-if="title" class="absolute text-[0.9em] bg-dark-15 leading-none -top-2 left-2.5 px-1">
      {{title}}
    </span>

    <input
        :class="[
            'w-full bg-dark-15 rounded-xl border border-dark-5 p-2.5 focus:border-accent hover:border-accent focus:outline-none focus:ring-0 placeholder:text-sm',
            visibleClear && 'pr-10',
        ]"
        v-model="value"
        v-bind="$attrs"
        :maxlength="maxLength"
    >

    <Transition name="fade">
      <button v-if="visibleClear && value?.length"
              class="abs-y hover:text-accent right-3"
              title="Очистить поле"
              aria-label="Очистить поле"
              type="button"
              @click="value = ''"
      >
        <X :size="18"/>
      </button>
    </Transition>

    <span v-if="visibleCounter"
          class="absolute text-[0.9em] bg-dark-15 leading-none -bottom-2 right-2.5 px-1.5"
    >
      {{value?.length || 0}} / {{maxLength}}
    </span>

    <span class="fields_error absolute text-[0.9em] bg-dark-15 leading-none top-[calc(100%_+_0.31rem)] left-1 text-accent"
          data-js-form-field-errors
    />
  </label>

</template>