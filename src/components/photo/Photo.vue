<script setup lang="ts">
import { ref } from "vue";
import { useGlobalStore } from "../../store/globalStore";

const props = defineProps<{
    photo: Object;
}>();

const globalStore = useGlobalStore();

const text = ref<number>(123);

const openPhoto = () => {
    globalStore.setCurrentPhoto(props.photo);
    globalStore.showDialog();
};
</script>

<template>
    <v-col cols="4">
        <v-card color="white" @click="openPhoto">
            <v-card-title>{{ photo.title }}</v-card-title>
            <v-card-text>
                <v-img width="200" height="200" :src="photo.url" />
            </v-card-text>
        </v-card>
    </v-col>
</template>

<style scoped></style>
