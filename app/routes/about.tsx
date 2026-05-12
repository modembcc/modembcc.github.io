import myPicture from "../assets/myPicture.jpg";

export default function About() {
  return (
    <div className="flex justify-between min-h-[calc(100vh-72px)] gap-12 w-full p-6">
      <div className="flex-1 animate-[reveal_0.8s_ease_forwards]">
        {/* Intro */}
        <h1 className="text-6xl mb-6 font-bold">Modem</h1>

        <p className="text-xl mb-3">
          <b>Full Name:</b> Thanakorn Pawirunsiri
        </p>

        <p className="text-xl mb-6">
          <b>Hobbies:</b> Playing games and programming
        </p>

        {/* Education */}
        <div className="mb-10">
          <p className="text-2xl font-semibold mb-3">Education</p>

          <ul className="list-disc pl-6 space-y-4">
            <li>
              <p className="font-medium text-lg">
                National University of Singapore
              </p>

              <p>B.S. in Computer Science | May 2026 (Expected)</p>

              <p>ASEAN Scholarship holder</p>
            </li>

            <li>
              <p className="font-medium text-lg">
                Kamnoetvidya Science Academy
              </p>

              <p>Highschool | April 2022</p>
            </li>
          </ul>
        </div>

        {/* Experience */}
        <div>
          <p className="text-2xl font-semibold mb-3">Experience</p>

          <ul className="list-disc pl-6 space-y-6">
            <li>
              <p className="font-medium text-lg">
                Nextlabs | Software Engineer Intern
              </p>

              <p className="text-gray-600 mb-1">Jan 2025 - Dec 2025</p>

              <p>
                Worked on Spring (Java) + Angular applications, cloud
                integrations, and SIEM testing with Datadog.
              </p>
            </li>

            <li>
              <p className="font-medium text-lg">
                Ascend Group | Data Scientist Intern
              </p>

              <p className="text-gray-600 mb-1">May 2024 - July 2024</p>

              <p>
                Built MLOps pipelines and predictive models using Databricks,
                Spark, and Python.
              </p>
            </li>

            <li>
              <p className="font-medium text-lg">
                Stelligence | Data Scientist Intern
              </p>

              <p className="text-gray-600 mb-1">June 2023 - July 2023</p>

              <p>
                Developed time series forecasting models for financial
                applications.
              </p>
            </li>

            <li>
              <p className="font-medium text-lg">
                Prospace | Web Developer Intern
              </p>

              <p className="text-gray-600 mb-1">April 2022 - June 2023</p>

              <p>Developed frontend systems using Firebase and Firestore.</p>
            </li>
          </ul>
        </div>
      </div>

      <img
        src={myPicture}
        alt="My picture"
        className="h-160 object-cover rounded-2xl"
      />
    </div>
  );
}
