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
					message: "Неверный email или пароль",
				});
				return;
			}
			router.push(callbackUrl);
			router.refresh();
		} catch (error) {
			console.error(error);
			setError("root", { message: "Критическая ошибка при входе" });
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="max-w-md mx-auto flex flex-col gap-4 text-white"
		>
			<h2 className="text-2xl font-bold mb-2">Вход в систему</h2>

			<div>
				<label htmlFor="username" className="block mb-1 text-zinc-400">
					Username
				</label>
				<input
					{...register("username")}
					className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded focus:outline-none focus:border-blue-500 transition-colors"
					placeholder="user_1"
                    // ВЫКИНУЛИ onKeyUp
				/>
				{errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
			</div>

			<div>
				<label htmlFor="password" className="block mb-1 text-zinc-400">
					Пароль
				</label>
				<input
					{...register("password")}
					type="password"
					className="w-full bg-zinc-900 border border-zinc-700 p-2 rounded focus:outline-none focus:border-blue-500 transition-colors"
					placeholder="••••••••"
                    // ВЫКИНУЛИ onKeyUp
				/>
				{errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
			</div>

			{errors.root && (
				<div className="p-3 bg-red-900/30 border border-red-500/50 text-red-200 rounded text-sm">
					{errors.root.message}
				</div>
			)}

			<button
				type="submit"
				disabled={isSubmitting}
				className="bg-blue-600 p-2 mt-2 rounded font-bold hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-[0.98]"
			>
				{isSubmitting ? "Проверка..." : "Войти"}
			</button>

			<p className="text-center text-sm text-zinc-500 mt-2">
				Нет аккаунта?{" "}
				<Link href="/auth/registration" className="text-blue-400 hover:underline">
					Создать сейчас
				</Link>
			</p>
		</form>
	);
}