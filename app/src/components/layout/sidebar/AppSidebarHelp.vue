<script setup lang="ts">
import {CircleHelp} from "lucide-vue-next";

import AppSidebarBtn from "@components/layout/sidebar/AppSidebarBtn.vue";

import Modal from "@components/ui/Modal.vue";
</script>

<template>

  <Modal>
    <template #activator="{open}">
      <AppSidebarBtn @click="open">
        <CircleHelp :size="18" />
        Помощь
      </AppSidebarBtn>
    </template>

    <template #default>
      <div class="space-y-3 text-sm leading-6 text-light/80">
        <p>
          Нужна помощь с veChat? Здесь ты можешь узнать, как пользоваться чатом, работать с документами и получать ответы от AI.
        </p>

        <div class="rounded-xl border border-accent/20 bg-accent/5 p-4">
          <p class="font-medium text-light">Что умеет veChat?</p>
          <ul class="mt-2 space-y-2">
            <li class="flex items-start gap-3">
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
              <span>Искать информацию в корпоративных документах.</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
              <span>Отвечать на вопросы и объяснять сложные темы.</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
              <span>Помогать с повседневными рабочими задачами.</span>
            </li>
          </ul>
        </div>

        <div class="text-sm leading-6 text-light/80">
          Если у тебя возникли вопросы или нужна дополнительная помощь, напиши нам на электронную почту:
          <a href="mailto:vitalikabrosimov00@gmail.com" class="text-accent">vitalikabrosimov00@gmail.com</a>
        </div>
      </div>
    </template>
  </Modal>

</template>