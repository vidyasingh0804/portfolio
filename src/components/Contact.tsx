import { useState } from "react";
import { Send, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            toast({
                title: "Message sent!",
                description: "Thank you for reaching out. I'll get back to you soon.",
            });
            setFormData({ name: "", email: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section id="contact" className="py-24 px-4 gradient-subtle">
            <div className="max-w-4xl mx-auto">
                <div className="space-y-12 animate-slide-up">
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Get In Touch</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Have a project in mind or just want to chat? Feel free to reach out!
                        </p>
                    </div>

                    <div className="glass-card p-8 lg:p-12 rounded-3xl shadow-elegant">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium">
                                    Name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    required
                                    className="h-12 rounded-xl"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">
                                    Email
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className="h-12 rounded-xl"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">
                                    Message
                                </label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message..."
                                    required
                                    rows={6}
                                    className="rounded-xl resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                disabled={isSubmitting}
                                className="w-full group shadow-soft hover:shadow-elegant transition-smooth"
                            >
                                {isSubmitting ? (
                                    "Sending..."
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="mt-12 pt-8 border-t border-border">
                            <p className="text-center text-muted-foreground mb-6">Or connect with me on</p>
                            <div className="flex gap-4 justify-center">
                                <a
                                    href="https://github.com/vidyasingh0804"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Github className="h-5 w-5" />
                                    <span className="font-medium">GitHub</span>
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/vidya-singh-05596a291/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Linkedin className="h-5 w-5" />
                                    <span className="font-medium">LinkedIn</span>
                                </a>
                                <a
                                    href="mailto:vs7122@srmist.edu.in"
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span className="font-medium">Email</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
