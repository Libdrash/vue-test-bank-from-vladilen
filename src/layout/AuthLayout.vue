<template>
  <div class="container">
    <app-message />
    <router-view />
  </div>
</template>

<script lang="ts">
import AppMessage from "@/components/ui/AppMessage.vue";
import { defineComponent } from "vue";
import { useStore } from "vuex";
export default defineComponent({
  name: "AuthLayout",
  components: { AppMessage },
});
</script>

<style scoped></style>
