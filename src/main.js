import "./assets/main.css";
import "vue3-toastify/dist/index.css";
import Vue3Toastify from "vue3-toastify";

import { createApp } from "vue";
import App from "./App.vue";

const app = createApp(App);

app.use(Vue3Toastify, {
  autoClose: 3000,
}),
  app.mount("#app");
