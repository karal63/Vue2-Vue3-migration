<script setup>
import Photo from "@/components/photo/Photo";
import PhotoForm from "@/components/photo/PhotoForm";
import PhotoDialog from "@/components/photo/PhotoDialog";
import { onMounted, ref } from "vue";
import { useStore } from "../main";

const store = useStore();
const photos = ref([]);

const addPhoto = (photo) => {
    photos.value.push(photo);
};

onMounted(async () => {
    await store.dispatch("fetchPhotos");
    photos.value = store.getters.getAllPhotos;
});
</script>

<template>
    <v-container>
        <PhotoForm @addPhoto="addPhoto" />
        <v-row>
            <Photo v-for="photo in photos" :photo="photo" />
        </v-row>
        <PhotoDialog />
    </v-container>
</template>

<style scoped></style>
