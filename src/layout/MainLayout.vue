<template>
  <the-navbar></the-navbar>
  <the-sidebar></the-sidebar>
  <div class="container with-nav">
    <app-message></app-message>
    <router-view></router-view>
  </div>
</template>

<script lang="ts">
import TheNavbar from "@/components/TheNavbar.vue";
import TheSidebar from "@/components/TheSidebar.vue";
import AppMessage from "@/components/ui/AppMessage.vue";
import { defineComponent } from "vue";
export default defineComponent({
  name: "MainLayout",
  components: { TheNavbar, AppMessage, TheSidebar },
});
</script>

<style scoped></style>
