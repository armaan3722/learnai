<script setup lang="ts">
import {useRoute, useRouter} from 'vue-router';
const route = useRoute();
const router = useRouter();

let lessonID = Number(route.params.lessonID)
let slideID = Number(route.params.slideID)

if (!lessonID || !slideID) {
  router.replace('/NotFound')
}
</script>

<template>
  <h1>Lesson {{$route.params.lessonID}} slide {{$route.params.slideID}}</h1>
</template>

<style scoped></style>
