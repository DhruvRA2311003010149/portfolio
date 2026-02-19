function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Java",
    "Git",
    "AWS"
  ];

  return (
    <section id="skills" className="bg-slate-900 py-24 px-8
">
      
      <h2 className="text-3xl font-bold text-center mb-10">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-slate-800/60 backdrop-blur-lg
border border-slate-700
rounded-xl px-6 py-3
hover:border-blue-400 transition"

          >
            {skill}
          </span>
        ))}
      </div>

    </section>
  );
}

export default Skills;
