import { z } from "zod";

export const validationSchema = z
  .object({
    userName: z.string().trim().min(1, "Имя обязательно"),
    email: z.email("Некорректный email"),
    password: z
      .string()
      .min(1, "Введите пароль")
      .min(6, "Пароль должен содержать минимум 6 символов"),
    confirmPassword: z.string().trim().optional(),
    socialLinks: z.array(
      z.object({
        value: z.union([z.literal(""), z.url("Некорректная ссылка")]),
      }),
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });
