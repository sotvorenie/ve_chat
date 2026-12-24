<script setup lang="ts">
import {computed} from "vue";
import {useRoute} from "vue-router";

import DefaultLayout from "@/layouts/DefaultLayout.vue";

import TopMessage from "@components/ui/TopMessage.vue";
import Confirm from "@components/ui/Confirm.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();

const route = useRoute()

const layout = computed(() => route.meta.layout ?? 'default')
</script>

<template>

  <TopMessage v-model="messageStore.isVisible"/>

  <Confirm/>

  <RouterView v-slot="{ Component }">
    <div v-if="layout === 'blank'" class="flex-center h-screen">
      <Component :is="Component"/>
    </div>

    <DefaultLayout v-else>
      <Component :is="Component"/>
    </DefaultLayout>
  </RouterView>

</template>
