import { Code, Database, Brain, Users, MessageCircle, Zap } from 'lucide-react';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Python", level: 90, color: "from-blue-500 to-blue-600" },
        { name: "Java", level: 85, color: "from-orange-500 to-red-500" }
      ]
    },
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "HTML", level: 95, color: "from-orange-400 to-orange-600" },
        { name: "CSS", level: 90, color: "from-blue-400 to-blue-600" },
        { name: "JavaScript", level: 85, color: "from-yellow-400 to-yellow-600" }
      ]
    },
    {
      title: "Database & CS Concepts",
      icon: Database,
      skills: [
        { name: "SQL", level: 80, color: "from-green-400 to-green-600" },
        { name: "Data Structures", level: 85, color: "from-purple-400 to-purple-600" },
        { name: "Operating Systems", level: 75, color: "from-indigo-400 to-indigo-600" }
      ]
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        { name: "Teamwork", level: 95, color: "from-pink-400 to-pink-600" },
        { name: "Communication", level: 90, color: "from-cyan-400 to-cyan-600" },
        { name: "Enthusiasm", level: 100, color: "from-yellow-400 to-orange-500" }
      ]
    }
  ];

  const SkillBar = ({ skill, index }: { skill: any, index: number }) => (
    <div className="space-y-2" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="flex justify-between items-center">
        <span className="text-text-primary font-medium">{skill.name}</span>
        <span className="text-text-muted text-sm">{skill.level}%</span>
      </div>
      <div className="h-2 bg-surface-light rounded-full overflow-hidden">
        <div 
          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
          style={{ 
            width: `${skill.level}%`,
            animation: `slideInLeft 1s ease-out ${index * 0.1}s both`
          }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            A comprehensive toolkit for building innovative solutions
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.title}
                className="skill-card slide-in-up opacity-0"
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-primary rounded-lg">
                    <IconComponent className="text-text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar 
                      key={skill.name} 
                      skill={skill} 
                      index={categoryIndex * 3 + skillIndex} 
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills Highlights */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Brain, label: "AI Enthusiast", color: "text-accent" },
            { icon: Zap, label: "Fast Learner", color: "text-primary" },
            { icon: MessageCircle, label: "Great Communicator", color: "text-success" },
            { icon: Users, label: "Team Player", color: "text-warning" }
          ].map((item, index) => (
            <div 
              key={item.label}
              className="text-center scale-in opacity-0"
              style={{ animationDelay: `${1 + index * 0.1}s` }}
            >
              <div className="bg-gradient-card p-6 rounded-lg hover-lift group">
                <div className="mb-3">
                  <item.icon className={`mx-auto ${item.color} group-hover:scale-110 transition-transform`} size={32} />
                </div>
                <h4 className="text-sm font-medium text-text-primary">{item.label}</h4>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;