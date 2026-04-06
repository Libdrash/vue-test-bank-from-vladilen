<template>
  <nav class="navbar">
    <h3>Online Bank</h3>
    <ul class="navbar-menu">
      <li>
        <router-link to="/">Заявки</router-link>
      </li>
      <li>
        <router-link to="/help">Помощь</router-link>
      </li>
      <li>
        <router-link to="/about">О проекте</router-link>
      </li>
      <li>
        <a @click.prevent="openSidebar" href="#">Сообщения</a>
      </li>
      <li>
        <a @click.prevent="logout" href="#">Выход</a>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

export default defineComponent({
  name: "TheNavbar",
  setup() {
    const router = useRouter();
    const store = useStore();

    const logout = () => {
      store.commit("auth/logout");
      router.push("/auth");
    };
    return {
      logout,
      openSidebar: () => store.commit("openSidebar"),
    };
  },
});
</script>

<style scoped></style>
