import React from 'react';
import { Code, Palette, Zap, Users } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Code,
      title: 'Developer Friendly',
      description: 'Built by developers for developers, with a focus on simplicity and ease of use.'
    },
    {
      icon: Palette,
      title: 'Beautiful Design',
      description: 'Thoughtful UI/UX design with attention to detail and user experience.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimized for speed and efficiency with modern web development techniques.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Built for sharing knowledge and connecting with fellow developers.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          About{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
            Projart
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          A platform designed for showcasing my blog posts and projects, helping developers share their ideas and insights with the world.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-12 transition-colors duration-200">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
          To empower developers to share their knowledge and projects through a beautiful, easy-to-use platform that fosters learning and collaboration.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors duration-200">
                <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white ml-4">
                {feature.title}
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Technology Stack */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 transition-colors duration-200">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Major Technologies Used
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {['React', 'TypeScript', 'Tailwind CSS', 'Python','Dart','Unity'].map((tech, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
              <p className="font-medium text-gray-900 dark:text-white">{tech}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Ready to explore?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Check out our collection of blog posts and project showcases.
        </p>
        <a
          href="/"
          className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          Browse Posts
        </a>
      </div>
    </div>
  );
};

export default About;