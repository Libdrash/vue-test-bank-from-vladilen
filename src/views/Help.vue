<template>
  <app-page back title="Помощь">
    <question-item
      v-for="question in questions"
      :key="question.title"
      :question="question"
    >
    </question-item>
  </app-page>
</template>

<script lang="ts">
import QuestionItem from "@/components/question/QuestionItem.vue";
import AppPage from "@/components/ui/AppPage.vue";
import { defineComponent } from "vue";
export default defineComponent({
  name: "Help",
  components: { AppPage, QuestionItem },
  setup() {
    const questions = [
      { title: "Какой=то тайтл1", text: "Какой-то текст1" },
      { title: "Какой=то тайтл2", text: "Какой-то текст2" },
    ];

    return { questions };
  },
});
</script>

<style scoped></style>
