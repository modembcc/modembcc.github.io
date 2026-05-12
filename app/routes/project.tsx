// app/routes/project.tsx

export default function Project() {
  return (
    <div className="min-h-[calc(100vh-72px)] p-6 animate-[reveal_0.8s_ease_forwards]">
      <h1 className="text-5xl font-bold mb-10">Projects</h1>

      <div className="border rounded-2xl p-6 shadow-sm max-w-3xl">
        <h2 className="text-3xl font-semibold mb-2">Project Nudge</h2>

        <p className="text-gray-600 mb-4">AI Classroom Hackathon 2023</p>

        <p className="mb-4 leading-relaxed">
          An AI-powered learning platform that generates personalized
          educational content using GPT APIs and Azure AI.
        </p>

        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>
            Integrated GPT API and Azure AI for automated question generation
          </li>

          <li>Developed personalized learning recommendations</li>

          <li>Improved AI response quality through prompt engineering</li>
        </ul>

        <a
          href="https://github.com/PyromancerBoom/ai-hack-nudge"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2 rounded-xl border hover:bg-gray-100 transition"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
