import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHome, FiUser, FiSettings, FiFolder, FiMail } from 'react-icons/fi';

const OverlayMenu = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: 'Home', href: '/', icon: FiHome },
    { name: 'About', href: '/about', icon: FiUser },
    { name: 'Services', href: '/services', icon: FiSettings },
    { name: 'Projects', href: '/projects', icon: FiFolder },
    { name: 'Contact', href: '/contact', icon: FiMail },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-80 max-w-sm bg-black/95 backdrop-blur-md border-l border-white/10 z-50"
          >
            <div className="p-6">
              {/* Close button */}
              <div className="flex justify-end mb-8">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-white/70 p-2"
                >
                  <FiX size={24} />
                </motion.button>
              </div>

              {/* Menu items */}
              <nav className="space-y-4">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-4 text-white/70 hover:text-white transition-colors duration-300 py-3 px-4 rounded-lg hover:bg-white/10"
                    >
                      <Icon size={20} />
                      <span className="text-lg font-medium">{item.name}</span>
                    </motion.a>
                  );
                })}
              </nav>

              {/* Social links */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-12 pt-8 border-t border-white/10"
              >
                <p className="text-white/60 text-sm mb-4">Follow me</p>
                <div className="flex space-x-4">
                  {[
                    { name: 'LinkedIn', href: '#', color: 'hover:text-blue-400' },
                    { name: 'GitHub', href: '#', color: 'hover:text-gray-300' },
                    { name: 'Instagram', href: '#', color: 'hover:text-pink-400' },
                    { name: 'Twitter', href: '#', color: 'hover:text-blue-300' },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                        className={`text-white/60 ${social.color} transition-colors duration-300`}
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OverlayMenu;
