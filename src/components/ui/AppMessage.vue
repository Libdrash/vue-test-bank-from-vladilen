<template>
  <div v-if="message" :class="['alert', message?.type]">
    <p class="alert-title">{{ title }}</p>
    <p>{{ message?.value }}</p>
    <span @click="close" class="alert-close">&times;</span>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from "vue";
import { useStore } from "vuex";

export default defineComponent({
  name: "AppMessage",

  setup() {
    const store = useStore();

    const TITLE_MAP: Record<string, string> = {
      primary: "Успешно",
      danger: "Ошибка",
      warning: "Внимание",
    };

    const message = computed(() => store.state.message);

    const title = computed(() =>
      message.value ? TITLE_MAP[message.value.type] : "Blyea",
    );

    return {
      message,
      title,
      close: () => store.commit("clearMessage"),
    };
  },
});
</script>

<style scoped></style>
