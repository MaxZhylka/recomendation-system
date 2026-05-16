import { LucideIcon } from "lucide-react";

export default function MetadataItem({
	Icon,
	label,
	value,
}: {
	readonly Icon: LucideIcon;
	readonly label: string;
	readonly value: React.ReactNode;
}) {
	return (
		<div className="flex items-center gap-3 text-zinc-300">
			<Icon className="w-5 h-5 text-amber-500 shrink-0" />
			<p className="text-base">
				<span className="font-semibold text-zinc-400">{label}: </span>
				<span className="text-white">{value || "N/A"}</span>
			</p>
		</div>
	);
}
