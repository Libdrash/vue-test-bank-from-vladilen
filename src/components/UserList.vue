<template>
  <ul class="list">
    <li v-for="user in users" :key="user.id" class="list-item">
      {{ user.name }}
      {{ user.email }}
    </li>
  </ul>
</template>

<script lang="ts">
import { useUsers } from "@/hooks/users";
import { defineComponent } from "vue";

export default defineComponent({
  name: "UserList",
  async setup(props, ctx) {
    const { users } = await useUsers();

    return {
      users,
    };
  },
});
</script>

<style scoped></style>
