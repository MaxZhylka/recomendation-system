"use client"
import { signOut } from "next-auth/react";

export default function LogoutButton() {
	const handleLogout = async () => {
		await signOut({ redirect: true, callbackUrl: "/auth/login" });
	};

	return (
		<button type="button" onClick={handleLogout} className="cursor-pointer">
			Logout
		</button>
	);
}
