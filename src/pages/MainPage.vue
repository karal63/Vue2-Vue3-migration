<script>
import { ref } from "vue";

export default {
    setup() {
        const text = ref("checking if composition API works");
        return { text };
    },
};
</script>

<template>
    <div>
        MAIN
        {{ text }}
    </div>
</template>

<style scoped></style>
