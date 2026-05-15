import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
	const token = await getToken({ req });

	if (token?.error === "RefreshAccessTokenError") {
		const response = NextResponse.next();

		response.cookies.delete("next-auth.session-token");
		response.cookies.delete("__Secure-next-auth.session-token");

		response.cookies.delete("next-auth.csrf-token");
		response.cookies.delete("__Host-next-auth.csrf-token");

		console.log("Middleware: Session cleared due to refresh error. Proceeding as guest.");

		return response;
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
