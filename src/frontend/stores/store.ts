import { ref } from 'vue'
import { defineStore } from 'pinia'

export const lessonDataStore = defineStore('lessons', () => {
  // Variables
  const lessonLoaded = ref<number | null>(null)
  const lessonData: any = ref(null)
  const maxSlide = ref(null)
  const missingSlides = ref([])

  // Function to get lesson data
  async function getLessonData(lesson_id: number) {
    try {
      // Access API
      let apiPath = "http://localhost:8000/v1/lessons/" + lesson_id
      let data = await fetch(apiPath)
      lessonData.value = await data.json()

      // Update lesson loaded
      lessonLoaded.value = lesson_id

      // Update max slide and missing slides
    } catch (error) {
      // Report errors
      console.error("There was an error loading lesson: ", error)
    }
  }

  return { lessonLoaded, lessonData, maxSlide, missingSlides, getLessonData }
})