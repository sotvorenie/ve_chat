<script setup lang="ts">
import Loading from "@components/ui/Loading.vue";

withDefaults(
    defineProps<{
      isLoading?: boolean
      isDisabled?: boolean
      isActive?: boolean
      isSubmit?: boolean
    }>(), {
      isLoading: false,
      isDisabled: false,
      isActive: false,
      isSubmit: false,
    }
)
</script>

<template>

  <button :class="[
              'recolor-svg relative border border-light font-medium rounded-regular p-4 leading-none hover:bg-light hover:text-dark-alt',
              isActive && 'bg-light text-dark-alt pointer-events-none',
          ]"
          :disabled="isLoading || isDisabled"
          :type="isSubmit ? 'submit' : 'button'"
  >
    <span :class="['transition-opacity', isLoading && 'opacity-0']"><slot/></span>

    <Transition name="fade">
      <Loading v-if="isLoading" :size="30" class="abs-center"/>
    </Transition>
  </button>

</template>