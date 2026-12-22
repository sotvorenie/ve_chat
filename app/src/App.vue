<script setup lang="ts">
import {computed} from "vue";
import {useRoute} from "vue-router";

import DefaultLayout from "@/layouts/DefaultLayout.vue";

const route = useRoute()

const layout = computed(() => route.meta.layout ?? 'default')
</script>

<template>

  <RouterView v-slot="{ Component }">
    <div v-if="layout === 'blank'" class="flex-center h-screen">
      <Component :is="Component"/>
    </div>

    <DefaultLayout v-else>
      <Component :is="Component"/>
    </DefaultLayout>
  </RouterView>

</template>
