"use client";

export default function GoToTrailerButton() {
	return (
		<button
			type="button"
			className="mt-4 bg-blue-500 text-white py-2 px-4 rounded"
			onClick={() => {
				const trailerSection = document.getElementById("trailer");
				if (trailerSection) {
					trailerSection.scrollIntoView({ behavior: "smooth" });
				}
			}}
		>
			Watch Trailer
		</button>
	);
}
