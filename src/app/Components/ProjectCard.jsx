"use client"

import Image from 'next/image'
import Link from 'next/link'
import React, { useContext } from 'react'
import { UserContext } from '../UserContext'
import { Trash } from 'lucide-react'

function ProjectCard({img,title,desc,id,func}) {
  const {user} = useContext(UserContext)
  return (
    <>
      <Link href={`/projects/${id}`} className='flex flex-col p-5 gap-2 bg-white hover:-translate-y-1 cursor-pointer transition-all rounded-3xl shadow-xl shadow-stone-300 border border-gray-200 w-110'>

        <img src={img} alt="" className='rounded-2xl mb-3'/>
        
        <span className='font-bold uppercase'>{title}</span>
        <div className='flex justify-between'>
          <span className='text-gray-600'>{desc.slice(0,20)} ...</span>
          {
            user?.email === "michealwaled16@gmail.com" &&
            (<button onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              func();
            }} className='text-red-400 cursor-pointer hover:-translate-y-1 transition-all'><Trash /></button> )
          }
        </div>

        
      </Link>
      
    </>
  )
}

export default ProjectCard