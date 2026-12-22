<script setup lang="ts">
import {Sparkles} from "lucide-vue-next";

import {indexHello, indexSuggestions} from "@/constants";

import Modal from "@components/ui/Modal.vue";
</script>

<template>

  <div class="flex w-full max-w-[760px] flex-1 flex-col justify-center pb-8 pt-12">
    <div class="mb-10 text-center">
      <div class="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <Sparkles :size="27" />
      </div>

      <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">С чего начнём?</h1>

      <p class="mx-auto mt-3 max-w-[440px] text-sm leading-6 sm:text-base">{{indexHello}}</p>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
      <Modal v-for="item in indexSuggestions"
             :key="item.title"
      >
        <template #activator="{open}">
          <button class="group rounded-2xl border border-light/50 bg-dark-5 p-4 text-left !transition duration-200 hover:-translate-y-1 hover:bg-light/40 hover:border-accent/40 hover:shadow-lg shadow-accent/20"
                  @click="open"
          >
            <span class="mb-4 flex size-9 items-center justify-center rounded-xl bg-dark-15 transition group-hover:bg-accent/10 group-hover:text-accent">
              <Component :is="item.icon" :size="18" />
            </span>

            <span class="text-sm font-semibold">{{ item.title }}</span>

            <span class="inline-block mt-2 text-xs leading-5 text-light/70">{{ item.description }}</span>
          </button>
        </template>

        <template #default>
          <div v-html="item.fullDescription"
               class="flex flex-col gap-2"
          />
        </template>
      </Modal>
    </div>
  </div>

</template>