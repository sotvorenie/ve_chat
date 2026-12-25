<script setup lang="ts">
import {computed, inject, ref} from "vue";
import {PencilLine} from "lucide-vue-next";

import type {Document} from "@/types/document.ts";

import {getErrMessage, isCanceledErr} from "@/api";
import {DocumentsService} from "@api/documents/DocumentsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import Modal from "@components/ui/Modal.vue";
import Tooltip from "@components/ui/Tooltip.vue";
import Loading from "@components/ui/Loading.vue";
import InputUi from "@components/ui/InputUi.vue";
import ButtonUi from "@components/ui/ButtonUi.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();
import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();
import useConfirmStore from "@store/useConfirmStore.ts";
const confirmStore = useConfirmStore();

const props = defineProps<{
  document: Document
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const name = ref<string>(props.document.name)

const isModalVisible = ref<boolean>(false)

const redactBtnIsActive = computed(() => {
  return name.value.length > 0 && name.value !== props.document.name
})

const handleUpdate = async () => {
  const confirm = await confirmStore.open({
    title: 'Редактировать имя документа?',
    message: 'Имя документа будет изменено.',
    confirmText: 'Редактировать',
    cancelText: 'Отмена',
  })

  if (confirm) await updateDocument()
}

const onUpdateDocument = inject<(id: number, name: string) => void>('onUpdateDocument')

const success = () => {
  onUpdateDocument?.(props.document.id, name.value)
  messageStore.show('Документ обновлен!!')
  isModalVisible.value = false
}

const updateDocument = async () => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    await DocumentsService.updateName({
      id: props.document.id,
      name: name.value,
      signal,
    })

    success()
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const handleCancel = (close: () => void) => {
  name.value = props.document.name
  close()
}
</script>

<template>

  <Modal v-model="isModalVisible" :is-closable="!isLoading">
    <template #activator="{open}">
      <Tooltip position="top" variant="light">
        <template #activator>
          <button v-if="userStore.user.role === 'ADMIN'"
                  class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-rose-400/10 hover:text-rose-400"
                  aria-label="Редактировать документ"
                  :disabled="isLoading"
                  @click="open"
          >
            <PencilLine v-if="!isLoading" :size="16" />
            <Loading v-else :size="16"/>
          </button>
        </template>

        <template #default>Редактировать документ</template>
      </Tooltip>
    </template>

    <template #default>
      <div class="flex flex-col gap-7 pb-10">
        <p class="text-lg font-semibold text-center">Редактирование документа</p>

        <InputUi v-model="name"
                 title="Название документа"
                 :max-length="50"
                 visible-counter
                 visible-clear
        />
      </div>
    </template>

    <template #actions="{close}">
      <div class="grid grid-cols-2 gap-4">
        <ButtonUi @click="handleCancel(close)">Отмена</ButtonUi>

        <ButtonUi :is-disabled="!redactBtnIsActive"
                  :is-loading="isLoading"
                  @click="handleUpdate"
        >
          Редактировать
        </ButtonUi>
      </div>
    </template>
  </Modal>

</template>