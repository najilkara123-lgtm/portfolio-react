export default function Skills() {
  const skills = [
    { name: "HTML", level: "90%", color: "bg-orange-500", shadow: "shadow-orange-500/20" },
    { name: "CSS", level: "85%", color: "bg-blue-500", shadow: "shadow-blue-500/20" },
    { name: "JavaScript", level: "80%", color: "bg-yellow-400", shadow: "shadow-yellow-400/20" },
    { name: "C Programming", level: "75%", color: "bg-indigo-500", shadow: "shadow-indigo-500/20" },
    { name: "React", level: "85%", color: "bg-cyan-500", shadow: "shadow-cyan-500/20" },
    { name: "Next.js", level: "80%", color: "bg-black dark:bg-white", shadow: "shadow-gray-500/20" },
    { name: "Tailwind CSS", level: "90%", color: "bg-teal-400", shadow: "shadow-teal-400/20" }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-800/50 transition-colors duration-300 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-40 left-0 w-64 h-64 bg-indigo-200 dark:bg-indigo-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl relative inline-block">
            My Skills
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 rounded-full"></div>
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies I've worked with and am passionate about.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className={`group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center gap-4 ${skill.shadow}`}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-50 dark:bg-slate-700 group-hover:scale-110 transition-transform duration-300">
                {/* Simplified visual representation of the skill level/icon area */}
                <div className={`w-8 h-8 rounded-full ${skill.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {skill.name}
              </h3>
              <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-1.5 mt-2 overflow-hidden">
                <div 
                  className={`h-1.5 rounded-full ${skill.color} transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out`}
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
