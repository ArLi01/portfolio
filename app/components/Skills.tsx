export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">Skills & Expertise</h2>

        {/* Frontend Skills */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Frontend Development</h3>
          <div className="space-y-3">
            <SkillBar skill="HTML5" level={90} />
            <SkillBar skill="CSS3" level={85} />
            <SkillBar skill="JavaScript" level={80} />
            <SkillBar skill="React.js / Next.js" level={75} />
            <SkillBar skill="Tailwind CSS / Bootstrap" level={70} />
          </div>
        </div>

        {/* Backend Skills */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Backend Development</h3>
          <div className="space-y-3">
            <SkillBar skill="Node.js / Express" level={65} />
            <SkillBar skill="SQL / MongoDB" level={60} />
          </div>
        </div>

        {/* Tools & Other Skills */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Tools & Other Skills</h3>
          <div className="space-y-3">
            <SkillBar skill="Git & GitHub" level={80} />
            <SkillBar skill="VS Code" level={85} />
            <SkillBar skill="Figma / Canva" level={65} />
          </div>
        </div>
      </div>
    </section>
  );
}

// SkillBar component
function SkillBar({ skill, level }: { skill: string; level: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-gray-700 font-medium">{skill}</span>
        <span className="text-gray-600">{level}%</span>
      </div>
      <div className="w-full bg-gray-300 h-3 rounded-full">
        <div
          className="bg-blue-500 h-3 rounded-full"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}
