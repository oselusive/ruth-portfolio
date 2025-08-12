import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, Award, ExternalLink } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Frontend Developer Intern",
      company: "AO Plus Software PLC",
      location: "Addis Ababa, Ethiopia",
      period: "July 2024 - September 2024",
      description: "Contributed to frontend development using Next.js to create dynamic websites and portfolio applications.",
      achievements: [
        "Contributed to frontend development using Next.js",
        "Developed dynamic portfolio website to enhance user experience",
        "Improved website functionality and user engagement"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Frontend Development Intern",
      company: "Backos Software PLC",
      location: "Adama, Ethiopia", 
      period: "July 2023 - September 2023",
      description: "Developed hierarchical employee management systems with modern React technologies.",
      achievements: [
        "Developed hierarchical employee position/role registration system",
        "Implemented tree view data visualization",
        "Utilized React, Ant Design, and Tailwind CSS technologies"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  const projects = [
    {
      title: "Rescue Guide App",
      type: "Graduation Project",
      description: "Full-stack emergency response application with real-time features",
      tech: ["Flutter", "React", "FastAPI"],
      features: [
        "Real-time location sharing",
        "SOS alerts system", 
        "Role-based dashboards",
        "Cross-platform functionality"
      ]
    }
  ];

  const certifications = [
    "Database Management System",
    "Machine Learning and AI",
    "Graphics Designing", 
    "Linux Administration",
    "Integration and Team Project"
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Experience & Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Work Experience
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
            
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, rotateY: 5 }}
                    className={`p-6 bg-gradient-to-br ${exp.color}/10 backdrop-blur-sm rounded-3xl border border-white/20 hover:border-blue-500/50 transition-all duration-300 shadow-lg`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                          {exp.title}
                        </h4>
                        <p className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                          {exp.company}
                        </p>
                      </div>
                      <Briefcase size={24} className="text-blue-500" />
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {exp.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
                
                {/* Timeline Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Featured Project
          </h3>
          
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/20 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {project.title}
                  </h4>
                  <p className="text-blue-500 font-semibold">{project.type}</p>
                </div>
                <ExternalLink size={24} className="text-gray-400 hover:text-blue-500 transition-colors" />
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                {project.description}
              </p>
              
              <div className="mb-6">
                <h5 className="font-semibold text-gray-800 dark:text-white mb-3">Technologies:</h5>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white mb-3">Key Features:</h5>
                <div className="grid md:grid-cols-2 gap-2">
                  {project.features.map((feature, featIndex) => (
                    <div key={featIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center space-x-3"
              >
                <Award size={20} className="text-purple-500" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {cert}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;