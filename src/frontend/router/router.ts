import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../components/pages/HomePage.vue";
import Slide from "../components/pages/Slide.vue";
import NotFound from "../components/pages/NotFound.vue";
import DevMode from "../components/pages/DevMode.vue";
import DevSlide from "../components/pages/DevSlide.vue";
import InteractiveNetwork from "../components/elements/InteractiveNetwork.vue";

const routes = [
  {
    path: "/",
    name: "homePage",
    component: HomePage,
  },
  {
    path: "/lesson:lessonID/slide:slideID",
    name: "slide",
    component: Slide,
  },
  {
    path: "/dev",
    name: "dev",
    component: DevMode,
  },
  {
    path: "/dev/lesson:lessonID/slide:slideID",
    name: "devSlide",
    component: DevSlide,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: NotFound,
  },
  { path: "/temp", name: "temp", component: InteractiveNetwork },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
