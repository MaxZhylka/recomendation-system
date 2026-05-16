"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";

const loginSchema = z.object({
  username: z.string().min(3, "Минимум 3 символа"),
  password: z.string().min(1, "Пароль обязателен"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const callbackUrl = "/";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const result = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        setError("root", {
          message: "Неправильний логін або пароль",
        });
        return;
      }
      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      console.error(error);
      setError("root", { message: "Критична помилка при вході" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto flex flex-col gap-4 text-zinc-900 dark:text-white transition-colors duration-300"
    >
      <h2 className="text-2xl font-bold mb-2">Вхід до системи</h2>

      <div>
        <label htmlFor="username" className="block mb-1 text-zinc-500 dark:text-zinc-400 font-medium text-sm">
          Логін (Username)
        </label>
        <input
          {...register("username")}
          className="w-full bg-white border border-zinc-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:focus:ring-blue-500/40 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
          placeholder="user_1"
        />
        {errors.username && <p className="text-red-500 text-xs mt-1 font-medium">{errors.username.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block mb-1 text-zinc-500 dark:text-zinc-400 font-medium text-sm">
          Пароль
        </label>
        <input
          {...register("password")}
          type="password"
          className="w-full bg-white border border-zinc-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:focus:ring-blue-500/40 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
          placeholder="••••••••"
        />
        {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>}
      </div>

      {errors.root && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium dark:bg-red-900/20 dark:border-red-500/50 dark:text-red-200 animate-in fade-in zoom-in-95">
          {errors.root.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 py-2.5 mt-2 rounded-xl font-bold text-white hover:bg-blue-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 transition-all active:scale-[0.98] shadow-lg shadow-blue-500/20 dark:shadow-blue-900/40"
      >
        {isSubmitting ? "Перевірка..." : "Увійти"}
      </button>

      <p className="text-center text-sm text-zinc-500 mt-2">
        Немає акаунту?{" "}
        <Link href="/auth/registration" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
          Створити зараз
        </Link>
      </p>
    </form>
  );
}