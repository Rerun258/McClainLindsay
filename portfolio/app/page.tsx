import Image from "next/image";
import { Geist } from "next/font/google";
import Section from "./components/Section";
import Project from "./components/Project";
import Job from "./components/Job";
import SkillRow from "./components/SkillRow";
import Credential from "./components/Credential";
import Nav from "./components/Nav";
import Footer from "./components/Footer/Footer";
// test comment

const sans = Geist({ subsets: ["latin"] });

// Set in next.config.ts so the photo works under /McClainLindsay on GitHub Pages
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/* ---------- The page ---------- */

export default function Home() {
  return (
    <div className={`${sans.className} min-h-svh text-base leading-relaxed antialiased`}>
      <Nav />

      <main id="top" className="wrap">
        <div className="py-24 sm:py-36">
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tighter text-white sm:text-7xl">
              McClain Lindsay
              <span className="block text-muted">Software engineer</span>
            </h1>
            <Image
              src={`${basePath}/mcclainWeb.jpg`}
              alt="McClain Lindsay"
              width={224}
              height={224}
              priority
              className="h-36 w-36 shrink-0 rounded-full border-2 border-white/20 object-cover sm:h-44 sm:w-44"
            />
          </div>
          <p className="mt-8 max-w-xl text-lg">
            Software engineering graduate looking for application and full-stack development roles. Based in
            Washington and willing to relocate.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a className="btn btn-primary" href="mailto:mj.lindsay@live.com">Email me</a>
            <a className="btn btn-outline" href="https://github.com/Rerun258">GitHub</a>
            <a className="btn btn-outline"
              href={`${basePath}/McClain-Lindsay-Resume.pdf`}
              download
            >
              Download Resume
            </a>
            <a className="btn btn-outline" href="https://linkedin.com/in/mcclain-lindsay">LinkedIn</a>
          </div>
        </div>

        <Section id="about" title="About">
          <div className="grid gap-6 text-lg md:grid-cols-2 md:gap-10">
            <p>
              I earned my B.S. in Software Engineering from BYU–Idaho in July 2026. I work in C++, C# and
              Python, with a foundation in object-oriented design, data structures and Agile and DevOps
              practice.
            </p>
            <p>
              I designed, built and launched a React and Next.js application for a client business, and
              developed API-driven automation software for a pet grooming service. My other work has been
              safety-focused and deadline-driven, and has included training and leading others.
            </p>
          </div>
        </Section>



{/*----------------------------------------
Projects Section 
----------------------------------------*/}
        <Section id="projects" title="Projects">
          <ul className="grid gap-4 md:grid-cols-2">
            {/* ----------------------------------------
            Steaming Detail Project 
            ----------------------------------------*/}
            <Project
              featured
              name="Steaming Detail"
              meta="Live client site. React, Next.js App Router, Supabase, Vercel"
              href="https://steamingdetail.com"
              linkLabel="Visit steamingdetail.com"
              github="https://github.com/Rerun258/SteamingDetail"
              shortDescription="Website and online booking for a mobile interior-detailing business in Washington."
              longDescription={`Includes a before-and-after gallery.Migrated from AWS Amplify to Vercel and Supabase to reduce hosting costs. This project was built with React and Next.js using the App Router, and uses Supabase for database and authentication. The site is hosted on Vercel. The project includes a booking system that allows customers to schedule appointments online, and a gallery that showcases the business's work. The migration from AWS Amplify to Vercel and Supabase was done to reduce hosting costs and improve performance.`}
            >
              <li>Website and online booking for a mobile interior-detailing business in Washington.</li>
              <li>Includes a before-and-after gallery.</li>
              <li>Migrated from AWS Amplify to Vercel and Supabase to reduce hosting costs.</li>
            </Project>


            {/* ----------------------------------------
            Pet Grooming Service Platform 
            ----------------------------------------*/}
            <Project name="Pet grooming service platform" meta="Automation and API integration">
              <li>Software and automation workflows to streamline a pet grooming service.</li>
              <li>Built APIs and integrated booking, billing and notification services into one platform.</li>
            </Project>


            {/* ----------------------------------------
            Telemetry Packet Parser and Validation Engine 
            ----------------------------------------*/}
            <Project 
            name="Telemetry packet parser and validation engine" 
            meta="Personal project in progress. C++"
            github="https://github.com/Rerun258/telemetry-parser"
            >
              <li>Frame design so far: 0xEB90 sync word, 1-byte source ID and payloads up to 256 bytes.</li>
              <li>Currently building byte handling and the frame types.</li>
              <li>
                Planned: CRC-16 validation, a state-machine parser, anomaly detection, SQLite and JSON
                logging, and automated tests.
              </li>
            </Project>

            <Project name="Orbital simulator" 
            meta="Class project, BYU–Idaho CSE 235"
            github="https://github.com/Rerun258/Orbital-Simulator"
            >
              <li>An orbital simulation featuring the Dream Chaser spacecraft.</li>
            </Project>

            <Project name="This portfolio" 
            meta="Next.js, Tailwind CSS, GitHub Pages"
            github="https://github.com/Rerun258/McClainLindsay"
            >
              <li>The page you’re reading.</li>
            </Project>

            <Project 
            name="Pong²" 
            meta="Unfinished team prototype. Godot, GDScript"
            github="https://github.com/Rerun258/Pong-2"
            longDescription="It is a working prototype. However it was abandoned because the team made one cruioal mistake, we created the players using sprites not player objects. because of this the multiplayer functionality was not possible without refactoring in the last few weeks of the course"
            >
              <li>Multiplayer take on Pong for up to four players, with classic and arcade modes and power-up balls.</li>
              <li>Adjustable music, sound and timer settings. The team shared code through GitHub.</li>
              
            </Project>


            {/* ----------------------------------------
            Receipt Tracker
            ---------------------------------------- */}
            <Project
              
              name="Receipt Tracker"
              meta=".NET MAUI, C#. Google Gemini API, LiteDB, AWS S3 (in progress)"
              github="github.com/Rerun258/Receipt-Tracker"
            >
              <li>
                Mobile app that photographs receipts and uses Google Gemini to pull out the store, date, tax, total and
                line items as structured JSON.
              </li>
              <li>Resizes camera frames before upload to keep text recognition accurate while using less data.</li>
              <li>Custom prompt logic makes the AI check the line items against the printed total.</li>
              <li>Receipts are stored on the device in LiteDB and work offline.</li>
              <li>Amazon S3 cloud backup is in progress and not active yet.</li>
            </Project>

            
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="border-l border-white/15">
            <Job
              current
              role="Delivery driver and driver trainer"
              place="Rainier Rapids (Amazon), Burlington, WA"
              dates="Jan 2025 to present"
            >
              <li>Drive a Rivian electric delivery van, completing 120 to 200 stops per shift.</li>
              <li>Promoted to driver trainer. Coach new hires one-on-one on safety, route execution and delivery protocols.</li>
              <li>Recognized as Driver of the Month for safety and performance.</li>
              <li>Started this job while finishing my degree online.</li>
            </Job>

            <Job role="Warehouse picker" place="Walton Beverage, Ferndale, WA" dates="Nov 2021 to Dec 2024">
              <li>Picked and stacked soda, water, ice, CO2 and beer orders for trucks serving multiple counties.</li>
              <li>Completed a 92-case Walmart order of 24-packs in about 15 minutes.</li>
              <li>Supported about 5 route trucks (some taking 20+ pallets a day), 3 to 4 side-load trucks and 3 vending trucks.</li>
              <li>Returned during school breaks through a severe staffing shortage to help meet daily load deadlines.</li>
            </Job>

            <Job role="Package handler" place="FedEx, Rigby, ID" dates="Apr 2023 to Jul 2023">
              <li>Sorted and loaded packages safely and accurately in a time-sensitive hub.</li>
            </Job>

            <Job
              role="Full-time missionary"
              place="The Church of Jesus Christ of Latter-day Saints, Kansas Wichita Mission"
              dates="Oct 2019 to Oct 2021"
            >
              <li>Served in Topeka, East Wichita, Arkansas City, Winfield, Maize and Wellington.</li>
              <li>Taught and served residents using visuals and individually tailored lessons.</li>
              <li>Planned schedules, set goals and managed time in a two-person team.</li>
            </Job>

            <Job
              role="Outdoor Skills Director and camp staff"
              place="Fire Mountain Scout Camp, Mount Baker Council, near Mount Vernon, WA"
              dates="Summers 2016, 2017, 2019"
            >
              <li>2019: Led five staff, each teaching their own merit badges, at a camp serving 200 to 300 Scouts a week.</li>
              <li>2017: Taught four merit badge classes in Wilderness Survival and in Signs, Signals, and Codes.</li>
              <li>2016: Volunteered as Staff in Training.</li>
              <li>Sept 2019: Assistant Senior Patrol Leader for a week-long National Youth Leadership Training course.</li>
            </Job>
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-6">
            <SkillRow label="Languages" items={["C++", "C#", "Python", "HTML", "CSS"]} />
            <SkillRow
              label="Frameworks and platforms"
              items={["React", "Next.js", "Supabase", "Vercel", "AWS Amplify", ".NET MAUI", "Xamarin"]}
            />
            <SkillRow label="Tools" items={["Git", "GitHub", "Visual Studio", "Visual Studio Code"]} />
            <SkillRow
              label="Data structures"
              items={["Binary search trees", "Singly and doubly linked lists", "Custom algorithms"]}
            />
            <SkillRow
              label="Software design"
              items={["Object-oriented programming", "Design patterns", "API design", "Systems integration"]}
            />
            <SkillRow
              label="Process and quality"
              items={["Scrum", "Extreme Programming", "DevOps", "Development life cycle", "Quality assurance"]}
            />
          </dl>
        </Section>

        <Section id="education" title="Education and honors">
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            <Credential name="B.S. Software Engineering" detail="BYU–Idaho, Rexburg, ID. Jan 2022 to July 2026" />
            <Credential name="AWS Academy Graduate, Cloud Foundations" detail="Amazon Web Services, July 2026" />
            <Credential name="Software Design Certificate" detail="BYU–Idaho, December 2025" />
            <Credential name="Career Success Certificate" detail="BYU–Idaho Career Center, March 2026 (expires March 2031)" />
            <Credential name="Eagle Scout" detail="Boy Scouts of America" />
            <Credential name="Driver of the Month" detail="Rainier Rapids (Amazon)" />
          </ul>
        </Section>

        <Section id="hobbies" title="Stories">
          <div className="max-w-prose space-y-4">
            <p>
              I like working on cars and did it often in high school. I’ve replaced brakes on a 2013 Ford
              Taurus, 1997 Ford F-150, 2009 Honda Accord, 2009 Kia Sedona and 2009 Ford Escape.
            </p>
            <p>
              I once changed the spark plugs on that Escape in an O’Reilly parking lot in Smelterville,
              Idaho, on a drive from Rexburg to Ferndale.
            </p>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}