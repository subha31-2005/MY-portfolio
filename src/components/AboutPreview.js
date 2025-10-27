// import React from 'react';
// import { motion } from 'framer-motion';
// import { FiUser, FiArrowRight } from 'react-icons/fi';

// const AboutPreview = () => {
//   const skills = [
//     'React.js', 'Node.js', 'JavaScript', 'TypeScript', 
//     'Python', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'
//   ];

//   return (
//     <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ y: 50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="section-title">
//             About <span className="gradient-text">Me</span>
//           </h2>
//           <p className="text-xl text-white/70 max-w-3xl mx-auto">
//             Get to know more about my journey, skills, and passion for web development
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Content */}
//           <motion.div
//             initial={{ x: -50, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             <div className="card">
//               <h3 className="text-2xl font-bold text-white mb-6">
//                 Passionate Full Stack Developer
//               </h3>
//               <p className="text-white/70 mb-6 leading-relaxed">
//                 I'm a dedicated web developer with over 3 years of experience in creating 
//                 modern, responsive, and user-friendly web applications. I specialize in 
//                 React.js, Node.js, and various modern web technologies.
//               </p>
//               <p className="text-white/70 mb-8 leading-relaxed">
//                 My journey in web development started with a curiosity about how websites 
//                 work, and it has evolved into a passion for creating digital solutions that 
//                 make a difference in people's lives.
//               </p>
              
//               {/* Skills */}
//               <div className="mb-8">
//                 <h4 className="text-lg font-semibold text-white mb-4">Key Skills</h4>
//                 <div className="flex flex-wrap gap-2">
//                   {skills.map((skill, index) => (
//                     <motion.span
//                       key={skill}
//                       initial={{ scale: 0 }}
//                       whileInView={{ scale: 1 }}
//                       transition={{ delay: index * 0.1 }}
//                       viewport={{ once: true }}
//                       className="px-3 py-1 bg-white/10 rounded-full text-white/70 text-sm backdrop-blur-md"
//                     >
//                       {skill}
//                     </motion.span>
//                   ))}
//                 </div>
//               </div>

//               <motion.a
//                 href="/about"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center space-x-2 btn-primary"
//               >
//                 <span>Learn More</span>
//                 <FiArrowRight size={16} />
//               </motion.a>
//             </div>
//           </motion.div>

//           /* Image/Visual */}
//                 <motion.div
//                 initial={{ x: 50, opacity: 0 }}
//                 whileInView={{ x: 0, opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 viewport={{ once: true }}
//                 className="relative"
//                 >
//                 <div className="relative">
//                   <div className="w-full h-96 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
//                   <img 
//                     src={require('../images/whatsapp img.jpg')}
//                     alt="Subhamoy Das Malakar"
//                     className="w-full h-full object-cover rounded-2xl"
//                     onError={(e) => {
//                     e.currentTarget.style.display = 'none';
//                     if (e.currentTarget.nextSibling) {
//                       e.currentTarget.nextSibling.style.display = 'flex';
//                     }
//                     }}
//                   />
//                   <div className="text-center hidden">
//                     <FiUser size={80} className="text-white/40 mx-auto mb-4" />
//                     <p className="text-white/60">Profile Image</p>
//                     <p className="text-white/40 text-sm">Add your photo here</p>
//                   </div>
//                   </div>
                  
//                   {/* Floating elements */}
//                   <motion.div
//                   animate={{ y: [0, -20, 0] }}
//                   transition={{ duration: 3, repeat: Infinity }}
//                   className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/30 rounded-full blur-xl"
//                   ></motion.div>
//                   <motion.div
//                   animate={{ y: [0, 20, 0] }}
//                   transition={{ duration: 4, repeat: Infinity, delay: 1 }}
//                   className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/30 rounded-full blur-xl"
//                   ></motion.div>
//                 </div>
//                 </motion.div>
//                     e.target.style.display = 'none';
//                     e.target.nextSibling.style.display = 'flex';
//                   }}
//                 />
//                 <div className="text-center hidden">
//                   <FiUser size={80} className="text-white/40 mx-auto mb-4" />
//                   <p className="text-white/60">Profile Image</p>
//                   <p className="text-white/40 text-sm">Add your photo here</p>
//                 </div>
//               </div>
              
//               {/* Floating elements */}
//               <motion.div
//                 animate={{ y: [0, -20, 0] }}
//                 transition={{ duration: 3, repeat: Infinity }}
//                 className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/30 rounded-full blur-xl"
//               ></motion.div>
//               <motion.div
//                 animate={{ y: [0, 20, 0] }}
//                 transition={{ duration: 4, repeat: Infinity, delay: 1 }}
//                 className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/30 rounded-full blur-xl"
//               ></motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutPreview;
import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiArrowRight } from 'react-icons/fi';

const AboutPreview = () => {
  const skills = [
    'React.js', 'Node.js', 'JavaScript', 'TypeScript',
    'Python', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Get to know more about my journey, skills, and passion for web development
          </p>
        </motion.div>

        {/* Content + Image Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-6">
                Passionate Full Stack Developer
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                I'm a dedicated web developer with over 3 years of experience in creating
                modern, responsive, and user-friendly web applications. I specialize in
                React.js, Node.js, and various modern web technologies.
              </p>
              <p className="text-white/70 mb-8 leading-relaxed">
                My journey in web development started with a curiosity about how websites
                work, and it has evolved into a passion for creating digital solutions that
                make a difference in people's lives.
              </p>

              {/* Skills */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">Key Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="px-3 py-1 bg-white/10 rounded-full text-white/70 text-sm backdrop-blur-md"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.a
                href="/about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 btn-primary"
              >
                <span>Learn More</span>
                <FiArrowRight size={16} />
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Image Section */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <div className="w-full h-96 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
                <img
                  src={require('../assets/images/WhatsApp Image 2025-10-27 at 20.38.58_014bb40f.jpg')}
                  alt="Subhamoy Das Malakar"
                  className="w-full h-full object-cover rounded-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="text-center hidden">
                  <FiUser size={80} className="text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">Profile Image</p>
                  <p className="text-white/40 text-sm">Add your photo here</p>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/30 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/30 rounded-full blur-xl"
              ></motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
