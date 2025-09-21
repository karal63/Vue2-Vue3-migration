import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    plugins: [vue()],
    resolve: {
        extensions: [".vue", ".ts", ".js"],
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
});
