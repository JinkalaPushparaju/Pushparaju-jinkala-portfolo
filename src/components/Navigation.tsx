import { useState, useEffect } from 'react';
import { Menu, X, FileText, Github, Mail } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-custom-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="text-xl font-bold text-gradient hover:scale-105 transition-transform font-poppins"
          >
            JP
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-text-secondary hover:text-primary transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://drive.google.com/file/d/17yUB4ktbSKjRHDmSmIHOH7Z-lHW7u1bW/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm py-2 px-4 flex items-center gap-2 hover-lift"
            >
              <FileText size={16} />
              Resume
            </a>
            <a
              href="https://github.com/JinkalaPushparaju"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-secondary hover:text-primary transition-colors hover:scale-110"
            >
              <Github size={20} />
            </a>
            <button
              onClick={() => scrollToSection('#contact')}
              className="p-2 text-text-secondary hover:text-accent transition-colors hover:scale-110"
            >
              <Mail size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-primary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-surface-light border-t border-border">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left text-text-secondary hover:text-primary transition-colors py-2"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              <a
                href="https://drive.google.com/file/d/1L2xApHczdj6mF5T0ZIbWrwmZZI8FPFS8/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full text-center flex items-center justify-center gap-2"
              >
                <FileText size={16} />
                View Resume
              </a>
              <div className="flex gap-4 justify-center">
                <a
                  href="https://github.com/JinkalaPushparaju"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-secondary hover:text-primary transition-colors"
                >
                  <Github size={20} />
                </a>
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="p-2 text-text-secondary hover:text-accent transition-colors"
                >
                  <Mail size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;