<script setup lang="ts">
import Text from "../elements/Text.vue";
import Image from "../elements/Image.vue";
import { shallowRef } from "vue";

// Define props
const props = defineProps({
  lessonID: Number,
  slideID: Number,
  slideData: Object,
  data: Object,
  tagToUse: String,
});

// Get values to pass to element
const jsonData = JSON.parse(props.slideData.data);
const elementToUse = shallowRef();
let properties;
const elementTag = props.tagToUse;

// Get the right element to use and its properties
if (jsonData[elementTag].type === "text") {
  elementToUse.value = Text;
  properties = {
    textToRender: props.data.texts[jsonData[elementTag].id].text,
  };
} else if (jsonData[elementTag].type === "image") {
  elementToUse.value = Image;
  properties = {
    imagePath: props.data.images[jsonData[elementTag].id].path,
    altText: props.data.images[jsonData[elementTag].id].altText,
    width: jsonData[elementTag].width,
  };
}
</script>

<template>
  <component :is="elementToUse" v-bind="properties"></component>
</template>
