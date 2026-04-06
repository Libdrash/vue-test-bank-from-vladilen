<template>
  <app-loader v-if="isLoading"></app-loader>

  <app-page back v-else-if="request" title="Заявка">
    <p>
      <strong>Имя владельца:</strong>
      {{ request.fio }}
    </p>
    <p>
      <strong>Телефон:</strong>
      {{ request.phone }}
    </p>
    <p>
      <strong>Сумма:</strong>
      {{ currency(request.amount) }}
    </p>
    <p>
      <strong>Статус: </strong>
      <app-status :type="request.status"></app-status>
    </p>

    <div class="form-control">
      <label for="status">Статус</label>
      <select v-model="status" id="status">
        <option value="done">Завершен</option>
        <option value="canceled">Отменен</option>
        <option value="active">Активен</option>
        <option value="pending">Выполняется</option>
      </select>
    </div>

    <button class="btn danger" @click="remove">Удалить</button>
    <button v-if="hasChanges" class="btn" @click="update">Обновить</button>
  </app-page>

  <h3 v-else class="text-center text-white">
    Заявки с id: {{ requestId }} нет
  </h3>
</template>

<script lang="ts">
import AppLoader from "@/components/ui/AppLoader.vue";
import AppPage from "@/components/ui/AppPage.vue";
import AppStatus from "@/components/ui/AppStatus.vue";
import { RequestType, StatusType } from "@/store/modules/request.module";
import { computed, defineComponent, onMounted, Ref, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useStore } from "vuex";
import { currency } from "@/utils/currency";
export default defineComponent({
  name: "Request",
  components: { AppPage, AppLoader, AppStatus },
  setup() {
    const route = useRoute();
    const store = useStore();
    const router = useRouter();
    const request: Ref<RequestType | null> = ref(null);
    const isLoading = ref(true);
    const requestId = route.params.id;
    const status = ref("");
    const hasChanges = computed(() => {
      return request.value?.status != status.value;
    });

    onMounted(async () => {
      isLoading.value = true;
      request.value = await store.dispatch("request/loadById", requestId);
      isLoading.value = false;
      status.value = request.value?.status ?? "";
    });

    const remove = async () => {
      await store.dispatch("request/removeById", requestId);
      router.push("/");
    };
    const update = async () => {
      await store.dispatch("request/updateById", {
        ...request.value,
        status: status.value,
      });
      request.value = {
        ...request.value,
        status: status.value,
      } as RequestType;
      router.push("/");
    };

    return {
      isLoading,
      request,
      requestId,
      currency,
      remove,
      update,
      status,
      hasChanges,
    };
  },
});
</script>

<style scoped></style>
