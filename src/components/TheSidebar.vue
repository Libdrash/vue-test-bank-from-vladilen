<template>
  <div v-if="sidebar" class="sidebar">
    <span @click="closeSidebar" class="sidebar-close">&times;</span>
    <div class="sidebar-content">
      <p>Какие-то сообщения тут типа</p>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from "vue";
import { useStore } from "vuex";

export default defineComponent({
  name: "TheSidebar",
  setup() {
    const store = useStore();
    const sidebar = computed(() => store.state.sidebar);

    return {
      sidebar,
      closeSidebar: () => store.commit("closeSidebar"),
    };
  },
});
</script>

<style scoped></style>
