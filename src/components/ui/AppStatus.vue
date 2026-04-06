<template>
  <span :class="['badge', className]">{{ text }}</span>
</template>

<script lang="ts">
import { defineComponent, PropType, ref, watch } from "vue";
type StatusType = "active" | "canceled" | "done" | "pending";

export default defineComponent({
  name: "AppStatus",
  props: {
    type: {
      type: String as PropType<StatusType>,
      required: true,
      validator(value: string) {
        return ["active", "canceled", "done", "pending"].includes(value);
      },
    },
  },
  setup(props: { type: StatusType }) {
    const classesMap: Record<StatusType, string> = {
      active: "primary",
      canceled: "danger",
      done: "primary",
      pending: "warning",
    };
    const textMap: Record<StatusType, string> = {
      active: "Активен",
      canceled: "Отменен",
      done: "Завершен",
      pending: "Выполняется",
    };
    const className = ref(classesMap[props.type]);
    const text = ref(textMap[props.type]);

    watch(props, (value) => {
      className.value = classesMap[value.type];
      text.value = textMap[value.type];
    });

    return {
      className,
      text,
    };
  },
});
</script>

<style scoped></style>
