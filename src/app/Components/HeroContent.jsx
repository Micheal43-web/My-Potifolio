"use client"
import { ArrowRight } from 'lucide-react'
import React from 'react'
import { motion } from 'framer-motion'

function HeroContent() {
  return (
    <>
      <motion.span initial={{ opacity: 0, y: 50 }}   
        animate={{ opacity: 1, y: 0 }}    
        transition={{ duration: 0.6, ease: "easeOut" }} className='text-xl font-semibold'>Hello! I'm Michael.</motion.span>
      <motion.h1
        className='text-5xl md:text-7xl lg:text-9xl font-extrabold mt-5 max-w-30 text-wrap md:max-w-full'
        initial={{ opacity: 0, y: 50 }}   
        animate={{ opacity: 1, y: 0 }}    
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Building modern web experience <br /> with
        <span className='text-[#afb3bb] lg:text-8xl md:6xl text-3xl block'>Next.js&Firebase.</span>
      </motion.h1>
      <motion.div initial={{ opacity: 0, y: 50 }}   
        animate={{ opacity: 1, y: 0 }}    
        transition={{ duration: 1.2, ease: "easeOut" }} className='flex items-start justify-between mt-12 flex-col-reverse md:flex-row md:gap-0 gap-10'>
        <button className='bg-[#00010a] flex items-center justify-between py-5 px-8 gap-3 text-white rounded-full cursor-pointer hover:-translate-y-1 transition-all'>
          <span>My Projects </span>
          <ArrowRight />
        </button>
        <span className='max-w-130 text-sm '>
          Frontend developer focused on building modern, responsive, and user-friendly web experiences using React, Next.js, and Firebase.

        </span>
      </motion.div>
    </>
  )
}

export default HeroContent