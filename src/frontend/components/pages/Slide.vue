<script setup lang="ts">
import {useRoute, useRouter} from 'vue-router';
import { lessonDataStore } from "../../stores/store.ts";

// Create router
const route = useRoute();
const router = useRouter();

// Create store
const store = lessonDataStore();

// Get lesson ID and slide ID
let lessonID = Number(route.params.lessonID)
let slideID = Number(route.params.slideID)

if (!lessonID || !slideID) {
  router.replace('/NotFound')
}

// Get the lesson data
store.getLessonData(1)
let data = store.lessonData
console.log(data)
</script>

<template>
  <h1>Lesson {{$route.params.lessonID}} slide {{$route.params.slideID}}</h1>
</template>

<style scoped></style>
