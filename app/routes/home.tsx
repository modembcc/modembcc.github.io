import type { Route } from "./+types/home";
import "../styles/resume.css";
import myPicture from "../assets/myPicture.jpg";

export const links: Route.LinksFunction = () => [
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;800&family=Public+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
];

type Job = {
  when: string;
  company: string;
  role: string;
  bullets: string[];
  stack?: string[];
  ruler: string;
};

const jobs: Job[] = [
  {
    when: "Jan 2025 – Dec 2025",
    company: "Nextlabs",
    role: "Software Engineer Intern",
    bullets: [
      "Worked on Spring (Java) + Angular applications, cloud integrations, and SIEM testing with Datadog.",
    ],
    stack: ["Spring (Java)", "Angular", "Datadog"],
    ruler: "4 / 5",
  },
  {
    when: "May 2024 – Jul 2024",
    company: "Ascend Group",
    role: "Data Scientist Intern",
    bullets: [
      "Built MLOps pipelines and predictive models using Databricks, Spark, and Python.",
    ],
    stack: ["Databricks", "Spark", "Python"],
    ruler: "3 / 4",
  },
  {
    when: "Jun 2023 – Jul 2023",
    company: "Stelligence",
    role: "Data Scientist Intern",
    bullets: [
      "Developed time series forecasting models for financial applications.",
    ],
    ruler: "2 / 3",
  },
  {
    when: "Apr 2022 – Jun 2023",
    company: "Prospace",
    role: "Web Developer Intern",
    bullets: ["Developed frontend systems using Firebase and Firestore."],
    stack: ["Firebase", "Firestore"],
    ruler: "1 / 3",
  },
];

const projects = [
  {
    title: "Project Nudge",
    when: "AI Classroom Hackathon 2023",
    description:
      "An AI-powered learning platform that generates personalized educational content using GPT APIs and Azure AI.",
    href: "https://github.com/PyromancerBoom/ai-hack-nudge",
  },
  {
    title: "Esports Integrity Tracker",
    when: "GitHub project",
    description:
      "Esports match tracker with prediction market odds and integrity anomaly detection.",
    href: "https://github.com/modembcc/esports-integrity-tracker",
  },
  {
    title: "Kamiina Lookup",
    when: "GitHub project",
    description:
      "Terminal app that looks up real-world alcohol referenced per episode of a drinking-culture anime — names, ABV, brand, and where to buy.",
    href: "https://github.com/modembcc/kamiina-lookup",
  },
  {
    title: "Customized Digital Store",
    when: "GitHub project",
    description:
      "A customizable e-commerce platform with admin dashboard, built test-first from business requirements (BDD/ATDD).",
    href: "https://github.com/modembcc/customized-digital-store",
  },
];

export default function Home() {
  return (
    <div className="resume animate-[reveal_0.8s_ease_forwards]">
      <div className="wrap">
        <div className="meta">
          <span>Résumé — updated July 2026</span>
          <span>Singapore</span>
        </div>

        <header className="masthead">
          <h1 className="name">
            <span>Thanakorn</span>
            <span className="b">Pawirunsiri</span>
          </h1>

          <div className="tagline">
            <p className="role">
              Software Engineer — full-stack, cloud &amp; data
            </p>
            <p className="sub">
              B.S. Computer Science candidate at NUS (May 2026, expected). Spent
              internships across cloud/SIEM tooling, MLOps pipelines, and
              e-commerce frontends. Goes by Modem.
            </p>
          </div>
        </header>

        <div className="shell">
          <aside className="rail">
            <figure className="portrait">
              <img src={myPicture} alt="Thanakorn Pawirunsiri" />
            </figure>

            <section className="sec">
              <h2>Contact</h2>
              <dl className="kv">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:modem.pawirun@gmail.com">
                    modem.pawirun@gmail.com
                  </a>
                </dd>
                <dt>GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/modembcc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/modembcc
                  </a>
                </dd>
                <dt>Based in</dt>
                <dd>Singapore</dd>
              </dl>
            </section>

            <section className="sec">
              <h2>Skills</h2>
              <ul className="taglist">
                <li className="key">Full-stack development</li>
                <li className="key">MLOps pipelines</li>
                <li>Cloud integrations</li>
                <li>Time series forecasting</li>
                <li>SIEM / observability</li>
                <li>Frontend development</li>
              </ul>
            </section>

            <section className="sec">
              <h2>Tools</h2>
              <ul className="taglist">
                <li>Java / Spring</li>
                <li>Angular</li>
                <li>React</li>
                <li>TypeScript</li>
                <li>Python</li>
                <li>Databricks</li>
                <li>Spark</li>
                <li>Firebase</li>
                <li>Datadog</li>
                <li>Git</li>
              </ul>
            </section>

            <section className="sec">
              <h2>Interests</h2>
              <p
                style={{ margin: 0, fontSize: "13.5px", color: "var(--grey)" }}
              >
                Playing games and programming.
              </p>
            </section>
          </aside>

          <div className="body">
            <section className="sec">
              <h2>Profile</h2>
              <p className="profile">
                I build across the stack — from Spring/Angular systems to{" "}
                <b>MLOps pipelines</b> — and I&apos;m finishing my B.S. in
                Computer Science at NUS. Most recently I worked on cloud
                integrations and SIEM tooling at Nextlabs, and before that built
                forecasting models and e-commerce systems as a data science and
                web development intern.
              </p>
            </section>

            <section className="sec">
              <h2>
                Experience <em>2022 — 2025</em>
              </h2>

              <div
                className="ruler"
                aria-hidden="true"
                style={{ ["--ruler-cols" as string]: 5 }}
              >
                <div className="ticks">
                  <span>2022</span>
                  <span>2023</span>
                  <span>2024</span>
                  <span>2025</span>
                  <span>2026</span>
                </div>
                <div className="bars">
                  {jobs.map((job) => (
                    <div
                      key={job.company}
                      className="bar"
                      style={{ gridColumn: job.ruler }}
                    />
                  ))}
                </div>
              </div>

              {jobs.map((job) => (
                <article className="job" key={job.company}>
                  <header>
                    <div className="when">{job.when}</div>
                    <div className="where">{job.company}</div>
                  </header>
                  <div>
                    <h3>{job.role}</h3>
                    <ul>
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    {job.stack && (
                      <p className="stackline">{job.stack.join(" · ")}</p>
                    )}
                  </div>
                </article>
              ))}
            </section>

            <section className="sec">
              <h2>Selected projects</h2>
              <div className="duo">
                <div>
                  {projects.slice(0, 2).map((project) => (
                    <div className="item" key={project.title}>
                      <h3>
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      </h3>
                      <div className="when">{project.when}</div>
                      <p>{project.description}</p>
                    </div>
                  ))}
                </div>
                <div>
                  {projects.slice(2).map((project) => (
                    <div className="item" key={project.title}>
                      <h3>
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      </h3>
                      <div className="when">{project.when}</div>
                      <p>{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="sec">
              <h2>Education</h2>
              <ul className="rows">
                <li>
                  <span className="when">May 2026</span>
                  <span>
                    <b>B.S. in Computer Science</b> — National University of
                    Singapore. <br />
                    <em>ASEAN Scholarship holder.</em>
                  </span>
                </li>
                <li>
                  <span className="when">April 2022</span>
                  <span>
                    <b>Highschool</b> — Kamnoetvidya Science Academy.
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <footer className="foot">
          <span>Thanakorn Pawirunsiri — Software Engineer</span>
          <span>
            <a
              href="https://github.com/modembcc"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a href="mailto:modem.pawirun@gmail.com">modem.pawirun@gmail.com</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
