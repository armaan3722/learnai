<script setup lang="ts">
import ElementResolver from "../elements/ElementResolver.vue";

// Define props
const props = defineProps({
  lessonID: Number,
  slideID: Number,
  slideData: Object,
  data: Object,
});

// Define properties for first element
const propertiesOne = {
  lessonID: props.lessonID,
  slideID: props.slideID,
  slideData: props.slideData,
  data: props.data,
  tagToUse: "firstElement",
};

// Define properties for second element
const propertiesTwo = {
  lessonID: props.lessonID,
  slideID: props.slideID,
  slideData: props.slideData,
  data: props.data,
  tagToUse: "secondElement",
};
</script>

<template>
  <div class="elementBox">
    <ElementResolver v-bind="propertiesOne" />
    <ElementResolver v-bind="propertiesTwo" />
  </div>
</template>

<style scoped>
.elementBox {
  background-color: gray;
  width: 95%;
  margin: 5px auto;
  padding: 25px;

  display: grid;
  box-sizing: border-box;
  grid-template-rows: repeat(2, auto);
  gap: 40px;
}
</style>
