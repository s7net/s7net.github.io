
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
  {
    title: "DevOps Engineer",
    company: "IranServer Co.",
    location: "Tehran-Mashhad, IR",
    period: "2025 - Present",
    description: "Contributing to infrastructure automation and hosting management. Focused on improving deployment pipelines, container orchestration with Docker and Kubernetes, and enhancing system reliability.",
    achievements: [
      "Automated deployment processes using Ansible and Terraform, reducing manual tasks significantly",
      "Managed containerized applications to support scalable hosting services",
      "Improved server monitoring and incident response, lowering downtime"
    ]
  },
  {
    title: "Freelance DevOps & Backend Developer",
    location: "Remote, IR",
    period: "2023 - 2025",
    description: "Worked on various projects involving PHP backend development, REST API design, and deployment automation. Integrated CI/CD pipelines and containerization to streamline development workflows.",
    achievements: [
      "Built and deployed REST APIs using PHP and Python frameworks",
      "Implemented Docker-based development environments for multiple clients",
      "Introduced automated testing and deployment pipelines improving release cycles"
    ]
  },
  {
    title: "Junior System Administrator",
    location: "Remote, IR",
    period: "2020 - 2023",
    description: "Provided system administration and support for Linux servers, assisted in application deployments, and participated in small-scale infrastructure projects.",
    achievements: [
      "Maintained Linux servers ensuring stability and security",
      "Automated routine tasks with shell scripting and configuration management",
      "Supported migration from legacy hosting setups to container-based solutions"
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
