
const About = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="animate-slide-in-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-teal-500 pb-2 inline-block">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 leading-relaxed mb-6">
                I specialize in designing and implementing robust DevOps solutions that bridge the gap 
                between development and operations. My expertise lies in creating automated deployment 
                pipelines, managing containerized applications, and ensuring high availability systems.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I'm passionate about infrastructure as code, monitoring solutions, and helping teams 
                deliver software faster and more reliably through automation and best practices.
              </p>
            </div>
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teal-800 mb-4">Quick Stats</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between">
                  <span>Experience:</span>
                  <span className="font-semibold">7+ Years</span>
                </li>
                <li className="flex justify-between">
                  <span>Projects Deployed:</span>
                  <span className="font-semibold">150+</span>
                </li>
                <li className="flex justify-between">
                  <span>Uptime Achieved:</span>
                  <span className="font-semibold">99.9%</span>
                </li>
                <li className="flex justify-between">
                  <span>Teams Supported:</span>
                  <span className="font-semibold">12</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
