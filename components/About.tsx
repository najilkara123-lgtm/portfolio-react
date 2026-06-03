import { User, BookOpen, Heart, Code2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl relative inline-block">
            About Me
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 rounded-full"></div>
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Get to know more about my background, education, and interests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              A passionate Developer based in India
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              Hello! I'm <span className="font-semibold text-indigo-600 dark:text-indigo-400">Najil A</span>, a dedicated B.Tech student with a strong enthusiasm for building innovative digital solutions. 
              My journey in tech is driven by a deep curiosity about how things work and a desire to create applications that make a difference.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              I specialize in transforming complex problems into elegant, user-friendly interfaces. Whether it's crafting responsive web pages or diving into the logic of app development, I am always eager to learn and adapt to new technologies.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-slate-700">
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400">
                    <User className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Name</h4>
                  <p className="mt-1 text-gray-600 dark:text-gray-400">Najil A</p>
                </div>
              </li>
              
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400">
                    <BookOpen className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Course</h4>
                  <p className="mt-1 text-gray-600 dark:text-gray-400">B.Tech</p>
                </div>
              </li>

              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400">
                    <Heart className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Interests</h4>
                  <p className="mt-1 text-gray-600 dark:text-gray-400 flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">Web Development</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Programming</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200">App Development</span>
                  </p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
