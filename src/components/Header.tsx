
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-4">Alex Rodriguez</h1>
              <h2 className="text-2xl text-teal-100 mb-6">Senior DevOps Engineer</h2>
              <p className="text-lg text-teal-50 mb-8 max-w-2xl leading-relaxed">
                Passionate DevOps engineer with 7+ years of experience building scalable infrastructure, 
                implementing CI/CD pipelines, and fostering collaborative development environments.
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <Avatar className="w-48 h-48 border-4 border-teal-300">
                <AvatarImage 
                  src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=400&h=400&fit=crop&crop=face" 
                  alt="Alex Rodriguez Profile Picture"
                  className="object-cover"
                />
                <AvatarFallback className="text-6xl font-bold text-teal-700 bg-teal-100">
                  AR
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2 text-teal-100">
              <MapPin size={18} />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2 text-teal-100">
              <Mail size={18} />
              <span>alex.rodriguez@email.com</span>
            </div>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                className="p-2 bg-teal-700 rounded-full hover:bg-teal-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                className="p-2 bg-teal-700 rounded-full hover:bg-teal-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
