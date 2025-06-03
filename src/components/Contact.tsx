
import { Mail, Phone, MapPin, Download } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-teal-600 to-teal-800 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-teal-100 mb-12 max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, interesting projects, 
            or just talking about DevOps and cloud technologies.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-teal-700 p-4 rounded-full mb-4">
                <Mail size={24} />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-teal-100">alex.rodriguez@email.com</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-teal-700 p-4 rounded-full mb-4">
                <Phone size={24} />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-teal-100">+1 (555) 123-4567</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-teal-700 p-4 rounded-full mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-teal-100">San Francisco, CA</p>
            </div>
          </div>
          
          <button className="bg-white text-teal-700 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors flex items-center gap-2 mx-auto">
            <Download size={20} />
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
