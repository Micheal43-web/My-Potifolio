"use client"

import React from 'react'
import { motion } from 'framer-motion';

function GITCard({ icon, title, desc, link }) {

  const copyLink = async () => {
    await navigator.clipboard.writeText(link);
    alert("Link copied!");
  };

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
      className='flex grow flex-col py-7 px-2 gap-2 items-center border border-gray-400 rounded-3xl shadow-md hover:-translate-y-1 transition-all'>
        <span >{icon}</span>
        <span className='font-extrabold'>{title}</span>
        <span onClick={copyLink} className='text-blue-500 cursor-pointer text-sm text-center'>{link}</span>
        <span className='font-extralight'>{desc}</span>
      </motion.div>
    </>
  )
}

export default GITCard