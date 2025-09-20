import {
    createMemoryHistory,
    createRouter,
    createWebHistory,
} from "vue-router";
import MainPage from "./pages/MainPage.vue";

const routes = [
    {
        path: "/",
        component: MainPage,
    },
    {
        path: "/photo",
        component: () => import("./pages/PhotosPage"),
    },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});
