"use client"

import React from 'react'
import GITCard from './GITCard'
import { Mail } from 'lucide-react'
import { SiGithub, SiGmail } from 'react-icons/si'
import { SlSocialLinkedin } from 'react-icons/sl'
import { motion } from 'framer-motion';




function GetInTouch() {


  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.4, ease: "easeOut" }
    }
  };


  return (
    <div className='mt-60'>
      <span className='text-3xl font-extrabold block mb-10'>Get In Touch</span>
      <motion.span
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"        // مهم جداً
        viewport={{ once: true, amount: 0.3 }}  // once = يشتغل مرة واحدة
        transition={{ delay: 1.2 }}
      className=''>
        Have a project in mind or want to collaborate?  Feel free to reach out anytime.
      </motion.span>
      <div className='flex flex-wrap gap-5 mt-10'>
        <GITCard icon={<SiGmail size={28} />} title={"Email"} desc={"Best way to reach me"} link={"michael.webdev16@gmail.com"} />
        <GITCard icon={<SlSocialLinkedin size={28} />} title={"LinkedIn"} desc={"Let’s connect professionally"} link={"https://www.linkedin.com/in/michael-waled-0287003b8/"} />
        <GITCard icon={<SiGithub size={28} />} title={"Github"} desc={"Check my repositories"} link={"https://github.com/Micheal43-web"} />

      </div>
    </div>
  )
}

export default GetInTouch