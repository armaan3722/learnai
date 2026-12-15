<script setup lang="ts">
const props = defineProps({
  textToRender: String,
});
console.log(props.textToRender);
</script>

<template>
  <p>{{ props.textToRender }}</p>
</template>
