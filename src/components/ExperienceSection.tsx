import { Building, Calendar, ExternalLink, MapPin } from 'lucide-react';

const ExperienceSection = () => {
  const internships = [
    {
      company: "Cognifyz Technologies",
      role: "Full Stack Development Intern",
      period: "March 2025 - May 2025",
      location: "Remote",
      status: "Upcoming",
      description: "Excited to work on full-stack development projects, contributing to both frontend and backend solutions using modern web technologies.",
      technologies: ["React", "Node.js", "MongoDB", "Express.js"],
      achievements: [
        "Upcoming opportunity to develop scalable web applications",
        "Will focus on responsive design and API development",
        "Expected to work on real-world client projects"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      company: "BeyondChats",
      role: "AI Admin Chat Panel Intern",
      period: "January 2025 - March 2025",
      location: "Remote",
      status: "Upcoming",
      description: "Looking forward to working on AI-powered chat solutions and admin panel development, focusing on intelligent conversation systems.",
      technologies: ["Python", "AI/ML", "React", "FastAPI"],
      achievements: [
        "Will develop AI-powered chat interfaces",
        "Expected to work on admin panel optimization",
        "Focus on machine learning integration"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Professional Experience</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Upcoming internships that will shape my journey in tech
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden lg:block" />

          <div className="space-y-12">
            {internships.map((internship, index) => (
              <div 
                key={internship.company}
                className={`flex flex-col lg:flex-row gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} slide-in-up opacity-0`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {/* Timeline Node */}
                <div className="hidden lg:flex flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-full items-center justify-center relative z-10 hover:scale-110 transition-transform">
                  <Building className="text-text-primary" size={24} />
                </div>

                {/* Experience Card */}
                <div className="flex-1 max-w-2xl">
                  <div className="project-card group">
                    {/* Card Header */}
                    <div className="p-6 border-b border-border">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">
                            {internship.role}
                          </h3>
                          <h4 className="text-xl text-text-secondary font-semibold mb-2">
                            {internship.company}
                          </h4>
                          <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {internship.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={14} />
                              {internship.location}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          internship.status === 'Upcoming' 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-success/20 text-success'
                        }`}>
                          {internship.status}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <p className="text-text-secondary leading-relaxed mb-6">
                        {internship.description}
                      </p>

                      {/* Technologies */}
                      <div className="mb-6">
                        <h5 className="text-sm font-semibold text-text-primary mb-3">Technologies & Tools:</h5>
                        <div className="flex flex-wrap gap-2">
                          {internship.technologies.map((tech) => (
                            <span 
                              key={tech}
                              className="px-3 py-1 bg-gradient-primary text-text-primary text-xs font-medium rounded-full hover:scale-105 transition-transform"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Achievements */}
                      <div>
                        <h5 className="text-sm font-semibold text-text-primary mb-3">Expected Contributions:</h5>
                        <ul className="space-y-2">
                          {internship.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
                              <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="p-6 pt-0">
                      <div className="flex items-center justify-between">
                        <div className={`w-full h-1 bg-gradient-to-r ${internship.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center slide-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
          <div className="bg-gradient-card p-8 rounded-lg border border-border max-w-2xl mx-auto hover-lift">
            <h4 className="text-2xl font-bold text-gradient mb-4">Looking for Opportunities</h4>
            <p className="text-text-secondary mb-6">
              I'm actively seeking internships and entry-level positions to apply my skills 
              and contribute to innovative projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary hover-lift"
              >
                Get In Touch
              </button>
              <a
                href="https://drive.google.com/file/d/1L2xApHczdj6mF5T0ZIbWrwmZZI8FPFS8/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline hover-lift flex items-center justify-center gap-2"
              >
                <ExternalLink size={16} />
                View Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;