<template>
  <h4 v-if="!requests.length" class="text-center">Заявок пока нет</h4>
  <table v-else class="table">
    <thead>
      <tr>
        <th>#</th>
        <th>Фио</th>
        <th>Телефон</th>
        <th>Сумма</th>
        <th>Статус</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="({ amount, id, fio, phone, status: status }, idx) in requests"
        :key="id"
      >
        <td>{{ idx + 1 }}</td>
        <td>{{ fio }}</td>
        <td>{{ phone }}</td>
        <td>{{ currency(amount) }}</td>
        <td><AppStatus :type="status" /></td>
        <td>
          <router-link
            v-slot="{ navigate }"
            custom
            :to="{ name: 'Request', params: { id } }"
          >
            <button @click="navigate" class="btn">Перейти</button>
          </router-link>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts">
import { currency } from "@/utils/currency";
import { defineComponent, PropType } from "vue";
import AppStatus from "../ui/AppStatus.vue";
type StatusType = "active" | "canceled" | "done" | "pending";
type RequestType = {
  id: string;
  amount: number;
  fio: string;
  phone: string;
  status: StatusType;
};

export default defineComponent({
  name: "RequestTable",
  components: { AppStatus },
  props: {
    requests: {
      type: Array as PropType<RequestType[]>,
      default: [],
    },
  },
  setup() {
    return {
      currency,
    };
  },
});
</script>
