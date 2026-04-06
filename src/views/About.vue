<template>
  <app-page title="О проекте">
    <p>
      Это мой учебный проект после перехода с React на Vue. Здесь я
      практикуюсь в реальной структуре приложения: страницы, layout, router,
      store и работа с формами.
    </p>

    <h3>Чему я научился</h3>
    <ul>
      <li>Работать с Composition API (`setup`, `ref`, `computed`, `onMounted`).</li>
      <li>Настраивать маршруты и защищать страницы через `vue-router`.</li>
      <li>Управлять состоянием через `vuex` и разделять логику по модулям.</li>
      <li>Собирать формы и валидацию c `vee-validate` и `yup`.</li>
      <li>Делать структуру приложения понятной: `layout`, `views`, `components`.</li>
    </ul>

    <h3>Что это за проект</h3>
    <p>
      Это тестовое приложение в стиле онлайн-банка: список заявок, детали
      заявки, авторизация, помощь и теперь страница с описанием самого проекта.
      Главная цель: закрепить базу Vue 3 + TypeScript после React.
    </p>
  </app-page>
</template>

<script lang="ts">
import AppPage from "@/components/ui/AppPage.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "About",
  components: { AppPage },
});
</script>

<style scoped></style>
