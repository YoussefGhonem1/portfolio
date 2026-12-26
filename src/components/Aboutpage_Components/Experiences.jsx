const experiences = [
  {
    role: "Freelance Flutter Developer",
    company: "Self-Employed",
    date: "Oct 2025 – Present",
    points: [
      "Build and publish Flutter apps end to end, including Mkanak (property rental) and Cipher (party games) on Google Play.",
      "Maintained the Alnoor Food delivery app: fixed bugs, improved the UI, and released it on Google Play and the App Store.",
      "Integrated RESTful APIs with PHP and Laravel backends, plus Firebase services and Paymob payments.",
      "Developed a custom Android automation tool using Flutter, Firebase and Android Accessibility Services."
    ]
  },
  {
    role: "Part-time Programming Instructor",
    company: "iSchool",
    date: "Jul 2026 – Present",
    points: [
      "Teach programming fundamentals, OOP and problem-solving strategies to students."
    ]
  },
  {
    role: "Part-time Programming Instructor",
    company: "EYouth",
    date: "Jun 2026 – Present",
    points: [
      "Lead interactive programming sessions and manage them to meet their learning objectives."
    ]
  },
  {
    role: "Flutter Developer Intern",
    company: "Link Development",
    date: "Jul 2025 – Aug 2025",
    points: [
      "Built a cross-platform e-commerce app with Flutter, Riverpod and Firebase (Authentication, Firestore, Storage) in an Agile environment.",
      "Applied Clean Architecture and structured state management to keep the codebase maintainable."
    ]
  }
];

export default function Experience() {
  return (
    <div className="relative border-l-2 border-gray-700 ml-6">
      {experiences.map((exp, index) => (
        <div key={index} className="mb-10 ml-6 relative">

          <span className="absolute -left-7 top-2 w-2 h-2 bg-red-500 rounded-full shadow"></span>

          {/* Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg p-5">
            {/* Date + Role */}
            <div className="flex flex-col sm:flex-row justify-between items-start mb-1">
              <h3 className="text-base font-semibold text-white">{exp.role}</h3>
              <span className="text-xs text-gray-400 whitespace-nowrap m-0 sm:ml-4">
                {exp.date}
              </span>
            </div>

            {/* Company */}
            <span className="block text-sm text-gray-300 mb-2">{exp.company}</span>

            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm pl-1">
              {exp.points.map((point, i) => (
                <li key={i} className="text-justify">{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}