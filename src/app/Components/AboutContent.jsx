"use client"

import React from 'react'
import AboutCard from './AboutCard'
import { Flame, Gauge, Globe, PencilRuler } from 'lucide-react'
import { motion } from 'framer-motion';

function AboutContent() {


  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.4, ease: "easeOut" }
    }
  };


  return (
    <>
      <div className='mt-60'>
        <span className='text-3xl font-extrabold'>About Me</span>

        <div className='flex gap-10 flex-col xl:flex-row justify-between mt-10 lg:mt-15'>
          <motion.span
            
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"        // مهم جداً
            viewport={{ once: true, amount: 0.3 }}  // once = يشتغل مرة واحدة
            transition={{ delay: 1.2 }}
            className='max-w-150 text-lg md:text-xl text-gray-500'>
            I’m a frontend developer passionate about building modern, responsive, and user-friendly web applications. I enjoy creating clean interfaces, smooth user experiences, and real-world digital products using technologies like React, Next.js, and Firebase. My focus is on building scalable and visually polished experiences that combine performance with modern design.

          </motion.span>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <AboutCard icon={<Globe />} title={"Serverless Full-stack Development"} desc={"Building modern and responsive web interfaces using React, Next.js and firebase"} />
            <AboutCard icon={<PencilRuler />} title={"UI/UX Focus"} desc={"Creating clean user experiences with smooth layouts and modern design patterns."} />
            <AboutCard icon={<Flame />} title={"Firebase Integration"} desc={"Working with authentication, databases, and scalable backend services."} />
            <AboutCard icon={<Gauge />} title={"Performance Optimization"} desc={"Building fast, accessible, and mobile-friendly applications."} />
          </div>
        </div>
      </div>
    </>
  )
}

export default AboutContent