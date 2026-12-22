<script setup lang="ts">
import {definePage} from "unplugin-vue-router/runtime";

import IndexInfo from "@components/block/index/IndexInfo.vue";
import ChatForm from "@components/common/ChatForm.vue";

definePage({
  meta: {
    requiresAuth: true,
  },
})
</script>

<template>
  <IndexInfo/>

  <ChatForm/>
</template>
