<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

import useConfirmStore from '@store/useConfirmStore.ts'
const confirmStore = useConfirmStore()

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && confirmStore.isVisible) {
    confirmStore.close()
  }
}

onMounted(() => document.addEventListener('keydown', handleEsc))
onBeforeUnmount(() => document.removeEventListener('keydown', handleEsc))
</script>

<template>
  <Transition name="fade">
    <Teleport to="body">
      <div v-if="confirmStore.isVisible"
           class="fixed inset-0 z-[100000] flex-center bg-dark/70 p-4 backdrop-blur-sm"
           @click.self="confirmStore.close"
      >
        <div class="w-full max-w-[400px] rounded-medium border border-white/5 bg-dark-15 p-5 shadow-2xl"
             role="alertdialog"
             aria-modal="true"
             :aria-label="confirmStore.options.title"
        >
          <div class="flex flex-col gap-3">
            <p class="text-lg font-semibold">
              {{ confirmStore.options.title }}
            </p>

            <p v-if="confirmStore.options.message"
               class="text-sm leading-relaxed text-light/60"
            >
              {{ confirmStore.options.message }}
            </p>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3">
            <button class="rounded-lg bg-white/5 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
                     type="button"
                    @click="confirmStore.close"
            >
              {{ confirmStore.options.cancelText }}
            </button>

            <button class="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-accent/80"
                    type="button"
                    @click="confirmStore.confirm"
            >
              {{ confirmStore.options.confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </Transition>
</template>