
import { Cloud, Database, GitBranch, Monitor, Server, Shield } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Platforms",
      skills: ["AWS", "Azure", "Google Cloud", "DigitalOcean"]
    },
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: "CI/CD & Version Control",
      skills: ["Jenkins", "GitLab CI", "GitHub Actions", "Git", "ArgoCD"]
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Infrastructure & Containers",
      skills: ["Docker", "Kubernetes", "Terraform", "Ansible", "Helm"]
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Monitoring & Logging",
      skills: ["Prometheus", "Grafana", "ELK Stack", "Datadog", "New Relic"]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Databases & Storage",
      skills: ["PostgreSQL", "MongoDB", "Redis", "S3", "MinIO"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security & Compliance",
      skills: ["Vault", "SAST/DAST", "OWASP", "SOC 2", "GDPR"]
    }
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center border-b-4 border-teal-500 pb-2 inline-block">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-teal-500"
              >
                <div className="flex items-center mb-4">
                  <div className="text-teal-600 mr-3">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
