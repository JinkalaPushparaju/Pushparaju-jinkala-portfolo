import { Github, Linkedin, Code, ArrowUp, Heart, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/JinkalaPushparaju",
      color: "hover:text-text-primary"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/pushparaju-jinkala-100488292",
      color: "hover:text-blue-500"
    },
    {
      icon: Code,
      label: "LeetCode",
      href: "https://leetcode.com/u/Jinkalapushparaju/",
      color: "hover:text-orange-500"
    }
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="relative bg-surface border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-gradient mb-4">Jinkala Pushparaju</h3>
            <p className="text-text-secondary leading-relaxed mb-6 max-w-md">
              Aspiring AI & Full Stack Developer passionate about creating innovative solutions 
              and embracing new technologies. Always ready for the next challenge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:jinkalapushparaju@gmail.com"
                className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
              >
                <Mail size={16} />
                jinkalapushparaju@gmail.com
              </a>
              <a
                href="tel:+919491189013"
                className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
              >
                <Phone size={16} />
                +91 94911 89013
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-primary transition-colors block py-1"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Resume */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-4">Connect</h4>
            <div className="space-y-4">
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-background rounded-lg border border-border hover-lift transition-all ${social.color}`}
                    title={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
              
              {/* Resume Link */}
              <a
                href="https://drive.google.com/file/d/17yUB4ktbSKjRHDmSmIHOH7Z-lHW7u1bW/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full text-center block hover-lift"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-text-muted">
            <span>© 2025 Jinkala Pushparaju. Made with</span>
            <Heart className="text-error animate-pulse" size={16} fill="currentColor" />
            <span>and passion for technology.</span>
          </div>
          
          <div className="text-text-muted text-sm">
            Built with React, TypeScript & Tailwind CSS
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-gradient-primary rounded-full shadow-glow hover:scale-110 transition-all group z-50"
        title="Scroll to top"
      >
        <ArrowUp className="text-text-primary group-hover:animate-bounce" size={20} />
      </button>

      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;