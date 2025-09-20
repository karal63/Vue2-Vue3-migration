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
    123
    <div style="margin-top: 100px">
        MAIN
        {{ text }}
    </div>
</template>

<style scoped></style>
