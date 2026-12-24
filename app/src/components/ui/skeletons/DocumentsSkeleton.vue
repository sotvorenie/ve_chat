<script setup lang="ts">
import Skeleton from '@components/ui/Skeleton.vue'

withDefaults(defineProps<{
  count?: number
}>(), {
  count: 6,
})
</script>

<template>
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
    <div
        v-for="item in count"
        :key="item"
        class="flex h-[196px] flex-col justify-between rounded-2xl border border-white/5 bg-dark-15 p-5"
    >
      <div class="flex items-start justify-between">
        <Skeleton
            width="74px"
            height="74px"
            radius="16px"
        />

        <div class="flex gap-5 pt-2">
          <Skeleton
              width="18px"
              height="18px"
              radius="4px"
          />
          <Skeleton
              width="18px"
              height="18px"
              radius="4px"
          />
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <Skeleton
            width="85%"
            height="19px"
            radius="5px"
        />

        <div class="flex items-center gap-2">
          <Skeleton
              width="38px"
              height="19px"
              radius="6px"
          />

          <Skeleton
              width="55px"
              height="13px"
              radius="4px"
          />
        </div>
      </div>
    </div>
  </div>
</template>