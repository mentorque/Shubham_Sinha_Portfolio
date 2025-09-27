const Education = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science",
      school: "Visvesvaraya National Institute of Technology, Nagpur",
      period: "July 2019 – May 2023",
      gpa: "8.8/10",
      coursework: [
        "Operating Systems",
        "Data Structures",
        "Algorithms",
        "Artificial Intelligence",
        "Machine Learning",
        "Networking",
        "Database Management Systems"
      ],
      achievements: [
        "Invitation to IIT Bombay Symposium research event",
        "All India Rank 49 in National Engineering Olympiad"
      ],
      logo: "VNIT"
    },
    {
      degree: "Intermediate in Science (Class XII)",
      school: "Holy Mission Senior Secondary School, Patna",
      period: "Apr 2017 – Mar 2019",
      gpa: "91%",
      achievements: [
        "Secured AIR 1457 in JEE Mains 2019",
        "Secured AIR 5300 in JEE Advanced 2019"
      ],
      logo: "HMS"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My academic journey in Computer Science and commitment to continuous learning
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-gray-900 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    {edu.logo}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-blue-400 font-semibold text-lg">{edu.school}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-gray-300 font-medium">{edu.period}</p>
                  <p className="text-green-400 font-semibold">GPA: {edu.gpa}</p>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-lg font-semibold text-gray-300 mb-2">Relevant Coursework:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-600">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.achievements && edu.achievements.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-300 mb-2">Achievements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((achieve, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-600">
                          {achieve}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
