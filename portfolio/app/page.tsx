import Image from "next/image";
import { Geist } from "next/font/google";

const sans = Geist({ subsets: ["latin"] });

// ---------- Edit your text here ----------

const profile = {
  name: "McClain Lindsay",
  intro:
    "Software engineering graduate looking for application and full-stack development roles. Based in Washington and willing to relocate.",
  email: "mj.lindsay@live.com",
  github: "https://github.com/Rerun258",
  linkedin: "https://linkedin.com/in/mcclain-lindsay",
};

const about = [
  "I earned my B.S. in Software Engineering from BYU–Idaho in July 2026. I work in C++, C# and Python, with a foundation in object-oriented design, data structures and Agile and DevOps practice.",
  "I designed, built and launched a React and Next.js application for a client business, and developed API-driven automation software for a pet grooming service. My other work has been safety-focused and deadline-driven, and has included training and leading others.",
];

type Project = { name: string; meta: string; points: string[]; link?: { label: string; href: string } };

const projects: Project[] = [
  {
    name: "Steaming Detail",
    meta: "Live client site. React, Next.js App Router, Supabase, Vercel",
    points: [
      "Website and online booking for a mobile interior-detailing business in Washington.",
      "Includes a before-and-after gallery.",
      "Migrated from AWS Amplify to Vercel and Supabase to reduce hosting costs.",
    ],
    link: { label: "Visit steamingdetail.com", href: "https://steamingdetail.com" },
  },
  {
    name: "Pet grooming service platform",
    meta: "Automation and API integration",
    points: [
      "Software and automation workflows to streamline a pet grooming service.",
      "Built APIs and integrated booking, billing and notification services into one platform.",
    ],
  },
  {
    name: "Telemetry packet parser and validation engine",
    meta: "Personal project in progress. C++",
    points: [
      "Frame design so far: 0xEB90 sync word, 1-byte source ID and payloads up to 256 bytes.",
      "Currently building byte handling and the frame types.",
      "Planned: CRC-16 validation, a state-machine parser, anomaly detection, SQLite and JSON logging, and automated tests.",
    ],
  },
  {
    name: "Orbital simulator",
    meta: "Class project, BYU–Idaho CSE 235",
    points: ["An orbital simulation featuring the Dream Chaser spacecraft."],
  },
  {
    name: "Pong²",
    meta: "Unfinished team prototype. Godot, GDScript",
    points: [
      "Multiplayer take on Pong for up to four players, with classic and arcade modes and power-up balls.",
      "Adjustable music, sound and timer settings. The team shared code through GitHub.",
    ],
  },
  {
    name: "This portfolio",
    meta: "Next.js, Tailwind CSS, GitHub Pages",
    points: ["The page you’re reading."],
  },
];

const experience = [
  {
    role: "Delivery driver and driver trainer",
    place: "Rainier Rapids (Amazon), Burlington, WA",
    dates: "Jan 2025 to present",
    points: [
      "Drive a Rivian electric delivery van, completing 120 to 200 stops per shift.",
      "Promoted to driver trainer. Coach new hires one-on-one on safety, route execution and delivery protocols.",
      "Recognized as Driver of the Month for safety and performance.",
      "Started this job while finishing my degree online.",
    ],
  },
  {
    role: "Warehouse picker",
    place: "Walton Beverage, Ferndale, WA",
    dates: "Nov 2021 to Dec 2024",
    points: [
      "Picked and stacked soda, water, ice, CO2 and beer orders for trucks serving multiple counties.",
      "Completed a 92-case Walmart order of 24-packs in about 15 minutes.",
      "Supported about 5 route trucks (some taking 20+ pallets a day), 3 to 4 side-load trucks and 3 vending trucks.",
      "Returned during school breaks through a severe staffing shortage to help meet daily load deadlines.",
    ],
  },
  {
    role: "Package handler",
    place: "FedEx, Rigby, ID",
    dates: "Apr 2023 to Jul 2023",
    points: ["Sorted and loaded packages safely and accurately in a time-sensitive hub."],
  },
  {
    role: "Full-time missionary",
    place: "The Church of Jesus Christ of Latter-day Saints, Kansas Wichita Mission",
    dates: "Oct 2019 to Oct 2021",
    points: [
      "Served in Topeka, East Wichita, Arkansas City, Winfield, Maize and Wellington.",
      "Taught and served residents using visuals and individually tailored lessons.",
      "Planned schedules, set goals and managed time in a two-person team.",
    ],
  },
  {
    role: "Outdoor Skills Director and camp staff",
    place: "Fire Mountain Scout Camp, Mount Baker Council, near Mount Vernon, WA",
    dates: "Summers 2016, 2017, 2019",
    points: [
      "2019: Led five staff, each teaching their own merit badges, at a camp serving 200 to 300 Scouts a week.",
      "2017: Taught four merit badge classes in Wilderness Survival and in Signs, Signals, and Codes.",
      "2016: Volunteered as Staff in Training.",
      "Sept 2019: Assistant Senior Patrol Leader for a week-long National Youth Leadership Training course.",
    ],
  },
];

const skills = [
  { group: "Languages", items: "C++, C#, Python, HTML, CSS" },
  { group: "Frameworks and platforms", items: "React, Next.js, Supabase, Vercel, AWS Amplify, .NET MAUI, Xamarin" },
  { group: "Tools", items: "Git, GitHub, Visual Studio, Visual Studio Code" },
  { group: "Data structures", items: "Binary search trees, singly and doubly linked lists, custom algorithms" },
  { group: "Software design", items: "Object-oriented programming, design patterns, API design, systems integration" },
  { group: "Process and quality", items: "Scrum, Extreme Programming, DevOps, development life cycle, quality assurance" },
];

const education = [
  { name: "B.S. Software Engineering", detail: "BYU–Idaho, Rexburg, ID. Jan 2022 to July 2026" },
  { name: "AWS Academy Graduate, Cloud Foundations", detail: "Amazon Web Services, July 2026" },
  { name: "Software Design Certificate", detail: "BYU–Idaho, December 2025" },
  { name: "Career Success Certificate", detail: "BYU–Idaho Career Center, March 2026 (expires March 2031)" },
  { name: "Eagle Scout", detail: "Boy Scouts of America" },
  { name: "Driver of the Month", detail: "Rainier Rapids (Amazon)" },
];

const offTheClock = [
  "I like working on cars and did it often in high school. I’ve replaced brakes on a 2013 Ford Taurus, 1997 Ford F-150, 2009 Honda Accord, 2009 Kia Sedona and 2009 Ford Escape.",
  "I once changed the spark plugs on that Escape in an O’Reilly parking lot in Smelterville, Idaho, on a drive from Rexburg to Ferndale.",
];

// ---------- Layout ----------

const wrap = "mx-auto max-w-5xl px-6";
const accent = "text-[#7cc4ff]";
const muted = "text-[#94a3b8]";
const panel = "rounded-2xl border border-white/10 bg-white/[0.03]";
const textLink = "underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-[#7cc4ff]";
const bullets = "list-disc space-y-1.5 pl-5 marker:text-[#475569]";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-white/10 py-16 sm:scroll-mt-16 sm:py-20">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className={`${sans.className} min-h-svh bg-[#0a0f1a] text-base leading-relaxed text-[#cbd5e1] antialiased`}>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0a0f1a]/80 backdrop-blur">
        <div className={`${wrap} flex flex-col gap-2 py-4 text-sm sm:flex-row sm:items-center sm:justify-between`}>
          <a href="#top" className="font-semibold text-white">{profile.name}</a>
          <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1">
            {["About", "Projects", "Experience", "Skills", "Education", "Contact"].map((item) => (
              <a key={item} className="hover:text-white" href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className={wrap}>
        <div className="py-24 sm:py-36">
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tighter text-white sm:text-7xl">
              {profile.name}
              <span className={`block ${muted}`}>Software engineer</span>
            </h1>
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/mcclainWeb.jpg`}
              alt="McClain Lindsay"
              width={224}
              height={224}
              priority
              className="h-36 w-36 shrink-0 rounded-full border-2 border-white/20 object-cover sm:h-44 sm:w-44"
            />
          </div>
          <p className="mt-8 max-w-xl text-lg">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a className="rounded-full bg-[#7cc4ff] px-6 py-3 font-semibold text-[#0a0f1a] hover:bg-white" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="rounded-full border border-white/20 px-6 py-3 hover:border-white/60 hover:text-white" href={profile.github}>GitHub</a>
            <a className="rounded-full border border-white/20 px-6 py-3 hover:border-white/60 hover:text-white" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>

        <Section id="about" title="About">
          <div className="grid gap-6 text-lg md:grid-cols-2 md:gap-10">
            {about.map((text) => <p key={text}>{text}</p>)}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="grid gap-4 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.name} className={`${panel} flex flex-col p-6 sm:p-8 ${i === 0 || i === projects.length - 1 ? "md:col-span-2" : ""}`}>
                <h3 className={`font-semibold leading-snug tracking-tight text-white ${i === 0 ? "text-3xl" : "text-xl"}`}>{p.name}</h3>
                <p className={`mt-1 text-sm ${accent}`}>{p.meta}</p>
                <ul className={`mt-4 ${bullets}`}>
                  {p.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                {p.link && (
                  <p className="mt-6">
                    <a className={`font-medium text-white ${textLink}`} href={p.link.href}>{p.link.label}</a>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="border-l border-white/15">
            {experience.map((job, i) => (
              <li key={job.role} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
                <span aria-hidden className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-[#7cc4ff]" : "bg-[#475569]"}`} />
                <p className={`text-sm ${muted}`}>{job.dates}</p>
                <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                <p className={muted}>{job.place}</p>
                {/* The current job starts open; older ones expand on click */}
                <details className="mt-3" open={i === 0}>
                  <summary className={`cursor-pointer text-sm ${accent}`}>Details</summary>
                  <ul className={`mt-3 max-w-prose ${bullets}`}>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-6">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-3 md:grid-cols-[14rem_1fr]">
                <dt className="font-medium text-white">{s.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {s.items.split(", ").map((item) => (
                    <span key={item} className="inline-block first-letter:uppercase rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-sm">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education and honors">
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {education.map((e) => (
              <li key={e.name}>
                <p className="font-medium text-white">{e.name}</p>
                <p className={`text-sm ${muted}`}>{e.detail}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="cars" title="Off the clock">
          <div className="max-w-prose space-y-4">
            {offTheClock.map((text) => <p key={text}>{text}</p>)}
          </div>
        </Section>
      </main>

      <footer id="contact" className="border-t border-white/10">
        <div className={`${wrap} py-20`}>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Get in touch</h2>
          <p className="mt-4">
            <a className={`break-all text-xl ${textLink}`} href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}