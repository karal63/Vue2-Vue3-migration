<script>
import { mapMutations } from "vuex";
import { useStore } from "../../main";
import { toRefs } from "vue";
export default {
    props: {
        photo: {
            type: Object,
            required: true,
        },
    },
    setup(props) {
        const store = useStore();
        const { photo } = toRefs(props);

        const openPhoto = () => {
            store.commit("setCurrentPhoto", photo);
            store.commit("showDialog");
        };
        return { openPhoto, photo };
    },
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
