<script setup>
import { useStore } from "../../main";

const props = defineProps(["photo"]);

const store = useStore();

const openPhoto = () => {
    store.commit("setCurrentPhoto", props.photo);
    store.commit("showDialog");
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
