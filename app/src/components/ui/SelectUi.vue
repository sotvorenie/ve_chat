<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

import type { Option } from '@/types/option.ts'

const props = defineProps<{
  placeholder: string
  options: Option[]
  isAbsolute?: boolean
  isDisabled?: boolean
}>()

const activeElement = defineModel<string | null>({ default: null })

const emit = defineEmits<{
  select: [option: Option]
}>()

const isOpen = ref<boolean>(false)
const selectRef = ref<HTMLElement | null>(null)

const visibleLabel = computed(() => {
  if (activeElement.value) {
    return props.options.find(option => option.value === activeElement.value)?.label ?? activeElement.value
  }

  return props.placeholder ?? 'Select'
})

const handleOpen = () => {
  if (props.isDisabled) return
  isOpen.value = !isOpen.value
}

const handleOption = (option: Option) => {
  activeElement.value = option.value
  isOpen.value = false
  emit('select', option)
}

const onClick = (event: MouseEvent): void => {
  if (!selectRef.value?.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => window.addEventListener('click', onClick))
onBeforeUnmount(() => window.removeEventListener('click', onClick))
</script>

<template>
  <div :class="[
         'relative select-none border border-dark-5 transition-colors rounded-2xl bg-dark-15',
         !isOpen && !isDisabled && 'hover:bg-light/20',
         isDisabled && 'opacity-60',
       ]"
       ref="selectRef"
  >
    <button :class="[
              'recolor-svg relative z-20 flex w-full items-center gap-3 p-3 text-left',
              isDisabled && '!cursor-not-allowed',
            ]"
            :disabled="isDisabled"
            :aria-expanded="isOpen"
            aria-haspopup="listbox"
            type="button"
            @click="handleOpen"
    >
      <span class="font-semibold truncate">{{ visibleLabel }}</span>

      <ChevronDown :size="20"
                   :class="[
                     'ml-auto shrink-0 transition-transform duration-200',
                     isOpen ? 'rotate-180' : 'rotate-0',
                   ]"
      />
    </button>

    <Transition name="from-top">
      <div v-if="isAbsolute"
           v-show="isOpen"
           class="absolute top-[calc(100%_-_0.7rem)] -left-px z-10 w-[calc(100%_+_2px)] border border-t-0 border-dark-5 bg-dark-15 shadow-lg rounded-b-2xl"
      >
        <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto px-2 py-2">
          <li v-for="option in options" :key="option.value">
            <button :class="[
                    'w-full truncate rounded-md px-2 py-1.5 text-left font-medium transition-colors',
                    activeElement === option.value
                      ? 'pointer-events-none bg-dark-5/10 text-accent'
                      : 'hover:bg-dark-5/10 hover:text-accent',
                  ]"
                    :title="option.label"
                    @click="handleOption(option)"
                    type="button"
            >
              {{ option.label }}
            </button>
          </li>
        </ul>
      </div>
    </Transition>

    <div v-if="!isAbsolute"
         :class="[
           'grid min-h-0 overflow-hidden transition-[grid-template-rows] duration-200',
           isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
         ]"
    >
      <div class="min-h-0">
        <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto px-2 py-2">
          <li v-for="option in options" :key="option.value">
            <button :class="[
                      'w-full truncate rounded-md px-2 py-1.5 text-left font-medium transition-colors',
                      activeElement === option.value
                        ? 'pointer-events-none bg-dark-5/10 text-accent'
                        : 'hover:bg-dark-5/10 hover:text-accent',
                    ]"
                    :title="option.label"
                    type="button"
                    @click="handleOption(option)"
            >
              {{ option.label }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.from-top-enter-active, .from-top-leave-active {
  transition:
      transform var(--transition-duration) ease,
      opacity var(--transition-duration) ease;
}
.from-top-enter-from, .from-top-leave-to {
  opacity: 0;
  transform: translateY(-10px) !important;
}
</style>