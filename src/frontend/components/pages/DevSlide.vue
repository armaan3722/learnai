<script setup lang="ts">
import Slide from "./Slide.vue";
import { lessonDataStore } from "../../stores/store.ts";
import { useRoute, useRouter } from "vue-router";
import { ref } from "vue";

// Create route and router
const route = useRoute();
const router = useRouter();

// Create store
const store = lessonDataStore();

// Get lesson ID and slide ID
let lessonID = Number(route.params.lessonID);
let slideID = Number(route.params.slideID);

// Get the lesson data
let data = await store.getLessonData(lessonID);

// Map path to push for next slide
const nextRoute = ref();
if (slideID < store.maxSlide) {
  nextRoute.value = "/dev/lesson" + lessonID + "/slide" + (slideID + 1);
} else {
  nextRoute.value = "/dev";
}

const previousRoute = ref();
if (slideID > 1) {
  previousRoute.value = "/dev/lesson" + lessonID + "/slide" + (slideID - 1);
} else {
  previousRoute.value = "/dev";
}
</script>

<template>
  <Slide />

  <div style="margin-top: 125px">
    <h1 style="text-align: center">Dev mode</h1>
  </div>

  <div class="button-box">
    <button type="button" @click="router.push(nextRoute)">Next</button>
    <button type="button" @click="router.push(previousRoute)">Previous</button>
  </div>
</template>

<style scoped>
.button-box {
  width: 95%;
  margin: 10px auto;

  display: grid;
  box-sizing: border-box;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

button {
  font-size: 24px;
  height: 75px;
}
</style>
