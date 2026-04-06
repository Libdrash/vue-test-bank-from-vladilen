import { useField, useForm } from "vee-validate";
import { computed, watch } from "vue";
import * as yup from "yup";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
export const useLoginForm = () => {
  const { handleSubmit, isSubmitting, submitCount } = useForm();

  const {
    value: email,
    errorMessage: eError,
    handleBlur: eBlur,
  } = useField(
    "email",
    yup
      .string()
      .trim()
      .required("Почту введи плис, это будет очень вайбово")
      .email("НЕ КОРРЕКТ"),
  );
  const store = useStore();
  const {
    value: password,
    errorMessage: pError,
    handleBlur: pBlur,
  } = useField(
    "password",
    yup
      .string()
      .trim()
      .required("Пароль введи плис, это будет очень вайбово")
      .min(6, "НЕ КОРРЕКТ"),
  );

  const isTooManyAttempts = computed(() => submitCount.value >= 3);

  const router = useRouter();
  const onSubmit = handleSubmit(async (values) => {
    try {
      await store.dispatch("auth/login", values);
      router.push("/");
    } catch (e) {}
  });
  watch(isTooManyAttempts, (val) => {
    if (val) {
      setTimeout(() => {
        submitCount.value = 0;
      }, 1500);
    }
  });

  return {
    email,
    eError,
    eBlur,
    password,
    pError,
    pBlur,
    onSubmit,
    isSubmitting,
    isTooManyAttempts,
  };
};
