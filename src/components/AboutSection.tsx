import { GraduationCap, Target, Calendar } from 'lucide-react';

const AboutSection = () => {
  const education = [
    {
      degree: "B.Tech in AI & Data Science",
      institution: "Vasavi Institute of Technology (VVIT)",
      period: "2022 - 2026",
      gpa: "7.66",
      status: "Pursuing"
    },
    {
      degree: "Intermediate",
      institution: "Lakshya Junior College",
      period: "2020 - 2022",
      gpa: "6.6",
      status: "Completed"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Driven by curiosity and a passion for innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Career Objective */}
          <div className="space-y-8">
            <div className="slide-in-left opacity-0" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center gap-3 mb-6">
                <Target className="text-accent" size={28} />
                <h3 className="text-2xl font-bold text-text-primary">Career Objective</h3>
              </div>
              <div className="bg-gradient-card p-6 rounded-lg border border-border hover-lift">
                <p className="text-lg text-text-secondary leading-relaxed">
                  Passionate about <span className="text-accent font-semibold">continuous learning</span> and 
                  embracing new technologies with flexibility and curiosity. Thrives in 
                  <span className="text-primary font-semibold"> collaborative environments</span>, eager to grow through 
                  real-world projects and contribute to <span className="text-accent font-semibold">innovative solutions</span> 
                  that make a meaningful impact.
                </p>
              </div>
            </div>

          </div>

          {/* Education Timeline */}
          <div className="slide-in-right opacity-0" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-primary" size={28} />
              <h3 className="text-2xl font-bold text-text-primary">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Timeline Line */}
                  {index < education.length - 1 && (
                    <div className="absolute left-6 top-16 w-0.5 h-16 bg-gradient-primary" />
                  )}
                  
                  <div className="flex items-start gap-4 group">
                    {/* Timeline Dot */}
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Calendar className="text-text-primary" size={20} />
                    </div>

                    {/* Education Card */}
                    <div className="flex-1 bg-gradient-card p-6 rounded-lg border border-border hover-lift group-hover:border-primary/50 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-text-primary">{edu.degree}</h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          edu.status === 'Pursuing' 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-success/20 text-success'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      <p className="text-text-secondary font-medium mb-2">{edu.institution}</p>
                      <div className="flex items-center justify-between text-sm text-text-muted">
                        <span className="flex items-center gap-2">
                          <Calendar size={14} />
                          {edu.period}
                        </span>
                        <span className="font-semibold text-primary">GPA: {edu.gpa}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;