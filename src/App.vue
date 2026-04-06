<template>
  <component v-if="layout" :is="layout + '-layout'" />
</template>

<script>
import { defineComponent, computed } from "vue";
import MainLayout from "./layout/MainLayout.vue";
import AuthLayout from "./layout/AuthLayout.vue";
import { useRoute } from "vue-router";
export default defineComponent({
  setup() {
    const route = useRoute();
    const layout = computed(() => route.meta.layout);

    return {
      layout,
    };
  },
  components: { AuthLayout, MainLayout },
});
</script>
