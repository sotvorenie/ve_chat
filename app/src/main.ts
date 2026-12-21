import '@/assets/styles/tailwind.css'
import '@/assets/styles/main.scss'

import { createApp } from 'vue'
import {createPinia} from "pinia";
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import App from '@/App.vue'
import router from './router'

import {getMe} from "@utils/auth.ts";

const app = createApp(App);
app.use(router)
app.use(createPinia());
app.use(autoAnimatePlugin);

await getMe()

app.mount("#app");