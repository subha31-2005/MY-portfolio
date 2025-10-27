import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiAward, FiCode, FiUsers, FiCoffee } from 'react-icons/fi';

const About = () => {
  const stats = [
    { icon: FiCode, number: '50+', label: 'Projects Completed' },
    { icon: FiUsers, number: '30+', label: 'Happy Clients' },
    { icon: FiCoffee, number: '1000+', label: 'Cups of Coffee' },
    { icon: FiAward, number: '5+', label: 'Years Experience' }
  ];

  const skills = [
    { name: 'Frontend Development', level: 95, color: 'from-blue-500 to-cyan-500' },
    { name: 'Backend Development', level: 90, color: 'from-purple-500 to-pink-500' },
    { name: 'Database Design', level: 85, color: 'from-green-500 to-teal-500' },
     { name: ' Networking ', level: 74, color: 'from-red-500 to-green-500' }
  ];

  const technologies = [
    'React.js', 'Node.js', 'JavaScript', 'TypeScript', 'Java',
    'MongoDB',  'HTML', 'AWS', 'Git', 'Figma', 'CSS', 'Next.js', 'Express.js',
    
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-shadow-lg">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
              Passionate about creating digital experiences that make a difference
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/70">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-8">
                My <span className="gradient-text">Journey</span>
              </h2>
              <div className="space-y-6 text-white/80 leading-relaxed">
                <p>
                  My journey in web development began during my computer science studies,
                  where I discovered my passion for creating digital solutions. What started
                  as curiosity about how websites work has evolved into a deep love for
                  building applications that solve real-world problems.
                </p>
                <p>
                  Over the years, I've had the privilege of working with diverse teams and
                  clients, from startups to established companies. Each project has taught
                  me something new and helped me grow both technically and professionally.
                </p>
                <p>
                  I believe in continuous learning and staying up-to-date with the latest
                  technologies. When I'm not coding, you'll find me exploring new frameworks,
                  contributing to open-source projects, or sharing knowledge with the
                  developer community.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-full h-96 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
                <img
                  src="/src/assets/images/WhatsApp Image 2025-10-27 at 20.38.58_749a6ab7.jpg"
                  alt="Subhamoy Das Malakar"
                  className="w-full h-full object-cover rounded-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="text-center hidden">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-white">Subhamoy</span>
                  </div>
                  {/* <p className="text-white/60">Profile Image</p>
                  <p className="text-white/40 text-sm">Add your photo here</p> */}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-white/70">
              Technical expertise and proficiency levels
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.15, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                  <span className="text-white/60">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`h-3 rounded-full bg-gradient-to-r ${skill.color}`}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Technologies */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Technologies I Work With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm backdrop-blur-md hover:bg-white/20 transition-colors duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Let's discuss your next project and see how I can help bring your ideas to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="/assets/cv/subhamoyresume.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 flex items-center justify-center space-x-2"
              >
                <FiDownload size={20} />
                <span>Download CV</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
