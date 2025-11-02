import { Code2, Database, Palette, Rocket, Globe, Cpu } from "lucide-react";

const skills = [
  {
    icon: Code2,
    name: "HTML & CSS",
    description: "Semantic markup and modern styling",
  },
  {
    icon: Rocket,
    name: "JavaScript",
    description: "ES6+ and modern JS features",
  },
  {
    icon: Globe,
    name: "React",
    description: "Component-based architecture",
  },
  {
    icon: Palette,
    name: "Next.js",
    description: "Full-stack React framework",
  },
  {
    icon: Cpu,
    name: "Python",
    description: "Backend and data processing",
  },
  {
    icon: Database,
    name: "Databases",
    description: "SQL and NoSQL solutions",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 gradient-subtle">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12 animate-slide-up">
          <div className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Skills & Technologies</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of technologies I work with to bring ideas to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group glass-card p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-smooth hover:-translate-y-1 cursor-pointer"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: "fade-in 0.6s ease-out forwards",
                    opacity: 0,
                  }}
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-smooth">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
