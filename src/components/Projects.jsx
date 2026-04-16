function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built using React and Tailwind CSS.",
      link: "#"
    },
    {
      title: "Pomodoro Timer",
      description: "A productivity tool that helps users manage time efficiently using focused work sessions and short breaks.",
      link: "#"
    },
    {
      title: "Weather App",
      description: "A real-time weather application that displays current conditions and forecasts for any location using live API data.",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="bg-slate-800

">
      
      <h2 className="text-3xl font-bold text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="shadow-lg rounded-lg p-6 bg-white">
            
            <h3 className="text-black
            
">
              {project.title}
            </h3>

            <p className="text-gray-400
">
              {project.description}
            </p>

            <a
              href={project.link}
              className="text-blue-400 hover:text-blue-300
"
            >
              View Project →
            </a>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Projects;
