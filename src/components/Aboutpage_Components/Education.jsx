const education = [
  {
    degree: "Bachelor’s Degree in Electrical Engineering",
    school: "Port Said University",
    date: "Sep 2021 – Jul 2026",
    location: "Egypt",
    details: "Communications and Electronics. Grade: Very Good. Graduation project (Aura): Excellent.",
  },
  {
    degree: "Cross-Platform Mobile App Developer",
    school: "Digital Egypt Pioneers Program (DEPI)",
    date: "Jun 2025 – Dec 2025",
    location: "MCIT",
  },
  {
    degree: "Full Stack Web Development with PHP and Laravel",
    school: "Information Technology Institute (ITI)",
    date: "Aug 2024 – Oct 2024",
    location: "Egypt",
  },
];

export default function Education() {
  return (
    <div className="space-y-4">
      {education.map((edu, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row justify-between items-start bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-md p-5"
        >
          {/* Left Side */}
          <div>
            <h3 className="text-md font-semibold text-white">{edu.degree}</h3>
            <span className="block text-gray-300 text-sm mt-1">
              {edu.school} — {edu.location}
            </span>
            {edu.details && (
              <span className="block text-gray-400 text-sm mt-1">{edu.details}</span>
            )}
          </div>

          {/* Right Side */}
          <span className="text-sm text-gray-400 whitespace-nowrap ml-0 sm:ml-4">
            {edu.date}
          </span>
        </div>
      ))}
    </div>
  );
}
