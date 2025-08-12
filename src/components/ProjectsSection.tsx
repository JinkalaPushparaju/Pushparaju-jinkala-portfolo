import { Github, ExternalLink, Code, Brain, Globe, MessageCircle, Bell } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Fake News Detection System",
      description: "An intelligent system that analyzes news articles using NLP techniques to detect and classify fake news with high accuracy.",
      technologies: ["Python", "Flask", "NLP", "Machine Learning", "Scikit-learn"],
      github: "https://github.com/JinkalaPushparaju/Talentfarm",
      features: [
        "Text preprocessing and feature extraction",
        "Machine learning model for classification",
        "Web interface for real-time detection",
        "Accuracy metrics and visualization"
      ],
      icon: Brain,
      gradient: "from-purple-500 to-pink-500",
      category: "AI/ML"
    },
    {
      title: "Travel Companion Finder",
      description: "A full-stack web application that connects travelers with similar interests and destinations for shared experiences.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      github: "https://github.com/JinkalaPushparaju/Travel-companion-finder",
      features: [
        "User authentication and profiles",
        "Real-time chat functionality",
        "Location-based matching",
        "Trip planning and coordination"
      ],
      icon: Globe,
      gradient: "from-blue-500 to-cyan-500",
      category: "Full Stack"
    },
    {
      title: "Smart E-commerce Site",
      description: "An intelligent notification management system that prioritizes and filters notifications based on user preferences and context.",
      technologies: ["Python", "Django", "JavaScript", "REST API", "PostgreSQL"],
      github: "https://github.com/JinkalaPushparaju/Smart-Ecommerce-site",
      features: [
        "Smart notification filtering",
        "Priority-based system",
        "User preference learning",
        "Cross-platform compatibility"
      ],
      icon: Bell,
      gradient: "from-green-500 to-teal-500",
      category: "Backend"
    },
    {
      title: "AI Chatbot Assistant",
      description: "A conversational AI assistant built with natural language processing capabilities for customer support and general queries.",
      technologies: ["Python", "NLTK", "TensorFlow", "Flask", "JavaScript"],
      github: "https://github.com/JinkalaPushparaju/chatbot",
      features: [
        "Natural language understanding",
        "Context-aware responses",
        "Multi-intent recognition",
        "Learning from conversations"
      ],
      icon: MessageCircle,
      gradient: "from-orange-500 to-red-500",
      category: "AI/ML"
    }
  ];

  const ProjectCard = ({ project, index }: { project: any, index: number }) => {
    const IconComponent = project.icon;
    
    return (
      <div 
        className="project-card scale-in opacity-0 group"
        style={{ animationDelay: `${index * 0.2}s` }}
      >
        {/* Project Header */}
        <div className="relative p-6 pb-4">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 bg-gradient-to-r ${project.gradient} rounded-lg group-hover:scale-110 transition-transform`}>
              <IconComponent className="text-white" size={24} />
            </div>
            <span className="px-3 py-1 bg-surface-light text-text-muted text-xs font-medium rounded-full">
              {project.category}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-text-secondary leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div className="px-6 mb-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech: string) => (
              <span 
                key={tech}
                className="px-2 py-1 bg-background text-text-muted text-xs rounded border border-border hover:border-primary/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="px-6 mb-6">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Key Features:</h4>
          <ul className="space-y-1">
            {project.features.map((feature: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6">
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 btn-outline text-sm py-2 hover-lift"
            >
              <Github size={16} />
              View Code
            </a>
            <button className="flex items-center gap-2 btn-primary text-sm py-2 px-4 hover-lift">
              <ExternalLink size={16} />
              Demo
            </button>
          </div>
        </div>

        {/* Decorative Element */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </div>
    );
  };

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            A showcase of my technical skills and creative problem-solving abilities
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center slide-in-up opacity-0" style={{ animationDelay: '1s' }}>
          <div className="bg-gradient-card p-8 rounded-lg border border-border max-w-2xl mx-auto hover-lift">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Github className="text-primary" size={32} />
              <h4 className="text-2xl font-bold text-gradient">More on GitHub</h4>
            </div>
            <p className="text-text-secondary mb-6">
              Explore my complete portfolio of projects, contributions, and code samples on GitHub.
            </p>
            <a
              href="https://github.com/JinkalaPushparaju"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hover-lift inline-flex items-center gap-2"
            >
              <Github size={20} />
              Visit GitHub Profile
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "10+", label: "Projects Built", icon: Code },
            { number: "4+", label: "Technologies", icon: Brain },
            { number: "100%", label: "Commitment", icon: ExternalLink },
            { number: "∞", label: "Learning", icon: Globe }
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center scale-in opacity-0"
              style={{ animationDelay: `${1.2 + index * 0.1}s` }}
            >
              <div className="bg-gradient-card p-6 rounded-lg hover-lift group">
                <div className="mb-3">
                  <stat.icon className="mx-auto text-primary group-hover:scale-110 transition-transform" size={24} />
                </div>
                <div className="text-2xl font-bold text-accent mb-1">{stat.number}</div>
                <div className="text-sm text-text-muted">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;