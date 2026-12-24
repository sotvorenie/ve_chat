<script setup lang="ts">
import {ref} from "vue";
import {Search} from "lucide-vue-next";

import AppSidebarBtn from "@/components/layout/sidebar/AppSidebarBtn.vue";

import InputUi from "@components/ui/InputUi.vue";

const searchName = defineModel<string>('searchName')

const isSearch = ref<boolean>(false)
</script>

<template>

  <div class="flex flex-col gap-3" v-auto-animate>
    <AppSidebarBtn @click="isSearch = !isSearch">
      <Search :size="18" />

      <Transition name="fade" mode="out-in">
        <span :key="`${isSearch}`">{{isSearch ? 'Закрыть поиск' : 'Поиск чатов'}}</span>
      </Transition>
    </AppSidebarBtn>

    <InputUi v-if="isSearch"
             v-model="searchName"
             placeholder="Название чата.."
             visible-clear
    />
  </div>

</template>