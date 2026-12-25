<script setup lang="ts">
import {ref} from "vue";
import {RouterLink} from "vue-router";
import {ArrowUp, Paperclip} from "lucide-vue-next";

import Tooltip from "@components/ui/Tooltip.vue";
import Upload from "@components/ui/Upload.vue";
import TypingIndicator from "@components/ui/TypingIndicator.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();

defineProps<{
  isLoading?: boolean
  isDisabled?: boolean
}>()

const emit = defineEmits<{
  submit: [message: string]
}>()

const message = ref<string>('')

const files = ref<File[]>([])

const sendMessage = (): void => {
  const value = message.value.trim()
  if (!value) return
  emit('submit', message.value)
  message.value = ''
}
</script>

<template>

  <div class="sticky bottom-0 w-full mt-auto">
    <TypingIndicator v-if="isLoading" class="my-5"/>

    <form class="rounded-2xl bg-dark-5 p-3 border border-transparent transition focus-within:border-accent/50"
          @submit.prevent="sendMessage"
    >
         <textarea v-model="message"
                   rows="2"
                   placeholder="Спроси что-нибудь..."
                   class="max-h-40 min-h-[56px] w-full resize-none bg-transparent px-2 py-2 outline-none placeholder:text-light/55"
                   :disabled="isDisabled"
                   @keydown.enter.exact.prevent="sendMessage"
         />

      <div class="flex items-center justify-between">
        <Tooltip position="right" has-delay>
          <template #activator>
            <Upload v-model="files" :is-disabled="isDisabled">
              <button class="flex size-9 items-center justify-center rounded-xl text-dark/45 transition hover:bg-dark/5 hover:text-dark"
                      aria-label="Прикрепить документ"
                      type="button"
              >
                <Paperclip :size="19" class="text-light/70" />
              </button>
            </Upload>
          </template>

          <template #default>Прикрепить документ</template>
        </Tooltip>

        <Tooltip position="left" has-delay :hidden="!message.trim()">
          <template #activator>
            <Component
                :is="userStore.isLogged ? 'button' : RouterLink"
                :to="!userStore.isLogged ? '/auth' : undefined"
                :class="[
                    'flex size-9 items-center justify-center rounded-xl bg-accent text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30',
                    !message.trim() && 'pointer-events-none opacity-50'
                ]"
                :disabled="!message.trim() || isDisabled"
                aria-label="Отправить сообщение"
                type="submit"
            >
              <ArrowUp :size="19" />
            </Component>
          </template>

          <template #default>Отправить сообщение</template>
        </Tooltip>
      </div>
    </form>

    <p class="py-3 text-center text-[11px] text-light/70 backdrop-blur-lg">veChat может допускать ошибки. Проверяй важную информацию.</p>
  </div>

</template>