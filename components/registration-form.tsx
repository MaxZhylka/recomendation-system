"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import * as z from "zod";

const registerSchema = z.object({
  username: z.string().min(3, "Минимум 3 символа"),
  email: z.string().email("Неверный формат email"),
  password: z.string().min(8, "Минимум 8 символов"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const res = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setError("root", { 
          message: errorData.detail || "Ошибка при регистрации" 
        });
        return;
      }

      const loginResult = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false, 
      });

      if (loginResult?.error) {
        setError("root", { message: "Регистрация успешна, но не удалось войти автоматически" });
        return;
      }

      router.push("/");
      router.refresh();

    } catch (error) {
      console.log(error)
      setError("root", { message: "Ошибка соединения с сервером" });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto flex flex-col gap-4 text-white">
      {/* Поля формы... */}
      <div>
        <label htmlFor="username" className="block mb-1">Username</label>
        <input {...register("username")} className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded focus:outline-none focus:border-blue-500" />
        {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block mb-1">Email</label>
        <input {...register("email")} className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded focus:outline-none focus:border-blue-500" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block mb-1">Пароль</label>
        <input {...register("password")} type="password" className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded focus:outline-none focus:border-blue-500" />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
      </div>

      {errors.root && (
        <div className="p-3 bg-red-900/50 border border-red-500 text-red-200 rounded text-sm">
          {errors.root.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 p-2 rounded font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {isSubmitting ? "Создание аккаунта..." : "Зарегистрироваться и войти"}
      </button>
    </form>
  );
}