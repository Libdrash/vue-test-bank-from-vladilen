<template>
  <form class="card" @submit.prevent="onSubmit">
    <h1>Войти в систему</h1>

    <div :class="['form-control', { invalid: eError }]">
      <label for="email">Email</label>
      <input @blur="eBlur" v-model="email" type="email" id="email" />
      <small v-if="eError">{{ eError }}</small>
    </div>

    <div :class="['form-control', { invalid: pError }]">
      <label for="password">Пароль</label>
      <input @blur="pBlur" v-model="password" type="password" id="password" />
      <small v-if="pError">{{ pError }}</small>
    </div>
    <button :disabled="isSubmitting || isTooManyAttempts" class="btn primary">
      Войти
    </button>
    <div v-if="isTooManyAttempts" class="text-danger">
      Дофига тыкаешь долбаеб
    </div>
  </form>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useLoginForm } from "@/hooks/useLoginForm";
import { useRoute } from "vue-router";
import { useStore } from "vuex";
import { error } from "@/utils/error";

export default defineComponent({
  name: "Auth",
  setup() {
    const route = useRoute();
    const store = useStore();
    if (route.query.message) {
      store.dispatch("setMessage", {
        value: error(route.query.message.toString()),
        type: "warning",
      });
    }
    return {
      ...useLoginForm(),
    };
  },
});
</script>

<style scoped></style>
