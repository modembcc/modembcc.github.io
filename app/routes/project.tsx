// app/routes/project.tsx

type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  href: string;
};

const projects: Project[] = [
  {
    title: "Project Nudge",
    subtitle: "AI Classroom Hackathon 2023",
    description:
      "An AI-powered learning platform that generates personalized educational content using GPT APIs and Azure AI.",
    highlights: [
      "Integrated GPT API and Azure AI for automated question generation",
      "Developed personalized learning recommendations",
      "Improved AI response quality through prompt engineering",
    ],
    href: "https://github.com/PyromancerBoom/ai-hack-nudge",
  },
  {
    title: "Esports Integrity Tracker",
    subtitle: "C# · ASP.NET, PostgreSQL, React",
    description:
      "Esports match tracker with prediction market odds and integrity anomaly detection.",
    href: "https://github.com/modembcc/esports-integrity-tracker",
  },
  {
    title: "Kamiina Lookup",
    subtitle: "Go",
    description:
      "Terminal app that looks up real-world alcohol referenced per episode of Botan Kamiina Fully Blossoms When Drunk — names, ABV, brand, and where to buy in Japan/Singapore.",
    href: "https://github.com/modembcc/kamiina-lookup",
  },
  {
    title: "Customized Digital Store",
    subtitle: "JavaScript",
    description:
      "A customizable e-commerce platform with admin dashboard, built test-first from business requirements (BDD/ATDD).",
    href: "https://github.com/modembcc/customized-digital-store",
  },
];

export default function Project() {
  return (
    <div className="min-h-[calc(100vh-72px)] p-6 animate-[reveal_0.8s_ease_forwards]">
      <h1 className="text-5xl font-bold mb-10">Projects</h1>

      <div className="grid gap-6 md:grid-cols-2 max-w-5xl">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border rounded-2xl p-6 shadow-sm flex flex-col"
          >
            <h2 className="text-3xl font-semibold mb-2">{project.title}</h2>

            <p className="text-gray-600 mb-4">{project.subtitle}</p>

            <p className="mb-4 leading-relaxed">{project.description}</p>

            {project.highlights && (
              <ul className="list-disc pl-6 space-y-2 mb-6">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}

            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-auto self-start px-5 py-2 rounded-xl border hover:bg-gray-100 transition"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
