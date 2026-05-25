"use client"

import SideBar from '@/app/Components/SideBar'

import Header from "./../../Components/Header"
import Footer from '@/app/Components/Footer'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import { addDoc , collection } from 'firebase/firestore';
import { db } from '@/app/lib/firebaseConfig';

function page() {


  const [title,setTitle] = useState("");
  const [icon,setIcon] = useState("");



  const navigate = useRouter()
  
  
    const handleAddSkill = async (e) => {
      e.preventDefault();
  
      if (title && icon) {
        await addDoc(collection(db, "skills"), {
          title : title,
          icon : icon,
          
        });
        alert("Item Added Successfully!");
        navigate.push("/");
      }
      else {
        alert("Please Make The Inputs Full To Add Skill");
      }
    }

  return (
    <>
      <Header />
      <div>
        <SideBar />
      </div>
      <div className="flex flex-col min-h-screen items-center justify-center ">
        <form onSubmit={handleAddSkill} className=" flex flex-col   gap-1 border border-gray-200 bg-white w-80 md:w-110 px-10 pt-18 shadow-xl rounded-4xl">
          <h1 className="head text-3xl font-bold text-center mb-7">Add Skill</h1>
          
          <div className="inputs flex flex-col gap-5">
            <input
              placeholder="Title..."
              className="border  border-gray-100 py-2 px-5 rounded-full outline-0"
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              placeholder="Icon..."
              className="border   border-gray-100 py-2 px-5 rounded-full outline-0"
              onChange={(e) => setIcon(e.target.value)}
            />
            
            
          </div>
          <button className="bg-black py-2 mx-10 my-10 text-white shadow-lg rounded-2xl cursor-pointer hover:-translate-y-2 transition-all duration-300">Add Skill</button>
        </form>
      </div>
      <Footer />
    </>
  )
}

export default page