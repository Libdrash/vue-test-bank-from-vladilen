import { useField, useForm } from "vee-validate";
import * as yup from "yup";

export interface RequestForm {
  amount?: number;
  fio?: string;
  phone?: string;
  status: string;
}

export const useRequestForm = (fn: (values: RequestForm) => void) => {
  const { handleSubmit, isSubmitting } = useForm<RequestForm>({
    initialValues: {
      status: "active",
    },
  });
  const {
    value: fio,
    errorMessage: fioError,
    handleBlur: fioBlur,
  } = useField("fio", yup.string().trim().required("Введите ФИО"));
  const {
    value: phone,
    errorMessage: phoneError,
    handleBlur: phoneBlur,
  } = useField("phone", yup.string().trim().required("Введите номер телефона"));
  const {
    value: amount,
    errorMessage: amountError,
    handleBlur: amountBlur,
  } = useField(
    "amount",
    yup
      .number()
      .required("Введите сумму")
      .min(0, "Сумма не может быть меньше 0"),
  );
  const { value: status } = useField("status");

  const onSubmit = handleSubmit(fn);

  return {
    status,
    isSubmitting,
    onSubmit,
    fio,
    fioBlur,
    fioError,
    amount,
    amountBlur,
    amountError,
    phone,
    phoneBlur,
    phoneError,
  };
};
