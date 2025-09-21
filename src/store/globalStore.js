import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useGlobalStore = defineStore("global", () => {
    const photos = ref([]);
    const dialogVisible = ref(false);
    const currentPhoto = ref({});

    const setPhotos = (newPhotos) => {
        photos.value = newPhotos;
    };

    const showDialog = () => {
        dialogVisible.value = true;
    };

    const hideDialog = () => {
        dialogVisible.value = false;
    };

    const setCurrentPhoto = (photo) => {
        currentPhoto.value = photo;
    };

    const fetchPhotos = async () => {
        await axios
            .get(`https://jsonplaceholder.typicode.com/photos?_limit=10`)
            .then((response) => setPhotos(response.data));
        console.log(photos.value);
    };

    return {
        photos,
        dialogVisible,
        currentPhoto,
        setPhotos,
        showDialog,
        hideDialog,
        setCurrentPhoto,
        fetchPhotos,
    };
});
