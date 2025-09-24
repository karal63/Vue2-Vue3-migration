import { createApp } from "vue";
import App from "./App.vue";
import vuetify from "./plugins/vuetify";
import router from "@/router";
import { createPinia } from "pinia";

import * as Sentry from "@sentry/vue";

const app = createApp(App);

Sentry.init({
    app,
    dsn: "https://1c5a0ce75a395d106de126a7f7359271@o4507633011458048.ingest.de.sentry.io/4510076105654352",
    // Setting this option to true will send default PII data to Sentry.
    // For example, automatic IP address collection on events
    sendDefaultPii: true,
});

const pinia = createPinia();

app.use(vuetify);
app.use(router);
app.use(pinia);

app.mount("#app");
