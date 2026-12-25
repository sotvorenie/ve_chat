<script setup lang="ts">
import Skeleton from "@components/ui/Skeleton.vue";
</script>

<template>
  <section class="flex flex-col gap-8 py-6">
    <article class="flex justify-end">
      <div class="max-w-[85%] w-[420px] rounded-2xl rounded-br-md bg-bg-secondary p-4 flex flex-col gap-3">
        <Skeleton width="100%" height="60px"/>
      </div>
    </article>

    <article class="flex gap-4">
      <Skeleton width="36px" height="36px" radius="12px"/>

      <div class="flex-1 flex flex-col gap-3 pt-1">
        <Skeleton width="65%" height="16px"/>
        <Skeleton width="100%" height="16px"/>
        <Skeleton width="92%" height="16px"/>
        <Skeleton width="78%" height="16px"/>
      </div>
    </article>

    <article class="flex justify-end">
      <div class="max-w-[85%] w-[420px] rounded-2xl rounded-br-md bg-bg-secondary p-4 flex flex-col gap-3">
        <Skeleton width="100%" height="60px"/>
      </div>
    </article>

    <article class="flex gap-4">
      <Skeleton width="36px" height="36px" radius="12px"/>

      <div class="flex-1 flex flex-col gap-3 pt-1">
        <Skeleton width="85%" height="16px"/>
        <Skeleton width="100%" height="16px"/>
        <Skeleton width="96%" height="16px"/>
        <Skeleton width="55%" height="16px"/>
      </div>
    </article>
  </section>
</template>