import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../components/pages/HomePage.vue";
import LessonOne from "../components/pages/LessonOne.vue";
import LessonTwo from "../components/pages/LessonTwo.vue";
import LessonThree from "../components/pages/LessonThree.vue";
import Slide from "../components/pages/Slide.vue";
import NotFound from "../components/pages/NotFound.vue";

const routes = [
  {
    path: "/",
    name: "homePage",
    component: HomePage,
  },
  {
    path: "/lesson1",
    name: "lessonOne",
    component: LessonOne,
  },
  {
    path: "/lesson2",
    name: "lessonTwo",
    component: LessonTwo,
  },
  {
    path: "/lesson3",
    name: "lessonThree",
    component: LessonThree,
  },
  {
    path: "/lesson:lessonID/slide:slideID",
    name: "slide",
    component: Slide,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
