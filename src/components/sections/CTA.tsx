interface CTABannerProps{
    eyebrow: string;
    button1: {text:string, link:string}
    button2: {text:string, link:string}
    heading: string
    subtext: string
    trust: string
}

export default function CTABanner({
	eyebrow = "Ready to get started?",
	button1 = { text: "Schedule a Free Consultation", link: "/contact" },
	button2 = { text: "View Case Studies", link: "/results" },
	heading = `Stop Leaving Revenue \n on the Table`,
	subtext = "Join 200+ healthcare practitioners that trust Solvinno to maximize reimbursements, reduce denials, and keep cash flow healthy.",
	trust = "No contracts. No setup fees. Results within 90 days or we make it right.",
//   stats = [
// 						{ value: "", label: "" },
// 						{ value: "", label: "" },
// 						{ value: "", label: "" },
// 					]
}: CTABannerProps) {
	return (
		<div className="bg-linear-to-br from-[#2d3b52] to-[#1a2436] py-24 px-6">
			<div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
				{/* Eyebrow */}
				<span className="text-teal-400 text-sm font-medium uppercase tracking-widest whitespace-pre-line">
					{eyebrow}
				</span>

				{/* Heading */}
				<h2 className="text-4xl md:text-5xl font-bold text-white leading-tight text-wrap whitespace-pre-line">
					{heading}
				</h2>

				{/* Subtext */}
				<p className="text-white/50 text-lg max-w-xl leading-relaxed whitespace-pre-line">{subtext}</p>

				{/* Stats row */}
				{/* <div className="flex flex-col sm:flex-row gap-8 my-2">
					{stats.map((stat) => (
						<div key={stat.label} className="text-center">
							<p className="text-2xl font-bold text-teal-400">
								{stat.value}
							</p>
							<p className="text-white/40 text-xs mt-0.5">
								{stat.label}
							</p>
						</div>
					))}
				</div> */}

				{/* CTA buttons */}
				<div className="flex flex-col sm:flex-row gap-3 mt-2">
					<a
						href={button1.link}
						className="group cursor-pointer bg-teal-600 hover:bg-teal-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2"
					>
						{button1.text}
						<span className="transition-transform duration-200 group-hover:translate-x-1">
							→
						</span>
					</a>
					<a
						href={button2.link}
						className="border cursor-pointer border-white/20 hover:border-white/40 text-white/70 hover:text-white font-medium px-8 py-3 rounded-xl transition-all duration-200"
					>
						{button2.text}
					</a>
				</div>

				{/* Trust note */}
				<p className="text-white/30 text-xs mt-2">{trust}</p>
			</div>
		</div>
	);
}
