<script setup lang="ts">
import { shallowRef } from "vue";
import Text from "../elements/Text.vue";
import Image from "../elements/Image.vue";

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
} else if (jsonData.element.type === "image") {
  elementToUse.value = Image;
  properties = {
    imagePath: props.data.images[jsonData.element.id].path,
    altText: props.data.images[jsonData.element.id].altText,
    width: jsonData.element.width,
  }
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
  padding: 15px 20px 15px 20px;
}
</style>
