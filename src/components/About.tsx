const About = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="animate-slide-up space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="glass-card p-8 lg:p-12 rounded-3xl shadow-elegant space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a B.Tech Computer Science Engineering student with an insatiable curiosity for
              technology and innovation. My academic journey has been fueled by a passion for
              understanding how things work and creating solutions that make a difference.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              From building responsive web applications to exploring the depths of algorithms, I'm
              constantly learning and pushing my boundaries. I believe in the power of clean code,
              thoughtful design, and continuous improvement.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open
              source projects, or diving into the latest trends in software development. I'm driven
              by the challenge of turning complex problems into elegant, user-friendly solutions.
            </p>

            <div className="pt-6 border-t border-border">
              <p className="text-base text-muted-foreground italic">
                "The best way to predict the future is to create it."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
