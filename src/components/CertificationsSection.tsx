import { Award, Star, ExternalLink, Calendar, CheckCircle } from 'lucide-react';

const CertificationsSection = () => {
  const certifications = [
    {
      title: "5-Star Python Programming",
      issuer: "HackerRank",
      date: "2024",
      description: "Achieved 5-star rating in Python programming challenges, demonstrating advanced proficiency in algorithms and data structures.",
      skills: ["Python", "Algorithms", "Problem Solving", "Data Structures"],
      icon: Star,
      gradient: "from-yellow-500 to-orange-500",
      badge: "Expert Level",
      link: "https://drive.google.com/file/d/1pMr6w8V-2UD9QtWI9L9kwbUeqMZoO_Im/view?usp=sharing"
    },
    {
      title: "PostgreSQL Developer",
      issuer: "Simplilearn",
      date: "2024",
      description: "Advanced database management and SQL development skills using PostgreSQL for real-world applications.",
      skills: ["PostgreSQL", "Database Design", "SQL Queries", "Data Management"],
      icon: CheckCircle,
      gradient: "from-green-500 to-teal-500",
      badge: "Database",
      link: "https://drive.google.com/file/d/1oe_JRCUoKg91WYuKO7SBG-RI5G3okgFV/view?usp=sharing"
    },
    {
      title: "Linear Algebra with Python",
      issuer: "Infosys Springboard",
      date: "2024",
      description: "Mathematical foundations essential for AI and machine learning, covering vectors, matrices, and linear transformations.",
      skills: ["Mathematical Foundations", "Linear Algebra", "Matrix Operations"],
      icon: Award,
      gradient: "from-purple-500 to-pink-500",
      badge: "Springboard",
      link: "https://drive.google.com/file/d/1LIR6IasTngWM1ipMc4AE3oHw9BmnTF_-/view?usp=drivesdk"
    },
    {
      title: "Joy of Computing using Python",
      issuer: "NPTEL",
      date: "2024",
      description: "Comprehensive course covering Python programming fundamentals, computational thinking, and practical applications.",
      skills: ["Python Fundamentals", "Computational Thinking", "Programming Logic"],
      icon: Award,
      gradient: "from-blue-500 to-indigo-500",
      badge: "NPTEL",
      link: "https://drive.google.com/file/d/1L2xApHczdj6mF5T0ZIbWrwmZZI8FPFS8/view?usp=drivesdk"
    },
    {
      title: "Be10x Workshop",
      issuer: "Be10x",
      date: "2024",
      description: "Professional development workshop focusing on productivity and career growth strategies.",
      skills: ["Professional Development", "Productivity", "Career Growth"],
      icon: Award,
      gradient: "from-indigo-500 to-blue-500",
      badge: "Workshop",
      link: "https://drive.google.com/file/d/1YB-S4IqMav0sp4hQuW_BQxRmrwNDXtkL/view?usp=sharing"
    }
  ];

  const CertificationCard = ({ cert, index }: { cert: any, index: number }) => {
    const IconComponent = cert.icon;
    
    return (
      <a
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card scale-in opacity-0 group block"
        style={{ animationDelay: `${index * 0.15}s` }}
      >
        {/* Card Header */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 bg-gradient-to-r ${cert.gradient} rounded-lg group-hover:scale-110 transition-transform`}>
              <IconComponent className="text-white" size={24} />
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 bg-gradient-to-r ${cert.gradient} text-white text-xs font-medium rounded-full`}>
                {cert.badge}
              </span>
              <div className="flex items-center gap-1 mt-2 text-text-muted text-sm">
                <Calendar size={12} />
                {cert.date}
              </div>
            </div>
          </div>

          <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
            {cert.title}
          </h3>
          <h4 className="text-accent font-semibold mb-3">{cert.issuer}</h4>
          <p className="text-text-secondary text-sm leading-relaxed mb-4">
            {cert.description}
          </p>

          {/* Skills */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
              Skills Acquired
            </h5>
            <div className="flex flex-wrap gap-2">
              {cert.skills.map((skill: string) => (
                <span 
                  key={skill}
                  className="px-2 py-1 bg-surface-light text-text-muted text-xs rounded border border-border hover:border-primary/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </a>
    );
  };

  return (
    <section id="certifications" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Certifications & Achievements</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Continuous learning through verified courses and professional development
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.title} cert={cert} index={index} />
          ))}
        </div>


        {/* Learning Philosophy */}
        <div className="text-center slide-in-up opacity-0" style={{ animationDelay: '1.2s' }}>
          <div className="bg-gradient-card p-8 rounded-lg border border-border max-w-3xl mx-auto hover-lift">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="text-primary" size={32} />
              <h4 className="text-2xl font-bold text-gradient">Continuous Learning</h4>
            </div>
            <p className="text-text-secondary mb-6 leading-relaxed">
              I believe in the power of continuous learning and staying updated with the latest 
              technologies. These certifications represent my commitment to professional growth 
              and expertise development in key areas of computer science and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://share.google/8LRsB3EGdf963BcMZ"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline hover-lift inline-flex items-center gap-2"
              >
                <Star size={16} />
                HackerRank Profile
              </a>
              <a
                href="https://leetcode.com/u/Jinkalapushparaju/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary hover-lift inline-flex items-center gap-2"
              >
                <ExternalLink size={16} />
                LeetCode Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;