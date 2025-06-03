
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Senior DevOps Engineer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Led infrastructure modernization initiative, migrating legacy systems to cloud-native architecture. Implemented GitOps workflows and reduced deployment time by 75%.",
      achievements: [
        "Designed and implemented Kubernetes clusters serving 10M+ daily requests",
        "Established comprehensive monitoring stack reducing MTTR by 60%",
        "Mentored junior engineers and led cross-functional DevOps adoption"
      ]
    },
    {
      title: "DevOps Engineer",
      company: "StartupFlow Inc",
      location: "Palo Alto, CA",
      period: "2019 - 2022",
      description: "Built CI/CD pipelines from scratch and established DevOps culture in a fast-growing startup environment. Focused on automation and infrastructure scalability.",
      achievements: [
        "Implemented infrastructure as code reducing provisioning time from days to minutes",
        "Created automated testing framework improving code quality by 40%",
        "Established security best practices and compliance frameworks"
      ]
    },
    {
      title: "Systems Administrator",
      company: "DataSystems LLC",
      location: "San Jose, CA",
      period: "2017 - 2019",
      description: "Managed on-premise infrastructure and began transition to cloud platforms. Focused on system reliability and performance optimization.",
      achievements: [
        "Maintained 99.8% uptime across critical production systems",
        "Automated backup and disaster recovery procedures",
        "Reduced operational costs by 30% through infrastructure optimization"
      ]
    }
  ];

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="animate-slide-in-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 border-b-4 border-teal-500 pb-2 inline-block">
            Professional Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-teal-200">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-500 rounded-full"></div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{exp.title}</h3>
                    <h4 className="text-lg text-teal-600 font-semibold">{exp.company}</h4>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2 text-gray-700">
                        <span className="text-teal-500 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
