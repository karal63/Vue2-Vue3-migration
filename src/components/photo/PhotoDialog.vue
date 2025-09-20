<script>
import { computed } from "vue";
import { useStore } from "../../main";

export default {
    setup() {
        const store = useStore();

        console.log(store.getters);

        const full_title = computed(
            () => `Название фотографии - ${store.getters.getCurrentPhoto.title}`
        );

        return { full_title, store };
    },
};
</script>

<template>
    <v-dialog
        v-model="store.getters.getDialogVisible"
        max-width="600"
        @click:outside="store.commit('hideDialog')"
    >
        <v-card>
            <v-card-title>{{ full_title }}</v-card-title>
            <v-card-text>
                <v-img :src="store.getters.getCurrentPhoto.url" />
            </v-card-text>
        </v-card>
    </v-dialog>
</template>

<style scoped></style>
