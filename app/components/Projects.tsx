export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio website built with Next.js and Tailwind CSS to showcase my projects and skills. Responsive design and smooth animations included.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      github: "https://github.com/ArLi01/portfolio",
      demo: "#", // replace with live demo link
    },
    {
      title: "Todo App",
      description:
        "A simple Todo application with CRUD functionality, built with React and Node.js. Includes local storage and responsive layout.",
      tech: ["React", "Node.js", "CSS3"],
      github: "#", // replace with GitHub link
      demo: "#",   // replace with live demo link
    },
    {
      title: "Blog Platform",
      description:
        "A blogging platform where users can create, edit, and delete posts. Implemented with full-stack functionality using Next.js and MongoDB.",
      tech: ["Next.js", "MongoDB", "Tailwind CSS"],
      github: "#", // replace with GitHub link
      demo: "#",   // replace with live demo link
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="border rounded-lg p-6 shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-semibold mb-2 text-gray-700">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <p className="text-gray-500 mb-4">
                <span className="font-semibold">Tech:</span> {project.tech.join(", ")}
              </p>
              <div className="flex justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 font-semibold hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
