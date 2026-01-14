<template>
  <div id="app" :class="themeStore.theme">
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from './stores/theme'

const themeStore = useThemeStore()
</script>

<style>
#app {
  min-height: 100vh;
  transition: background-color 0.3s, color 0.3s;
}

#app.light {
  background-color: #f5f7fa;
  color: #303133;
}

#app.dark {
  background-color: #1a1a1a;
  color: #e0e0e0;
}
</style>
