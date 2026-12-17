<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { lessonDataStore } from "../../stores/store.ts";
import { ref, shallowRef } from "vue";
import SingleElement from "../templates/SingleElement.vue";
import TwoStacked from "../templates/TwoStacked.vue";

// Create router
const route = useRoute();
const router = useRouter();

// Create store
const store = lessonDataStore();

// Get lesson ID and slide ID
let lessonID = Number(route.params.lessonID);
let slideID = Number(route.params.slideID);

if (!lessonID || !slideID) {
  router.replace("/NotFound");
}

// Get the lesson data
let data = await store.getLessonData(lessonID);

// Find the slide data
let slideData = data.slides.find((item: { slide_id: number }) => item.slide_id === slideID);

// Add the correct template
const templateToUse = shallowRef();
let properties;

if (slideData.template === "single_element") {
  templateToUse.value = SingleElement;
  properties = {
    lessonID: lessonID,
    slideID: slideID,
    slideData: slideData,
    data: data,
  };
} else if (slideData.template === "two_stacked") {
  templateToUse.value = TwoStacked;
  properties = {
    lessonID: lessonID,
    slideID: slideID,
    slideData: slideData,
    data: data,
  };
}

// Map path to push for next slide
const nextRoute = ref();
if (slideID < store.maxSlide) {
  nextRoute.value = "/lesson" + lessonID + "/slide" + (slideID + 1);
} else {
  nextRoute.value = "/";
}

// Handle dev mode
if (route.path.startsWith("/dev")) {
  if (nextRoute.value === "/") {
    nextRoute.value = "/dev";
  } else {
    nextRoute.value = "/dev" + nextRoute.value;
  }
}
</script>

<template>
  <h1 style="text-align: center">{{ slideData.title }}</h1>

  <component :is="templateToUse" v-bind="properties"></component>

  <div id="nextSlideButtonBox">
    <button type="button" id="nextSlideButton" @click="router.push(nextRoute)">Next slide</button>
  </div>
</template>

<style scoped>
#nextSlideButtonBox {
  margin: 50px;
}
#nextSlideButton {
  background-color: green;
  width: 100%;
  height: 100px;
  align-self: center;
  font-size: 36px;
}
</style>
