import { useFetch } from "./fetch";
import { ref, Ref } from "vue";

interface User {
  id: number;
  name: string;
  email: string;
}

type UsableUsers = Promise<{ users: Ref<Array<User> | undefined> }>;

export const useUsers = async (): UsableUsers => {
  const loading: Ref<boolean> = ref<boolean>(false);
  const { request, response: users } = useFetch<Array<User>>(
    "https://jsonplaceholder.typicode.com/users",
  );

  if (!loading.value) {
    await request();
    loading.value = true;
  }

  return {
    users,
  };
};
