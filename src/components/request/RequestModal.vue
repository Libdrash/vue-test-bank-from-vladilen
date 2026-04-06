<template>
  <form @submit.prevent="onSubmit">
    <div class="form-control" :class="{ invalid: fioError }">
      <label for="fio">ФИО</label>
      <input @blur="fioBlur" v-model="fio" id="fio" type="text" />
      <small v-if="fioError">{{ fioError }}</small>
    </div>
    <div class="form-control" :class="{ invalid: phoneError }">
      <label for="phone">Телефон</label>
      <input v-model="phone" @blur="phoneBlur" id="phone" type="text" />
      <small v-if="phoneError">{{ phoneError }}</small>
    </div>
    <div class="form-control" :class="{ invalid: amountError }">
      <label for="amount">Сумма</label>
      <input
        @blur="amountBlur"
        v-model.number="amount"
        id="amount"
        type="number"
      />
      <small v-if="amountError">{{ amountError }}</small>
    </div>
    <div class="form-control">
      <label for="status">Статус</label>
      <select v-model="status" id="status">
        <option value="done">Завершен</option>
        <option value="canceled">Отменен</option>
        <option value="active">Активен</option>
        <option value="pending">Выполняется</option>
      </select>
    </div>

    <button :disabled="isSubmitting" class="btn primary">Создать</button>
  </form>
</template>

<script lang="ts">
import { RequestForm, useRequestForm } from "@/hooks/useRequestForm";
import { defineComponent } from "vue";
import { useStore } from "vuex";

export default defineComponent({
  name: "RequestModal",
  emits: ["created"],
  setup(_, { emit }) {
    const store = useStore();
    const submit = async (values: RequestForm) => {
      await store.dispatch("request/create", values);
      emit("created");
    };

    return {
      ...useRequestForm(submit),
    };
  },
});
</script>

<style scoped></style>
