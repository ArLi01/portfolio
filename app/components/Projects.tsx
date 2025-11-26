export default function Projects() {
  return (
    <section id="projects" className="py-20 max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-5 shadow rounded-lg bg-white">
          <h3 className="text-xl font-bold">Project 1</h3>
          <p className="text-gray-600 mt-2">
            Description of your first project. Something simple and short.
          </p>
        </div>

        <div className="p-5 shadow rounded-lg bg-white">
          <h3 className="text-xl font-bold">Project 2</h3>
          <p className="text-gray-600 mt-2">
            Description of your second project.
          </p>
        </div>
      </div>
    </section>
  );
}
