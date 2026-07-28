// app/routes/project.tsx
import { useRef, useState } from "react";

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
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const scroll = (direction: 1 | -1) => {
    scrollToIndex(
      Math.min(Math.max(index + direction, 0), projects.length - 1),
    );
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <div className="min-h-[calc(100vh-72px)] p-6 animate-[reveal_0.8s_ease_forwards] flex flex-col items-center">
      <h1 className="text-5xl font-bold mb-10 text-center">Projects</h1>

      <div className="relative w-full max-w-3xl px-12 sm:px-16">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth w-full scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex-none w-full snap-center px-1"
            >
              <div className="border rounded-2xl p-10 shadow-sm min-h-104 flex flex-col">
                <h2 className="text-4xl font-semibold mb-3">{project.title}</h2>

                <p className="text-gray-600 mb-6 text-lg">{project.subtitle}</p>

                <p className="mb-6 leading-relaxed text-lg">
                  {project.description}
                </p>

                {project.highlights && (
                  <ul className="list-disc pl-6 space-y-2 mb-6 text-lg">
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
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous project"
          onClick={() => scroll(-1)}
          disabled={index === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
        >
          ←
        </button>

        <button
          type="button"
          aria-label="Next project"
          onClick={() => scroll(1)}
          disabled={index === projects.length - 1}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed"
        >
          →
        </button>
      </div>

      <div className="flex gap-2 mt-6">
        {projects.map((project, i) => (
          <button
            key={project.title}
            type="button"
            aria-label={`Go to ${project.title}`}
            onClick={() => scrollToIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-gray-800" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
