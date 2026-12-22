<script setup lang="ts">
import {ref} from "vue";
import {useRouter} from "vue-router";
import {definePage} from "unplugin-vue-router/runtime";

import type {AuthPayload} from "@/types/auth.ts";
import type {UserWithToken} from "@/types/user";

import {getErrMessage, isCanceledErr} from "@/api";
import { AuthService } from "@api/auth/AuthService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";
import {logIn} from "@utils/auth.ts";
import {onBlur, onInput, onSubmit} from "@utils/formValidate.ts";

import InputUi from "@components/ui/InputUi.vue";
import ButtonUi from "@components/ui/ButtonUi.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore()

definePage({
  meta: {
    layout: 'blank',
    guestOnly: true,
  },
})

const router = useRouter()

const {nextSignal, isCurrent, abort} = useAbortableRequest()

const isLogin = ref<boolean>(true)

const isLoading = ref<boolean>(false)

const form = ref<AuthPayload>({
  login: '',
  password: '',
  name: '',
})

const handleSubmit = async (e: Event) => {
  if (isLoading.value) return
  if (!onSubmit(e)) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    const response = isLogin.value
        ? await AuthService.auth({
          login: form.value.login,
          password: form.value.password,
          signal,
        })
        : await AuthService.registration({
          login: form.value.login,
          password: form.value.password,
          name: form.value.name,
          signal,
        })

    void success(response)
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const success = (response: UserWithToken) => {
  const message = isLogin.value
      ? `Добро пожаловать, ${response.user.name} :)`
      : `Пользователь успешно зарегистрирован!!`

  messageStore.show(message)
  logIn(response)
  router.replace('/')
}

const handleTab = (isLoginValue: boolean) => {
  abort()
  isLogin.value = isLoginValue
  isLoading.value = false
  clear()
}

const clear = () => {
  document.querySelectorAll('.fields_error').forEach(el => el.textContent = '')

  form.value = {
    login: '',
    password: '',
    name: '',
  }
}
</script>

<template>

  <div class="bg-dark-15 rounded-xl p-7.5 w-112.5">
    <div class="flex justify-center gap-7.5 mb-12.5">
      <ButtonUi :is-active="isLogin"
                @click="handleTab(true)"
      >
        Войти
      </ButtonUi>

      <ButtonUi :is-active="!isLogin"
                @click="handleTab(false)"
      >
        Зарегистрироваться
      </ButtonUi>
    </div>

    <form class="flex flex-col gap-10"
          novalidate
          method="post"
          data-js-form
          @submit.prevent="handleSubmit"
          v-auto-animate
    >
      <InputUi key="login"
               v-model="form.login"
               :readonly="isLoading"
               title="Логин"
               required
               minlength="4"
               :max-length="20"
               visible-counter
               @blur="onBlur"
               @input="onInput"
      />
      <InputUi key="password"
               v-model="form.password"
               :readonly="isLoading"
               title="Пароль"
               required
               minlength="4"
               :max-length="20"
               visible-counter
               @blur="onBlur"
               @input="onInput"
      />

      <InputUi v-if="!isLogin"
               key="name"
               v-model="form.name"
               :readonly="isLoading"
               title="Имя"
               required
               minlength="4"
               :max-length="20"
               visible-counter
               @blur="onBlur"
               @input="onInput"
      />

      <ButtonUi key="submit"
                class="mt-5"
                :is-loading="isLoading"
                is-submit
      >
        {{isLogin ? 'Войти' : 'Зарегистрироваться'}}
      </ButtonUi>
    </form>
  </div>

</template>