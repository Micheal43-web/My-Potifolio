"use client"
import React from 'react'
import { motion } from 'framer-motion';



function AboutCard({ icon, title, desc }) {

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
      <motion.div

        variants={cardVariants}
        initial="hidden"
        whileInView="visible"        // مهم جداً
        viewport={{ once: true, amount: 0.3 }}  // once = يشتغل مرة واحدة
        transition={{ delay: 1.2}}
        className='flex flex-col bg-white backdrop-blur-lg gap-2 border border-gray-400 p-5 rounded-3xl shadow-md hover:-translate-y-1 transition-all'>
        <span>{icon}</span>
        <span className='font-extrabold'>{title}</span>

        <span className='max-w-80'>{desc}</span>
      </motion.div>
    </>
  )
}

export default AboutCard