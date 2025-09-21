<script setup>
import Photo from "@/components/photo/Photo.vue";
import PhotoForm from "@/components/photo/PhotoForm.vue";
import PhotoDialog from "../components/photo/PhotoDialog.vue";
import { onMounted, ref } from "vue";
import { useGlobalStore } from "../store/globalStore";

const globalStore = useGlobalStore();
const photos = ref([]);

const addPhoto = (photo) => {
    photos.value.push(photo);
};

onMounted(async () => {
    await globalStore.fetchPhotos();
    photos.value = globalStore.photos;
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
