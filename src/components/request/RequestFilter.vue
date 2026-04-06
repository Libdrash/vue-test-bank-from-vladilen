<template>
  <div class="filter">
    <div class="form-control">
      <input v-model="name" type="text" placeholder="Поиск" name="" id="" />
    </div>
    <div class="form-control">
      <select v-model="status">
        <option value="" disabled selected>Выберите статус</option>
        <option value="done">Завершен</option>
        <option value="canceled">Отменен</option>
        <option value="active">Активен</option>
        <option value="pending">Выполняется</option>
      </select>
    </div>
    <button v-if="isActive" @click="reset" class="btn warning">Очистить</button>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch } from "vue";

export default defineComponent({
  name: "RequestFilter",
  props: ["modelValue"],
  emits: ["update:modelValue"],

  setup(_, { emit }) {
    const name = ref();
    const status = ref("");

    watch([name, status], (values) => {
      emit("update:modelValue", {
        name: values[0],
        status: values[1],
      });
    });

    const isActive = computed(() => name.value || status.value);

    const reset = () => {
      name.value = "";
      status.value = "";
    };

    return {
      name,
      status,
      isActive,
      reset,
    };
  },
});
</script>

<style scoped></style>
