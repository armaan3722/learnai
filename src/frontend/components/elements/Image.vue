<script setup lang="ts">
const props = defineProps({
  imagePath: String,
  altText: String,
  width: Number,
});
</script>

<template>
  <img
    :src="props.imagePath"
    :alt="props.altText"
    :width="width"
    style="margin-left: auto; margin-right: auto"
  />
</template>
