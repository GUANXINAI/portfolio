import { Link } from 'react-router-dom';

const Home = () => {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Python', level: 75 },
  ];

  return (
    <div className="min-h-screen bg-[#000000]">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-[#000] to-[#000]" />

        {/* Soft glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-semibold text-white tracking-tight mb-6">
            Full Stack
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-[#86868b] font-normal max-w-2xl mx-auto mb-12 leading-relaxed">
            Building modern web experiences with clean code and thoughtful design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/projects"
              className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-[#f5f5f7] transition-all duration-200 text-lg"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 text-[#2997ff] font-medium rounded-full border border-[#2997ff]/30 hover:bg-[#2997ff]/10 transition-all duration-200 text-lg"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-[#424245] rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[#424245] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-8 tracking-tight">
            About
          </h2>
          <p className="text-lg md:text-xl text-[#86868b] leading-relaxed mb-6">
            I specialize in creating performant, accessible web applications.
            My focus is on writing maintainable code and delivering exceptional user experiences.
          </p>
          <p className="text-lg md:text-xl text-[#86868b] leading-relaxed">
            Currently working with React, Node.js, and modern cloud technologies.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-16 tracking-tight">
            Skills
          </h2>

          <div className="space-y-8">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-3">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-[#86868b]">{skill.level}%</span>
                </div>
                <div className="h-1 bg-[#1d1d1f] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-semibold text-white mb-6 tracking-tight">
            Let's work together
          </h2>
          <p className="text-lg md:text-xl text-[#86868b] mb-12">
            Have a project in mind? I'd love to hear about it.
          </p>
          <Link
            to="/contact"
            className="inline-flex px-8 py-4 bg-[#2997ff] text-white font-medium rounded-full hover:bg-[#2997ff]/90 transition-all duration-200 text-lg"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
