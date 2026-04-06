<template>
  <div class="card">
    <h1>Пользователи</h1>
    <p v-if="error" style="color: red">{{ error }}</p>
    <Suspense v-else>
      <template #default>
        <UserList />
      </template>
      <template #fallback> Э </template>
    </Suspense>
  </div>
</template>

<script lang="ts">
import UserList from "@/components/UserList.vue";
import { defineComponent, onErrorCaptured, ref } from "vue";

export default defineComponent({
  components: { UserList },
  setup() {
    const error = ref<Error | null>(null);
    onErrorCaptured((e) => {
      error.value = e;
    });

    return {
      error,
    };
  },
});
</script>
