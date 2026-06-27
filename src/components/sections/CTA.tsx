import { Link } from "react-router";
import Button from "../common/Button";

interface CTABannerProps {
  eyebrow?: string;
  button1?: { text: string; link: string };
  button2?: { text: string; link: string };
  heading?: string;
  subtext?: string;
  trust?: string;
}

export default function CTABanner({
  eyebrow = "Ready to get started?",
  button1 = { text: "Schedule a Free Consultation", link: "/contact" },
  button2 = { text: "View Case Studies", link: "/results" },
  heading = `Stop Leaving Revenue \n on the Table`,
  subtext = "Join 200+ healthcare practitioners that trust CyberTrack to maximize reimbursements, reduce denials, and keep cash flow healthy.",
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
        <span className="text-secondary text-sm font-medium uppercase tracking-widest whitespace-pre-line">
          {eyebrow}
        </span>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-text leading-tight text-wrap whitespace-pre-line">
          {heading}
        </h2>

        {/* Subtext */}
        <p className="text-text/50 text-lg max-w-xl leading-relaxed whitespace-pre-line">
          {subtext}
        </p>


        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Link to={button1.link}>
            <Button
              variant={"primary"}
              className="group text-text font-semibold px-8 py-3 flex gap-2"
            >
              {button1.text}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Button>
          </Link>
          <Link to={button2.link}>
            <Button
              variant={"outline"}
              className="font-medium px-8 py-3 rounded-xl"
            >
              {button2.text}
            </Button>
          </Link>
        </div>

        {/* Trust note */}
        <p className="text-text/30 text-xs mt-2">{trust}</p>
      </div>
    </div>
  );
}
