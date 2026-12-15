import { ref } from "vue";
import { defineStore } from "pinia";

export const lessonDataStore = defineStore("lessons", () => {
  // Variables
  const lessonLoaded = ref<number | null>(null);
  const lessonData: any = ref(null);
  const maxSlide = ref<number | null>(null);
  const missingSlides = ref([]);

  // Function to get lesson data
  async function getLessonData(lesson_id: number) {
    try {
      // Access API
      let apiPath = "http://localhost:8000/v1/lessons/" + lesson_id;
      let data = await fetch(apiPath);
      let jsonData = await data.json();
      lessonData.value = jsonData;

      // Update lesson loaded
      lessonLoaded.value = lesson_id;

      // Update max slide
      let listOfSlides = Object.values(jsonData.slides);
      maxSlide.value = 0;
      listOfSlides.forEach((slide) => {
        // @ts-ignore
        if (slide.slide_id > maxSlide.value) {
          // @ts-ignore
          maxSlide.value = slide.slide_id;
        }
      });

      // Update missing slides list

      // Return completed signal
      return jsonData;
    } catch (error) {
      // Report errors
      console.error("There was an error loading lesson: ", error);
    }
  }

  return { lessonLoaded, lessonData, maxSlide, missingSlides, getLessonData };
});
