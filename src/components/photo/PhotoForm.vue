<script>
import { ref } from "vue";

export default {
    setup(_, { emit }) {
        const title = ref("");
        const img = ref(null);

        const addPhoto = () => {
            const reader = new FileReader();
            reader.onload = () => {
                let photo = {
                    id: Date.now(),
                    title: title.value,
                    url: reader.result,
                };
                emit("addPhoto", photo);
            };
            reader.readAsDataURL(img.value);
        };

        return { addPhoto, title, img };
    },
};
</script>

<template>
    <v-container style="margin-top: 50px">
        <v-row class="d-flex">
            <v-text-field v-model="title" />
            <v-file-input v-model="img" />
            <v-btn color="white" @click="addPhoto">Добавить</v-btn>
        </v-row>
    </v-container>
</template>

<style scoped></style>
