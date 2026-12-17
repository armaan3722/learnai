<template>
  <RouterView :key="$route.fullPath" v-slot="{ Component }">
    <Suspense>
      <component :is="Component" />
      <template #fallback> Loading... </template>
    </Suspense>
  </RouterView>
</template>
