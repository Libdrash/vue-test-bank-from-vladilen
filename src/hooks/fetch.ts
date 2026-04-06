import { Ref, ref } from "vue";

type FetchRequest = () => Promise<void>;
interface UsableFetch<T> {
  request: FetchRequest;
  response: Ref<T | undefined>;
}

export const useFetch = <T>(
  url: RequestInfo,
  options?: RequestInit,
): UsableFetch<T> => {
  const response = ref<T>();
  const request = async () => {
    const res = await fetch(url, options);
    response.value = await res.json();
  };

  return {
    response,
    request,
  };
};
