"use client"

import React from 'react'
import { motion } from 'framer-motion';

function SkillCard({ icon, title }) {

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
        transition={{ delay: 1.2 }}
        className="flex items-center backdrop-blur-md w-fit justify-center gap-3 border border-gray-400 px-5 py-3 rounded-full shadow-md min-w-30 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg transition-all duration-200">
        <img className='h-8' src={icon} />
        <span className="font-bold">{title}</span>
      </motion.div>


    </>
  )
}

export default SkillCard