import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-featured online shopping platform with cart, checkout, and payment integration.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
        tags: ["React", "Node.js", "MongoDB"],
        demoUrl: "https://ecom-vids.vercel.app/",
        repoUrl: "https://github.com/vidyasingh0804/ecom",
    },
    {
        title: "Task Management App",
        description: "Collaborative task manager with real-time updates and team features.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
        tags: ["Next.js", "TypeScript", "Tailwind"],
        demoUrl: "https://todo-vids.vercel.app/",
        repoUrl: "https://github.com/vidyasingh0804/todo",
    },
    {
        title: "Portfolio Website",
        description: "Personal portfolio showcasing projects, blogs, and contact information.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop",
        tags: ["Gatsby", "GraphQL", "Styled-Components"],
        demoUrl: "https://vidyas.vercel.app/",
        repoUrl: "https://github.com/vidyasingh0804/portfolio",
    },
    {
        title: "Reciepe Finder",
        description: "Content management system for personal portfolios with drag-and-drop editing.",
        image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&h=600&fit=crop",
        tags: ["Python", "Django", "PostgreSQL"],
        demoUrl: "https://recipe-vids.vercel.app/",
        repoUrl: "https://github.com/vidyasingh0804/recipe",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="space-y-12 animate-slide-up">
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Featured Projects</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            A showcase of my recent work and side projects
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={project.title}
                                className="group glass-card rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-smooth"
                                style={{
                                    animationDelay: `${index * 150}ms`,
                                    animation: "scale-in 0.6s ease-out forwards",
                                    opacity: 0,
                                }}
                            >
                                {/* Project Image */}
                                <div className="relative overflow-hidden aspect-video">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end p-6">
                                        <div className="flex gap-3">
                                            {project.demoUrl && (
                                                <a
                                                    href={project.demoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block"
                                                    aria-label={`${project.title} demo`}
                                                >
                                                    <Button
                                                        size="sm"
                                                        variant="secondary"
                                                        className="shadow-soft"
                                                    >
                                                        <ExternalLink className="h-4 w-4 mr-2" />
                                                        Demo
                                                    </Button>
                                                </a>
                                            )}
                                            {project.repoUrl && (
                                                <a
                                                    href={project.repoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-block"
                                                    aria-label={`${project.title} repository`}
                                                >
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="shadow-soft"
                                                    >
                                                        <Github className="h-4 w-4 mr-2" />
                                                        Code
                                                    </Button>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Project Info */}
                                <div className="p-6 space-y-4">
                                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
