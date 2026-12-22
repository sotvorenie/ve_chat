<script setup lang="ts">
import {RouterLink} from "vue-router";
import {ChevronDown, UserRound} from "lucide-vue-next";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();
</script>

<template>

  <RouterLink :to="userStore.isLogged ? '/profile' : '/auth'"
              class="mt-3 flex items-center gap-3 rounded-xl bg-dark/15 p-3 hover:bg-light/5"
  >
    <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
      <UserRound :size="18" />
    </div>

    <div class="min-w-0 flex-1">
      <div class="truncate text-sm font-medium">
        {{ userStore.isLogged ? userStore.user.name : 'Авторизоваться' }}
      </div>
      <div v-if="userStore.isLogged" class="text-xs">Рабочее пространство</div>
    </div>

    <ChevronDown :size="16" />
  </RouterLink>

</template>