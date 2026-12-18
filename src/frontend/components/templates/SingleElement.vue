<script setup lang="ts">
import ElementResolver from "../elements/ElementResolver.vue";

// Define props
const props = defineProps({
  lessonID: Number,
  slideID: Number,
  slideData: Object,
  data: Object,
});

const properties = {
  lessonID: props.lessonID,
  slideID: props.slideID,
  slideData: props.slideData,
  data: props.data,
  tagToUse: "element",
};
</script>

<template>
  <div class="elementBox">
    <ElementResolver v-bind="properties"></ElementResolver>
  </div>
</template>

<style scoped>
.elementBox {
  background-color: gray;
  width: 75%;
  margin: 5px auto;
  padding: 15px 20px 15px 20px;
}
</style>
