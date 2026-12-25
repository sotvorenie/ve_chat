<script setup lang="ts">
import {computed, ref} from "vue";
import {Upload as UploadIcon} from "lucide-vue-next";

import type {Document, DocumentProcessing} from "@/types/document.ts";

import {getErrMessage} from "@/api";
import {UploadService} from "@api/upload/UploadService.ts";
import {DocumentsService} from "@api/documents/DocumentsService.ts";

import DocumentProcess from "@components/block/documents/DocumentProcess.vue";

import Modal from "@components/ui/Modal.vue";
import ButtonUi from "@components/ui/ButtonUi.vue";
import Upload from "@components/ui/Upload.vue";
import InputUi from "@components/ui/InputUi.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();

const emit = defineEmits<{
  create: [documents: Document]
}>()

const acceptedFormats = ['PDF', 'DOCX', 'TXT']

const isModalVisible = ref<boolean>(false)

const file = ref<File | null>(null)
const fileName = ref<string>('')

const isUploadedFile = computed(() => {
  return file.value
})

const saveBthIsActive = computed(() => {
  return isUploadedFile.value && fileName.value
})

const isProcessing = ref<boolean>(false)
const uploadProgress = ref<number | null>(0)

const processing = ref<DocumentProcessing | null>(null)

const clear = () => {
  file.value = null
  fileName.value = ''
}

const success = (newDocument: Document) => {
  emit('create', newDocument)
  messageStore.show('Документ загружен!!')
  clear()
  isModalVisible.value = false
  isProcessing.value = false
}

const uploadFile = async () => {
  if (!file.value) return

  isProcessing.value = true
  uploadProgress.value = 0

  try {
    const response = await UploadService.uploadDocument({
      file: file.value,
      name: fileName.value,
      onProgress: (percent) => {
        uploadProgress.value = percent
      },
    })
    const newDocument = response.data

    DocumentsService.events({
      id: newDocument.id,

      onEvent(document) {
        processing.value = document

        if (document.status === 'COMPLETED') {
          success(newDocument)
        }

        if (document.status === 'FAILED') {
          messageStore.show('Что-то пошло не так..')
          isProcessing.value = false
        }
      },

      onError(err) {
        console.log(err)
        messageStore.show('Что-то пошло не так..')
        isProcessing.value = false
      },
    })
  } catch (err: unknown) {
    messageStore.show(getErrMessage(err))
  }
}
</script>

<template>

  <Modal v-model="isModalVisible">
    <template #activator="{open}">
      <Teleport to="body">
        <button class="flex-center fixed bottom-10 right-10 bg-dark-5 size-12 rounded-full hover:text-accent hover:bg-dark-5/50"
                title="Загрузить документ"
                aria-label="Загрузить документ"
                type="button"
                @click="open"
        >
          <UploadIcon :size="24"/>
        </button>
      </Teleport>
    </template>

    <template #default>
      <div class="flex flex-col gap-5 h-fit pb-3">
        <p class="text-lg font-semibold text-center">Загрузка документа</p>

        <Upload v-model="file"
                accept=".pdf,.txt,.docx"
                :is-disabled="file !== null"
                show-delete
        >
          <div class="flex-center aspect-[16/9] flex-col gap-4 rounded-xl border border-dashed border-white/10 bg-dark-alt px-6 py-8 text-center transition-colors hover:border-accent/30 hover:bg-dark-15">
            <div class="flex size-16 shrink-0 items-center justify-center rounded-full bg-white/5 text-light/60 transition group-hover:text-accent">
              <UploadIcon :size="32" :stroke-width="1.8" />
            </div>

            <div class="flex flex-col gap-1">
              <span class="text-sm font-medium text-light">
                {{isUploadedFile ? 'Файл загружен' : 'Загрузить файл'}}
              </span>
              <span v-if="!isUploadedFile" class="text-xs text-light/40">Перетащите файл сюда или нажмите, чтобы выбрать</span>
            </div>

            <div v-if="!isUploadedFile" class="flex flex-wrap items-center justify-center gap-1.5">
              <div v-for="format in acceptedFormats"
                   :key="format"
                   class="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-light/50"
              >
                {{ format }}
              </div>
            </div>
          </div>
        </Upload>

        <InputUi v-model="fileName"
                 title="Название файла"
                 :max-length="50"
                 visible-counter
                 visible-clear
        />
      </div>
    </template>

    <template #actions="{close}">
      <div class="grid grid-cols-2 gap-3 mt-5">
        <ButtonUi @click="close">
          Отмена
        </ButtonUi>

        <ButtonUi :is-disabled="!saveBthIsActive"
                  @click="uploadFile"
        >
          Создать
        </ButtonUi>
      </div>
    </template>
  </Modal>

  <DocumentProcess v-model:is-visible="isProcessing"
                   :upload-progress="uploadProgress"
                   :document-processing="processing"
  />

</template>