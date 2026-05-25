import { Pen, ServerIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { FaServicestack } from 'react-icons/fa'
import { RiServiceBellFill, RiServiceBellLine } from 'react-icons/ri'

function SideBar() {
  return (
    <div className='flex fixed h-dvh flex-col gap-10 bg-zinc-100/10 p-4'>
      <Link className='flex gap-3' href={"/dashboard/addProject"}>
        <Pen />
        <span className='hidden md:block'>Add Project</span>
      </Link>
      <Link className='flex gap-3' href={"/dashboard/addSkill"}>
        <RiServiceBellLine size={25}/>
        <span  className='hidden md:block'>Add Skill</span>
      </Link>
    </div>
  )
}

export default SideBar