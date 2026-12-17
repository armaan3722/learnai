<script setup>
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

let prefix;
if (route.path === "/dev") {
  prefix = "/dev/";
} else {
  prefix = "/";
}

function goToLesson(lessonID) {
  console.log(route.path);
  if (route.path === "/dev/" || route.path === "/dev") {
    router.push("/dev/lesson" + lessonID + "/slide1");
  } else {
    router.push("/lesson" + lessonID + "/slide1");
  }
}
</script>

<template>
  <main>
    <h1>Learn about AI</h1>
    <div class="button-box">
      <button type="button" @click="goToLesson(1)">Lesson 1: The components of AI</button>
      <button type="button" @click="goToLesson(2)">
        Lesson 2: AI for sourcing and managing datasets
      </button>
      <button type="button" @click="goToLesson(3)">Lesson 3: AI in gaming</button>
    </div>
  </main>
</template>

<style scoped>
h1 {
  padding: 0;
  margin: 50px 10px 40px;
  font-size: 48px;
  text-align: center;
}

.button-box {
  background-color: gray;
  width: 500px;

  padding: 30px 20px;
  margin: 50px auto 0;

  display: grid;
  box-sizing: border-box;
  grid-template-rows: repeat(3, 75px);
  gap: 30px;
}

button {
  font-size: 20px;
}
</style>
