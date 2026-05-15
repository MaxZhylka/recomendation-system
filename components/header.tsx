import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import LogoutButton from "./logout-button";
import NavDropdown from "./nav-dropdown";

export default async function Header() {
	const session = await getServerSession();
	console.log(session);

	return (
		<header className="  p-4 flex justify-between items-center">
			<div className="pl-5">
				<Link href="/" className="flex items-center gap-2">
					<Image src="/images/logo.png" alt="Logo" width={40} height={40} />
					<h1 className="text-3xl font-bold">Rec Sys</h1>
				</Link>
			</div>
			<nav className="pr-5">
				<ul className="flex space-x-4">
					{session?.user ? (
						<NavDropdown />
					) : (
						<>
							<li>
								<Link href="/auth/login">Login</Link>
							</li>
							<li>
								<Link href="/auth/registration">Register</Link>
							</li>
						</>
					)}
				</ul>
			</nav>
		</header>
	);
}
