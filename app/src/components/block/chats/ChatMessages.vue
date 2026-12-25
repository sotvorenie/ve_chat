<script setup lang="ts">
import { Sparkles } from "lucide-vue-next";

import type {Message} from "@/types/message.ts";

defineProps<{
  messages: Message[]
}>();
</script>

<template>
  <section class="flex flex-col gap-8" v-auto-animate>
    <article v-for="message in messages"
             :key="message.id"
             :class="[
                 'flex gap-4 first:mt-5',
                 message.role === 'USER' ? 'justify-end' : 'justify-start',
             ]"
    >
      <div v-if="message.role === 'ASSISTANT'"
           class="size-9 shrink-0 rounded-xl bg-accent/10 text-accent flex items-center justify-center"
      >
        <Sparkles :size="18" />
      </div>

      <div :class="['min-w-0 max-w-[85%]', message.role === 'USER' && 'order-first']">
        <div v-if="message.role === 'USER'"
             class="rounded-2xl bg-dark-5 px-4 py-3 text-white"
        >
          <p class="whitespace-pre-wrap break-words">{{ message.content }}</p>
        </div>

        <div v-else
             class="text-text-primary leading-7"
        >
          <p class="whitespace-pre-wrap break-words">{{ message.content }}</p>
        </div>
      </div>
    </article>
  </section>
</template>