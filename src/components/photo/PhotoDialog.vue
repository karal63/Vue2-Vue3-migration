<script setup>
import { computed } from "vue";
import { useGlobalStore } from "../../store/globalStore";

const globalStore = useGlobalStore();

const full_title = computed(
    () => `Название фотографии - ${globalStore.currentPhoto.title}`
);

const dialogVisible = computed({
    get: () => globalStore.dialogVisible,
    set: (val) => {
        if (val) {
            globalStore.showDialog();
        } else {
            globalStore.hideDialog();
        }
    },
});
</script>

<template>
    <v-dialog
        v-model="dialogVisible"
        max-width="600"
        @click:outside="globalStore.hideDialog"
    >
        <v-card>
            <v-card-title>{{ full_title }}</v-card-title>
            <v-card-text>
                <v-img :src="globalStore.currentPhoto.url" />
            </v-card-text>
        </v-card>
    </v-dialog>
</template>

<style scoped></style>
