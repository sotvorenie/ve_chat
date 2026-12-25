<script setup lang="ts">
import {computed, ref} from 'vue'
import {X} from "lucide-vue-next";
import Tooltip from "@components/ui/Tooltip.vue";

const props = withDefaults(
    defineProps<{
      accept?: string
      multiple?: boolean
      isDisabled?: boolean
      showDelete?: boolean
    }>(), {
      multiple: false,
      isDisabled: false,
    }
)

const model = defineModel<File | File[] | null>({ default: null })

const isDragging = ref(false)

const files = computed(() => {
  if (!model.value) return []
  return Array.isArray(model.value) ? model.value : [model.value]
})

const updateFiles = (files: File[]) => {
  model.value = props.multiple ? files : (files[0] ?? null)
}

const isValidFile = (file: File): boolean => {
  if (!props.accept) return true

  const acceptTypes = props.accept.split(',').map(t => t.trim().toLowerCase())
  const fileName = file.name.toLowerCase()
  const fileType = file.type.toLowerCase()

  return acceptTypes.some(type => {
    if (type.startsWith('.')) {
      return fileName.endsWith(type)
    }
    if (type.endsWith('/*')) {
      const category = type.slice(0, -2)
      return fileType.startsWith(category)
    }
    return fileType === type
  })
}

const handleFiles = (fileList: FileList | null) => {
  if (!fileList || props.isDisabled) return

  const newFiles = Array.from(fileList).filter(isValidFile)
  if (newFiles.length === 0) return

  const updated = props.multiple
      ? [...files.value, ...newFiles]
      : [newFiles[newFiles.length - 1]]

  updateFiles(updated as File[])
}

const onDrop = (e: DragEvent) => {
  isDragging.value = false
  if (e.dataTransfer?.files) {
    handleFiles(e.dataTransfer.files)
  }
}

const onChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files) {
    handleFiles(target.files)
    target.value = ''
  }
}
</script>

<template>
  <div class="relative flex flex-col gap-2 w-full">
    <Transition name="fade">
      <Tooltip v-if="showDelete && model !== null"
               class="!absolute top-2 right-2"
               position="left"
               variant="light"
      >
        <template #activator>
          <button class="flex-center size-8 rounded-full border-light bg-dark-5 hover:bg-dark-15"
                  aria-label="Удалить"
                  type="button"
                  @click="model = null"
          >
            <X :size="20"/>
          </button>
        </template>

        <template #default>Удалить {{multiple && Array.isArray(model) && model.length > 1 ? 'файлы' : 'файл'}}</template>
      </Tooltip>
    </Transition>

    <label :class="[
               'flex flex-col',
                isDisabled ? 'cursor-default pointer-events-none' : 'cursor-pointer',
                { 'bg-accent-soft/50 border-accent': isDragging }
            ]"
           @dragenter.prevent="!isDisabled && (isDragging = true)"
           @dragleave.prevent="!isDisabled && (isDragging = false)"
           @dragover.prevent
           @drop.prevent="!isDisabled && onDrop($event)"
    >
      <input class="hidden"
             :multiple="multiple"
             :accept="accept"
             :disabled="isDisabled"
             @change="onChange"
             type="file"
      />
      <slot/>
    </label>
  </div>
</template>