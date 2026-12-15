<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps({
  lessonID: Number,
  slideID: Number,
  data: Object
})
</script>

<template>
  <h1>Title</h1>
  <div style="background-color: white; padding: 50px">
    <p style="color: black">{{props.data.title}}</p>
  </div>
</template>