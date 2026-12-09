import Image from "next/image";
import { AmbientBackground } from "@/components/AmbientBackground";
import { PhotoFan } from "@/components/PhotoFan";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialIcons } from "@/components/SocialIcons";
import { StatusLine } from "@/components/StatusLine";

const projects = [
  {
    name: "Service Desk",
    role: "Independent Project · In Progress",
    href: "https://github.com/moosacodes/service-desk",
    image: "/projects/service-desk.svg",
    description:
      "A simulated university IT support environment focused on troubleshooting and incident resolution.",
  },
  {
    name: "Utility Network",
    role: "Independent Project · In Progress",
    href: "https://github.com/moosacodes/utility-network",
    image: "/projects/utility-network.svg",
    description:
      "A resilient multi-site network designed for a fictional electricity utility.",
  },
  {
    name: "Packetwatch",
    role: "Independent Project · In Progress",
    href: "https://github.com/moosacodes/packetwatch",
    image: "/projects/packetwatch.svg",
    description:
      "A lightweight network diagnostics and packet analysis tool.",
  },
  {
    name: "Substation",
    role: "Independent Project · In Progress",
    href: "https://github.com/moosacodes/substation",
    image: "/projects/substation.svg",
    description:
      "An isolated industrial control network and OT cybersecurity simulation.",
  },
] as const;

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Moosa Alam",
    url: "https://moosaalam.dev",
    image: "https://moosaalam.dev/moosa-profile.png",
    jobTitle: "Computer Science Student",
    description:
      "Computer science student developing practical skills in networking, IT infrastructure and cybersecurity.",
    email: "mailto:malam20@uoguelph.ca",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Guelph",
      url: "https://www.uoguelph.ca/",
    },
    sameAs: [
      "https://www.linkedin.com/in/moosa-alam/",
      "https://github.com/moosacodes",
      "https://x.com/moosacodes",
    ],
    knowsAbout: [
      "IT infrastructure",
      "Computer networking",
      "Cybersecurity",
      "Critical infrastructure security",
    ],
  };

  return (
    <main className="relative z-10 flex flex-col items-center scroll-smooth">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <AmbientBackground />
      <div className="relative w-full max-w-[900px] px-4">
        <div className="w-full max-w-[680px] pt-10 md:pt-20 lg:pt-32 rise-in">
          <div className="flex items-center gap-2">
            <div>
              <Image
                src="/moosa-profile.png"
                alt="Moosa Alam"
                width={96}
                height={96}
                priority
                className="h-20 w-20 md:h-24 md:w-24 rounded-lg object-cover block"
              />
            </div>
            <div className="flex flex-col justify-center flex-1">
              <h1 className="text-[32px] font-bold leading-none tracking-[-0.03em]">Moosa Alam</h1>
              <div className="mb-1 flex text-[15px] leading-5">
                <h3 className="flex row items-center">
                  <span className="text-lighttext3">CS Student · Networking &amp; Cybersecurity</span>
                </h3>
              </div>
              <p className="text-xs leading-5 text-lighttext2">University of Guelph · Class of 2029</p>
              <SocialIcons />
              <span className="mt-2 inline-flex items-center gap-2 text-xs text-lighttext2">
                <span className="availability-dot h-1.5 w-1.5 rounded-full bg-[#79cfc5]" />
                Open to work.
              </span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[680px] pt-8 rise-in" style={{ animationDelay: "120ms" }}>
          <div className="flex justify-between">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-neutral-200">NOW</h2>
          </div>

          <StatusLine
            prefix="Studying"
            name="Computer Science at the University of Guelph, with an Area of Emphasis in Cybersecurity"
          />
          <StatusLine
            prefix="Developing practical skills in"
            name="networking, IT infrastructure and network security"
          />
          <StatusLine
            prefix="Pursuing hands-on IT experience, focused long term on"
            name="critical infrastructure cybersecurity"
          />

          <div className="mt-7 flex justify-between">
            <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] text-neutral-200">PREVIOUSLY</h2>
          </div>

          <StatusLine
            prefix="Evaluated and debugged AI-generated code at"
            name="Outlier"
          />
          <StatusLine
            prefix="Served as Technical Lead at"
            name="The J Healthcare Initiative"
          />
          <StatusLine
            prefix="Earned"
            name="AWS Certified Cloud Practitioner"
          />
        </div>

      </div>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="w-full max-w-[900px] px-4 pt-16 rise-in"
        style={{ animationDelay: "240ms" }}
      >
        <div className="mx-auto mb-7 flex items-center">
          <div>
            <h2 id="projects-heading" className="text-[28px] font-semibold leading-8 tracking-[-0.025em] text-white/90">
              Projects
            </h2>
            <h2 className="mt-1 text-sm leading-5 text-lighttext2">
              Hands-on labs in progress as I develop practical technical skills.
            </h2>
          </div>
        </div>

        <div className="mx-auto">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="w-full max-w-[900px] px-4 pt-12 rise-in"
        style={{ animationDelay: "300ms" }}
      >
        <div className="mx-auto max-w-[680px] border-t border-white/10 pt-6">
          <h2 id="certifications-heading" className="text-xs font-semibold tracking-[0.14em] text-neutral-200">
            CERTIFICATIONS
          </h2>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
            <span className="font-medium text-neutral-100">AWS Certified Cloud Practitioner</span>
            <span className="text-lighttext2">Amazon Web Services · September 2026 – September 2029 · Certified</span>
          </div>
        </div>
      </section>

      <div className="relative w-full flex flex-col items-center">
        <div className="relative z-10 w-full flex flex-col items-center">
          <PhotoFan />

          <section className="w-full max-w-[900px] px-4 py-12">
            <div className="flex flex-col gap-3 text-lighttext3 md:text-sm text-xs text-left md:text-center md:items-center">
              <h2 className="text-[28px] font-semibold leading-8 tracking-[-0.025em] text-white/90">Let&apos;s connect.</h2>
              <p>Interested in IT support, networking and infrastructure opportunities.</p>
              <p>Milton, Ontario, Canada</p>
              <a
                href="mailto:malam20@uoguelph.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="group text-neutral-200 underline decoration-neutral-300 decoration-3 underline-offset-4 whitespace-nowrap self-start transition-colors hover:text-white md:self-center"
              >
                malam20@uoguelph.ca <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
