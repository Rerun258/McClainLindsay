import Image from "next/image";
import { Geist } from "next/font/google";
import Section from "./components/Section";
import Project from "./components/projects/Project";
import Job from "./components/Job";
import SkillRow from "./components/SkillRow";
import Credential from "./components/Credential";
import Nav from "./components/Nav";
import Footer from "./components/Footer/Footer";
import Story from "./components/Story/Story";
import ReadMore from "./components/ReadMore";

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
            <div className="inline-flex">
            <a
              className="btn btn-primary split-left "
              href={`${basePath}/McClain-Lindsay-Resume.pdf`}
              download
            >
              Download Resume
            </a>
            <a
              className="btn btn-primary split-right"
              href={`${basePath}/McClain-Lindsay-Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </div>
            <a className="btn btn-outline" href="mailto:mj.lindsay@live.com">Email me</a>
            <a className="btn btn-outline" href="https://github.com/Rerun258">GitHub</a>
            <a className="btn btn-outline" href="https://linkedin.com/in/mcclain-lindsay">LinkedIn</a>
          </div>
        </div>

        <Section id="about" title="About">
          <ReadMore
            more={
              <>
                <p>
                  I care about being someone a team can count on. I hold myself to being on time without
                  excuses, I help teammates who are falling behind once my own work is done, and I would
                  rather take initiative than wait. When a deadline is on the line, it doesn&apos;t matter whose
                  fault the delay is: late is still late. I try to stay adaptable, take things as they are, and
                  change the situation when I can.
                </p>
                <p>
                  Much of my character was shaped before I wrote any code. At Fire Mountain Scout Camp I went
                  from Staff in Training in 2016 to teaching merit badges in 2017 and leading five staff as
                  Outdoor Skills Director in 2019, at a camp serving 200 to 300 Scouts a week. I then served a
                  full-time mission in the Kansas Wichita Mission from 2019 to 2021, where I planned my own
                  schedule, set goals and worked closely with a companion in six different areas. After that
                  I worked at Walton Beverage, picking and stacking high-volume beverage orders and returning
                  during school breaks when the warehouse was short-staffed. Since January 2025 I have delivered
                  for Amazon through Rainier Rapids in a Rivian electric van, completing 120 to 200 stops a
                  shift. I was named Driver of the Month and promoted to driver trainer, where I coach new
                  hires on safety and route execution. I started that job while finishing my degree online.
                </p>
                <p>
                  In software, I like projects that solve real problems for real people. I served as Scrum
                  Master and Product Owner on a multi-semester team project for a pet grooming business,
                  connecting the app and its database to Square. I built and launched Steaming Detail, a
                  booking site, and moved it from AWS Amplify to Vercel and Supabase to cut hosting costs. I
                  built Receipt Tracker, an app that turns photos of receipts into structured data. My
                  strongest languages are C#, C++ and Python. React and Next.js are newer to me, and I am
                  still growing in them. My Pong&sup2; prototype taught me to settle a project&apos;s structure
                  before building features on top of it.
                </p>
                <p>
                  Away from the keyboard I love working on cars. I have replaced brakes on five vehicles, from
                  a 2013 Ford Taurus to a 1997 Ford F-150, and once changed spark plugs in an auto parts store
                  parking lot to get home safely over the Cascades. I enjoy doing things with my hands, and I
                  find the same satisfaction in a finished repair as in a finished feature.
                </p>
                <p>
                  I want to keep learning how software is designed from the first idea through to working
                  code, and how teams build it together. I also enjoy automating repetitive work. I am looking
                  for application and full-stack development roles, I am based in Washington, and I am willing
                  to relocate. If you are building a team that values reliability, curiosity and good people,
                  I would like to talk.
                </p>
              </>
            }
          >
            <p>
              I&apos;m a software engineer who takes real satisfaction in work done well, especially work that
              makes someone&apos;s life simpler. I earned my B.S. in Software Engineering from BYU&ndash;Idaho
              in July 2026, and I work mostly in C#, C++ and Python, with React and Next.js on the web.
            </p>
            <p>
              I&apos;m an Eagle Scout, and I try to live by the Scout Oath and Law as much as I can:
              trustworthy, helpful, loyal, and prepared. I want to be respectable, hardworking and
              adaptable, and I want the people I work with to be glad I&apos;m on their team.
            </p>
          </ReadMore>
        </Section>



{/*----------------------------------------
Projects Section
----------------------------------------*/}
        <Section id="projects" title="Projects">
          <ul className="grid gap-4 md:grid-cols-2">
            <Project
              featured
              name="Steaming Detail"
              meta="Live site"
              href="https://steamingdetail.com"
              linkLabel="Visit SteamingDetail.com"
              github="https://github.com/Rerun258/SteamingDetail"
              shortDescription="A website with online booking for a mobile interior-detailing business, built as my own portfolio project."
              longDescription={`I designed, built and launched this booking site as my own portfolio project for a mobile interior-detailing business. It's built with React and Next.js using the App Router, and uses Supabase for the database and authentication.

              Customers can book appointments online, and a before-and-after gallery shows off the detailing work. The site started on AWS Amplify. I later moved it to Vercel and Supabase to cut hosting costs.`}
              tech={["React", "Next.js", "Supabase", "Vercel"]}
              skills={["Full-stack", "Authentication", "Online booking", "Image gallery", "Hosting migration"]}
            />

            <Project
              name="Receipt Tracker"
              meta="Mobile app. .NET MAUI, C#"
              github="https://github.com/Rerun258/Receipt-Tracker"
              shortDescription="A mobile app that scans receipts with AI and saves them on your phone."
              longDescription={`Receipt Tracker photographs a receipt, resizes the camera frame so the text stays sharp while using less data, and sends it to Google Gemini. Gemini returns the store, date, tax, total and line items as structured JSON.

              A custom prompt makes the AI check the line items against the printed total to improve accuracy. Receipts are saved on the device with LiteDB, so the app works offline. Backup to Amazon S3 is in progress and isn't active yet.`}
              tech={[".NET MAUI", "C#", "Gemini 2.5 Flash", "LiteDB", "AWS S3 (in progress)"]}
              skills={["Prompt engineering", "Camera capture", "Offline storage", "MAUI Shell"]}
            />

            <Project
              name="Spaws Grooming App"
              meta="Class project for a real client, multi-semester. .NET MAUI"
              shortDescription="A pet grooming business app that connects booking, billing and notifications, with a focus on its Square and Supabase integration."
              longDescription={`I developed software and automation workflows to streamline day-to-day operations for a pet grooming business, a real client. I served as Scrum Master and Product Owner/Project Manager on the team. My work centered on connecting the app and its Supabase database to Square, so that booking, billing and notification services worked together in one platform.

              This was meant to be a multi-semester project, handed from one class to the next so that several classes would each work on it. I built my part in .NET MAUI. Looking back, I would build it in React instead.`}
              tech={[".NET MAUI", "C#", "Supabase", "Square"]}
              skills={["API integration", "Payments", "Systems integration", "Workflow automation"]}
            />
            

            <Project
              name="Orbital simulator"
              meta="Class project, BYU–Idaho CSE 235"
              github="https://github.com/Rerun258/Orbital-Simulator"
              video="https://www.youtube.com/watch?v=3H13_XZkjQA"
              shortDescription="An orbital simulator for the Dream Chaser spacecraft, built for a BYU–Idaho course."
              longDescription="The instructor gave us part of the project, but not the code itself. We reused physics code from previous projects (angular motion, acceleration, vectors) and wrote the code for each satellite ourselves. The base Satellite class was designed around inheritance and polymorphism. The project was built in C++ using Visual Studio."
              tech={[ "Physics", "C++", "Visual Studio"]}
              skills={["C++","Unit testing", "OOP"]}
            />

            <Project
              name="Pong²"
              meta="Unfinished team prototype. Godot, GDScript"
              github="https://github.com/Rerun258/Pong-2"
              shortDescription="A Godot team prototype of a four-player Pong with classic and arcade modes. Unfinished."
              longDescription={`Our team built a Pong game in Godot with classic and arcade modes, power-up balls, and adjustable music, sound and timer settings. We planned for up to four players and shared the code through GitHub.

              The prototype works, but we stopped development because of one key mistake: we built the players as sprites instead of player objects. Multiplayer couldn't work without refactoring, and by the time we found out only a few weeks were left in the course. The lesson I took from it is to settle a game's core structure before building features on top of it.`}
              tech={["Godot", "GDScript", "GitHub"]}
              skills={["Team Git workflow", "Game design", "Object structure"]}
            />

            <Project
              
              name="This portfolio"
              meta="Next.js, Tailwind CSS, GitHub Pages"
              href="https://mcclainlindsay.com"
              linkLabel="Visit mcclainlindsay.com"
              github="https://github.com/Rerun258/McClainLindsay"
              shortDescription="The site you're reading, built with Next.js and Tailwind CSS and hosted on GitHub Pages."
              longDescription="I built this portfolio as a statically exported Next.js site styled with Tailwind CSS. The content is split into reusable React components, and a GitHub Actions workflow builds and publishes the site to GitHub Pages whenever I push changes."
              tech={["Next.js", "React", "TypeScript", "Tailwind CSS", "GitHub Actions"]}
              skills={["Static export", "Reusable components", "Responsive layout", "CI/CD"]}
            />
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
              <li><b className="text-white">Recognized as Driver of the Month for safety and performance.</b></li>
              <li>Started this job while finishing my degree online.</li>
            </Job>

            <Job role="Warehouse picker" place="Walton Beverage, Ferndale, WA" dates="Nov 2021 to Dec 2024">
              <li>Picked and stacked soda, water, ice, CO2 and beer orders for trucks serving multiple counties.</li>
              <li>Completed a 96-case Walmart order of 24-packs in about 15 minutes.</li>
              <li>Supported about 5-7 route trucks (some taking 20+ pallets a day), 3 to 4 side-load trucks and 3 vending trucks.</li>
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
            <SkillRow label="Languages" items={["C++", "C#", "Python", "TypeScript", "HTML", "CSS"]} />
            <SkillRow
              label="Frameworks and platforms"
              items={["React", "Next.js", "Supabase", "Vercel", "AWS", ".NET MAUI", "Xamarin"]}
            />
            <SkillRow label="Tools" items={["Git", "GitHub", "GitHub Actions", "Visual Studio", "Visual Studio Code"]} />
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

        <Section id="hobbies" title="Experiences and Hobbies" >
          <div>
            <Story
              name="Smelterville, Idaho"
              shortDescription="Stuck in Smelterville with engine trouble. I needed to do engine work before going over the Cascade mountains to get home."
              longDescription={`On my way back from school I had just gotten fuel and saw my check engine light was on. Knowing I had a drive over the Cascade mountains, I decided to check the light before continuing. I'm glad I did: I had a cylinder misfire code.

              Knowing that if my engine got worse with misfiring I could break down on the pass, I decided to be preemptive about it and found the closest O'Reilly Auto Parts. After waiting 4 hours just to touch the engine, I changed the spark plugs right there in the O'Reilly parking lot.

              My ability to adapt to unexpected situations has been a valuable skill. I take things as they are and try to change the situation if needed or possible.`}
            />

            
            <Story
              name="Taking Initiative When a Teammate Went Silent"
              shortDescription="In a two-person online class project, my teammate became unreachable for a week, so I completed his portion to keep us on schedule."
              longDescription="Our two-person team met weekly for an online class. One week my teammate stopped responding, and I didn't know why. We still had a deliverable due that week.

              Rather than wait, I took on his portion of the work in addition to mine, so we would not be late or have everything pile up at the end of the week. When I later learned he had been dealing with a personal emergency, I was glad I had acted instead of waiting.

              I learned to take initiative and stay proactive in team settings. When a deadline is on the line, it doesn't matter whose fault the delay is: late is still late. Even when a task is someone else's responsibility, I can keep the project moving. You never know what a teammate is going through, and helping out is always worth it."
            />

            <Story
              name="Pong²: Planning Before Building"
              shortDescription="Our team built Pong²'s features before planning its structure. When we later tried to add multiplayer across devices, we had to scale the project back."
              longDescription="Pong² was a team project built in Godot. We built the players as sprites that responded to local controller input, not as true player objects, without planning the game's overall structure first.

              When we tried to add multiplayer across multiple devices, it didn't work. Our objects weren't true player objects, so a button press on one device never reached the correct player.

              Fixing this required a major refactor of the whole codebase, and only a couple of weeks were left in the semester. We decided to keep the game on a single computer, which was the realistic choice for our deadline. It is still a fun game to play.

              The lesson I took away: plan the architecture before building features, especially for something like multiplayer that touches the whole design. A little upfront planning would have saved us a major rewrite. For my first project in Godot, it was a great learning experience."
            />
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}