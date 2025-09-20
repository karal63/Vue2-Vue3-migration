import { createStore } from "vuex";
import photoModule from "@/store/photoModule";

export default new createStore({
    modules: {
        photoModule,
    },
});
