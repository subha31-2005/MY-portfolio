import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiFacebook, FiMessageCircle } from 'react-icons/fi';
import Hero from '../components/Hero';
import AboutPreview from '../components/AboutPreview';
import ServicesPreview from '../components/ServicesPreview';
import ProjectsPreview from '../components/ProjectsPreview';
import ContactPreview from '../components/ContactPreview';

const Home = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: FiLinkedin, href: 'https://www.linkedin.com/in/subhamoydasmalakr', color: 'hover:text-blue-400' },
    { name: 'GitHub', icon: FiGithub, href: 'https://github.com/subha31-2005', color: 'hover:text-gray-300' },
   
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <Hero />

      {/* Social Links Fixed */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed left-6 top-1/2 transform -translate-y-1/2 z-30 hidden lg:block"
      >
        <div className="flex flex-col space-y-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.href}
                whileHover={{ scale: 1.2, x: 10 }}
                whileTap={{ scale: 0.95 }}
                className={`social-link ${social.color} p-3 rounded-full glass-effect`}
                title={social.name}
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </div>
      </motion.div>

     
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="fixed right-6 top-1/2 transform -translate-y-1/2 z-30 hidden lg:block"
        >
          <motion.a
            href="/D:/my portfolio/subhamoy's portfolio/cv/subhamoyresume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center space-x-2 px-6 py-3"
          >
            <FiDownload size={20} />
            <span>Download CV</span>
          </motion.a>
        </motion.div>
      <AboutPreview />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Projects Preview */}
      <ProjectsPreview />

      {/* Contact Preview */}
      <ContactPreview />
    </motion.div>
  );
};

export default Home;
