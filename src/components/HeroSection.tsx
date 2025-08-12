import { useState, useEffect } from 'react';
import { ArrowDown, Github, FileText, Mail } from 'lucide-react';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'AI & Full Stack Developer';
  
  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Particle animation component
  const Particles = () => {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particles"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      <Particles />
      
      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Animated Name */}
        <div className="mb-8 slide-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-6xl md:text-8xl font-bold font-poppins mb-4">
            <span className="text-gradient">Jinkala</span>
            <br />
            <span className="text-gradient glow-effect">Pushparaju</span>
          </h1>
        </div>

        {/* Typing Animation */}
        <div className="mb-8 slide-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
          <div className="text-2xl md:text-4xl font-medium text-text-secondary mb-4">
            <span className="inline-block border-r-2 border-accent pr-2 min-h-[1.2em]">
              {displayText}
            </span>
          </div>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
            Passionate about continuous learning and embracing new technologies with 
            flexibility and curiosity. Building innovative solutions that make a difference.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 slide-in-up opacity-0" style={{ animationDelay: '1s' }}>
          <a
            href="https://drive.google.com/file/d/17yUB4ktbSKjRHDmSmIHOH7Z-lHW7u1bW/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-3 hover-lift"
          >
            <FileText size={20} />
            View Resume
          </a>
          
          <a
            href="https://github.com/JinkalaPushparaju"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center gap-3 hover-lift"
          >
            <Github size={20} />
            GitHub Profile
          </a>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-outline flex items-center gap-3 hover-lift"
          >
            <Mail size={20} />
            Contact Me
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="slide-in-up opacity-0" style={{ animationDelay: '1.4s' }}>
          <button
            onClick={() => scrollToSection('about')}
            className="animate-float text-text-muted hover:text-primary transition-colors cursor-pointer"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm font-medium">Scroll to explore</span>
              <ArrowDown size={24} className="animate-bounce" />
            </div>
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rotate-45 animate-float hidden lg:block" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-accent/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-8 w-12 h-12 border border-accent/30 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1s' }} />
    </section>
  );
};

export default HeroSection;