<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
    <v-container fluid>
        <v-app-bar class="bg-orange" dark>
            <v-spacer />

            <RouterLink to="/">
                <v-btn outlined class="ml-3">Главная</v-btn></RouterLink
            >

            <RouterLink to="/photo"
                ><v-btn outlined class="ml-3">Фото</v-btn></RouterLink
            >
        </v-app-bar>
    </v-container>
</template>

<style scoped></style>
