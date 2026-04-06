const ERROR_CODES: Record<string, string> = {
  INVALID_LOGIN_CREDENTIALS: "Креды хуйня у тебя",
  auth: "Авторизуйся пж",
};

export const error = (code?: string) => {
  if (!code) return "Ваще хз чо там на бэке";
  return ERROR_CODES[code] ?? "Неизвестная ошибочька";
};
