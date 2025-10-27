import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiArrowRight } from 'react-icons/fi';

const ServicesPreview = () => {
  const services = [
    {
      icon: FiCode,
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces using React, HTML5, CSS3, and JavaScript.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FiDatabase,
      title: 'Backend Development',
      description: 'Building robust server-side applications with Node.js, Express, and various databases.',
      color: 'from-purple-500 to-pink-500'
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Comprehensive web development services to bring your ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="card group cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.a
            href="/services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 btn-primary text-lg px-8 py-4"
          >
            <span>View All Services</span>
            <FiArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
