import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="flex items-center gap-1">
            © {currentYear} Vidya Singh. Built with{" "}
            <Heart className="h-4 w-4 text-red-500 inline" /> and React.
          </p>
          <p>Designed with care and attention to detail.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
