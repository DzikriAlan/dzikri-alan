import Image from "next/image";

import { landingSkills } from "../static/landingData";

export default function LandingMarquee() {
  return (
    <div className="overflow-hidden border-y border-surface-border py-6">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-14 pr-14">
            {landingSkills.map((skill) => (
              <li key={skill.label} className="flex items-center gap-3 whitespace-nowrap text-2xl text-neutral-200">
                <span className="relative size-7">
                  <Image src={skill.icon} alt="" fill className="object-contain" />
                </span>
                {skill.label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
