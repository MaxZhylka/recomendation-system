export default function AuthLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<main className="flex min-h-screen">
			<section className="flex-1 p-8">
				{children}
			</section>
		</main>
	);
}