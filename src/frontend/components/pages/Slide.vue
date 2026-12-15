<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { lessonDataStore } from "../../stores/store.ts";
import { shallowRef } from "vue";
import SingleElement from "../templates/SingleElement.vue";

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

if (slideData.template == "single_element") {
  templateToUse.value = SingleElement;
  properties = {
    lessonID: lessonID,
    slideID: slideID,
    slideData: slideData,
    data: data,
  };
}
</script>

<template>
  <h1>{{ slideData.title }}</h1>

  <component :is="templateToUse" v-bind="properties"></component>
</template>

<style scoped></style>
