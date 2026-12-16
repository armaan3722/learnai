<script setup lang="ts">
import { defineProps, shallowRef } from "vue";
import Text from "../elements/Text.vue";

// Define props
const props = defineProps({
  lessonID: Number,
  slideID: Number,
  slideData: Object,
  data: Object,
});

// Get values to pass to element
const jsonData = JSON.parse(props.slideData.data);
const elementToUse = shallowRef();
let properties;

if (jsonData.element.type === "text") {
  elementToUse.value = Text;
  properties = {
    textToRender: props.data.texts[jsonData.element.id].text,
  };
}
</script>

<template>
  <div class="elementBox">
    <component :is="elementToUse" v-bind="properties"></component>
  </div>
</template>

<style scoped>
.elementBox {
  background-color: gray;
  width: 95%;
  margin: 5px auto;
  padding: 5px 10px 5px 25px;
}
</style>
