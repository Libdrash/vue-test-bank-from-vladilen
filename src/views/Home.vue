<template>
  <app-loader v-if="loading"></app-loader>
  <app-page v-else title="Список заявлений">
    <template #header>
      <button @click="modal = true" class="btn primary">Создать</button>
    </template>
    <RequestFilter v-model="filter" />
    <request-table :requests="requests"></request-table>
    <teleport to="body">
      <app-modal v-if="modal" title="Создать заявку" @close="modal = false">
        <request-modal @created="modal = false"></request-modal>
      </app-modal>
    </teleport>
  </app-page>
</template>

<script>
import RequestFilter from "@/components/request/RequestFilter.vue";
import RequestModal from "@/components/request/RequestModal.vue";
import RequestTable from "@/components/request/RequestTable.vue";
import AppLoader from "@/components/ui/AppLoader.vue";
import AppModal from "@/components/ui/AppModal.vue";
import AppPage from "@/components/ui/AppPage.vue";
import { computed, onMounted, ref, watch } from "vue";
import { useStore } from "vuex";
RequestFilter;
export default {
  name: "Home",
  components: {
    AppPage,
    RequestTable,
    AppModal,
    RequestModal,
    AppLoader,
    RequestFilter,
  },
  setup() {
    const modal = ref(false);
    const store = useStore();
    const loading = ref(false);
    const requests = computed(() => {
      const allRequests = store.getters["request/requests"] || [];
      return allRequests
        .filter((request) => {
          if (filter.value?.name) {
            return request.fio.includes(filter.value.name);
          }
          return request;
        })
        .filter((request) => {
          if (filter.value?.status) {
            return request.status === filter.value.status;
          }
          return request;
        });
    });

    onMounted(async () => {
      loading.value = true;
      await store.dispatch("request/load");
      loading.value = false;
    });
    const filter = ref();

    return {
      modal,
      requests,
      loading,
      filter,
    };
  },
};
</script>
