<script setup lang="ts">
import { ref } from 'vue'
import {
  Search,
  Paperclip,
  ArrowUp,
  Sparkles,
  FileText,
} from 'lucide-vue-next'
import Tooltip from "@ui/Tooltip.vue";

const message = ref('')

const suggestions = [
  {
    icon: FileText,
    title: 'Работа с документами',
    description: 'Найди информацию в корпоративной документации',
  },
  {
    icon: Search,
    title: 'Найти информацию',
    description: 'Задай вопрос по внутренним материалам компании',
  },
  {
    icon: Sparkles,
    title: 'Помощь с задачей',
    description: 'Разберись в сложном вопросе вместе с AI',
  },
]

function sendMessage() {
  const value = message.value.trim()
  if (!value) return
  message.value = ''
}
</script>

<template>
  <div class="relative flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-4">

    <div class="flex w-full max-w-[760px] flex-1 flex-col justify-center pb-8 pt-12">
      <div class="mb-10 text-center">
        <div class="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Sparkles :size="27" />
        </div>

        <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">С чего начнём?</h1>

        <p class="mx-auto mt-3 max-w-[440px] text-sm leading-6 sm:text-base">
          Привет! Я veChat — твой AI-помощник.
          Задай вопрос или найди нужную информацию в документах компании.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
        <button v-for="item in suggestions"
                :key="item.title"
                class="group rounded-2xl border border-light/50 bg-dark-5 p-4 text-left !transition duration-200 hover:-translate-y-1 hover:bg-light/40 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/20"
                @click="message = item.title"
        >
          <span class="mb-4 flex size-9 items-center justify-center rounded-xl bg-dark-15 transition group-hover:bg-accent/10 group-hover:text-accent">
            <Component :is="item.icon" :size="18" />
          </span>

          <span class="text-sm font-semibold">
            {{ item.title }}
          </span>

          <span class="inline-block mt-2 text-xs leading-5 text-light/70">
            {{ item.description }}
          </span>
        </button>
      </div>

    </div>

    <div class="sticky bottom-0 w-full pb-5 pt-3">
      <form class="rounded-2xl bg-dark-5 p-3 border border-transparent transition focus-within:border-accent/50"
            @submit.prevent="sendMessage"
      >
         <textarea v-model="message"
                   rows="2"
                   placeholder="Спроси что-нибудь..."
                   class="max-h-40 min-h-[56px] w-full resize-none bg-transparent px-2 py-2 outline-none placeholder:text-light/55"
                   @keydown.enter.exact.prevent="sendMessage"
         />

        <div class="flex items-center justify-between">
          <Tooltip position="right" has-delay>
            <template #activator>
              <button class="flex size-9 items-center justify-center rounded-xl text-dark/45 transition hover:bg-dark/5 hover:text-dark"
                      aria-label="Прикрепить документ"
                      type="button"
              >
                <Paperclip :size="19" class="text-light/70" />
              </button>
            </template>

            <template #default>Прикрепить документ</template>
          </Tooltip>

          <Tooltip position="left" has-delay :hidden="!message.trim()">
            <template #activator>
              <button class="flex size-9 items-center justify-center rounded-xl bg-accent text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
                      :disabled="!message.trim()"
                      aria-label="Отправить сообщение"
                      type="submit"
              >
                <ArrowUp :size="19" />
              </button>
            </template>

            <template #default>Отправить сообщение</template>
          </Tooltip>
        </div>
      </form>

      <p class="mt-3 text-center text-[11px] text-light/70">veChat может допускать ошибки. Проверяй важную информацию.</p>
    </div>

  </div>
</template>
