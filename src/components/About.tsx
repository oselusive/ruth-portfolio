import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Award, Users, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Award, value: "2+", label: "Years Experience" },
    { icon: Users, value: "10+", label: "Projects Completed" },
    { icon: Clock, value: "24/7", label: "Availability" },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-3xl" />
                <div className="relative space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Full Stack Developer & Problem Solver
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    I am Ruth F/Mariam, a Software Engineering graduate who specializes in full-stack development. 
                    I design and implement comprehensive software solutions, guiding projects from initial concept 
                    through to deployment and maintenance.
                  </p>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    With expertise in modern web technologies like React, Angular, Node.js, and Flutter, 
                    I create scalable, user-friendly applications that solve real-world problems.
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <MapPin size={20} className="text-blue-500" />
                      <span>Addis Ababa, Ethiopia</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <Mail size={20} className="text-blue-500" />
                      <span>ruthaoselusive@gmail.com</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <Phone size={20} className="text-blue-500" />
                      <span>+251 929280010</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 10,
                  }}
                  className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4"
                  >
                    <stat.icon size={24} className="text-white" />
                  </motion.div>
                  <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {stat.value}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                Education
              </h4>
              <div className="space-y-2">
                <p className="text-gray-800 dark:text-white font-semibold">
                  Software Engineering
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  Adama Science and Technology University
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  2021 - 2025
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
              className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                Languages
              </h4>
              <div className="flex space-x-4">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-sm">
                  English
                </span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-full text-sm">
                  Amharic
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;