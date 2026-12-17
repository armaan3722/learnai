<script setup lang="ts">
const props = defineProps({
  textToRender: String,
});
</script>

<template>
  <p>{{ props.textToRender }}</p>
</template>
