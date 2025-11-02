import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/vids.jpg";

const Hero = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
            <div className="max-w-6xl w-full mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Profile Image */}
                    <div className="flex-shrink-0 animate-scale-in">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-primary/30 rounded-full blur-3xl opacity-50"></div>
                            <img
                                src={profilePhoto}
                                alt="Vidya Singh"
                                className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full object-cover shadow-elegant border-4 border-card"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left animate-fade-in">
                        <div className="space-y-6">
                            <div>
                                <p className="text-muted-foreground text-sm lg:text-base font-medium mb-2 tracking-wide uppercase">
                                    Hello, I'm
                                </p>
                                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-4">
                                    Vidya Singh
                                </h1>
                                <p className="text-xl lg:text-2xl text-muted-foreground font-light">
                                    Exploring code, creativity, and possibilities.
                                </p>
                            </div>

                            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                B.Tech CSE Student passionate about innovation, web development, and
                                problem-solving. I transform ideas into elegant digital experiences.
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                                <Button
                                    size="lg"
                                    onClick={() => scrollToSection("projects")}
                                    className="group text-base shadow-soft hover:shadow-elegant transition-smooth"
                                >
                                    View Projects
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    onClick={() => scrollToSection("contact")}
                                    className="text-base shadow-soft hover:shadow-elegant transition-smooth"
                                >
                                    Contact Me
                                </Button>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-4 justify-center lg:justify-start pt-6">
                                <a
                                    href="https://github.com/vidyasingh0804"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Github className="h-5 w-5" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/vidya-singh-05596a291/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Linkedin className="h-5 w-5" />
                                </a>
                                <a
                                    href="mailto:vs7122@srmist.edu.in"
                                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Mail className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
