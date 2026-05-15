import NextAuth, { DefaultSession, NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
	interface User {
		access_token: string;
		expires_in: number;
		username: string;
		role: string;
	}

	interface Session {
			user: {
				username: string;
				role: string;
			} & DefaultSession["user"];
			accessToken?: string;
			error?: string;
		}
}

declare module "next-auth/jwt" {
	interface JWT {
		accessToken: string;
		refreshToken: string; // Храним рефреш внутри зашифрованного JWT NextAuth
		accessTokenExpires: number;
		error?: string;
	}
}

export const authOptions: NextAuthOptions = {
	providers: [
		CredentialsProvider({
			name: "Backend",
			credentials: {
				username: { label: "Username", type: "text" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				const res = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
					method: "POST",
					body: JSON.stringify(credentials),
					headers: { "Content-Type": "application/json" },
				});

				const data = await res.json();

				if (res.ok && data) {
					const setCookie = res.headers.get("set-cookie");
					const refreshToken = setCookie
						?.split(";")
						.find((c) => c.trim().startsWith("refresh_token="))
						?.split("=")[1];

					return {
						...data,
						refresh_token: refreshToken,
					};
				}
				return null;
			},
		}),
	],
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				const payload = JSON.parse(
					Buffer.from(user.access_token.split(".")[1], "base64").toString(),
				);

				return {
					accessToken: user.access_token,
					refreshToken: (user as any).refresh_token,
					accessTokenExpires: Date.now() + user.expires_in * 1000,
					role: payload.role,
					username: payload.username,
				};
			}

			if (Date.now() < (token.accessTokenExpires as number) - 30000) {
				return token;
			}

			console.log("Token expired, triggering refresh...");
			return await refreshAccessToken(token);
		},

		async session({ session, token }) {
			session.accessToken = token.accessToken;
			session.error = token.error;

			if (session.user) {
				session.user.role = token.role as string;
				session.user.username = token.username as string;
			}

			return session;
		},
	},
	session: { strategy: "jwt" },
	pages: { signIn: "/login" },
};

async function refreshAccessToken(token: JWT) {
	try {
		const res = await fetch(`${process.env.BACKEND_URL}/auth/refresh`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Cookie: `refresh_token=${token.refreshToken}`,
			},
		});

		const refreshedTokens = await res.json();
		if (!res.ok) throw refreshedTokens;

		// Снова вытаскиваем новую куку (Rotation), если бэк её обновил
		const setCookie = res.headers.get("set-cookie");
		const newRefreshToken = setCookie
			?.split(";")
			.find((c) => c.trim().startsWith("refresh_token="))
			?.split("=")[1];

		return {
			...token,
			accessToken: refreshedTokens.access_token,
			accessTokenExpires: Date.now() + (refreshedTokens.expires_in || 3600) * 1000,
			refreshToken: newRefreshToken || token.refreshToken,
		};
	} catch (error) {
		console.error("Refresh Error:", error);
		return { ...token, error: "RefreshAccessTokenError" };
	}
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
