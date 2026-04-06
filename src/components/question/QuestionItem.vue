<template>
  <div @click="isOpen = !isOpen" class="question">
    <div class="question-title">{{ question.title }}</div>
    <div class="question-body" v-if="isOpen">{{ question.text }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "QuestionItem",
  props: ["question"],
  setup() {
    const isOpen = ref(false);
    return {
      isOpen,
    };
  },
});
</script>

<style scoped></style>
