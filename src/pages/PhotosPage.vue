<script>
import Photo from "@/components/photo/Photo";
import PhotoForm from "@/components/photo/PhotoForm";
import PhotoDialog from "@/components/photo/PhotoDialog";
import { onMounted, ref } from "vue";
import axios from "axios";
import { useStore } from "../main";

export default {
    components: {
        PhotoDialog,
        Photo,
        PhotoForm,
    },
    setup() {
        const store = useStore();
        const photos = ref([]);
        const currentPhoto = ref({});
        const dialogVisible = ref(false);

        const fetchTodo = () => {
            axios
                .get(`https://jsonplaceholder.typicode.com/photos?_limit=10`)
                .then((response) => (photos.value = response.data));
        };

        const addPhoto = (photo) => {
            console.log("called");
            console.log(photos.value);
            photos.value.push(photo);
            console.log(store.dispatch("getAllPhotos"));
        };

        const openPhoto = (photo) => {
            currentPhoto.value = photo;
            dialogVisible.value = true;
        };

        onMounted(() => {
            fetchTodo();
            store.dispatch("fetchPhotos");
            console.log("fetching");
        });

        return { addPhoto, openPhoto, photos };
    },
};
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
<!-- $store.getters.getAllPhotos changed to photos -->

<style scoped></style>
