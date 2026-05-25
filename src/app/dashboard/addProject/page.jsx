"use client"

import SideBar from '@/app/Components/SideBar'
import React, { useState } from 'react'
import Header from "./../../Components/Header"
import Footer from '@/app/Components/Footer';
import { useRouter } from 'next/navigation';
import { addDoc , collection } from 'firebase/firestore';
import { db } from '@/app/lib/firebaseConfig';

function page() {

  const [title, setTitle] = useState("");
  const [id, setId] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState("")
  const [dmLink, setDmLink] = useState("")
  const [ghLink, setGHLink] = useState("")

  const navigate = useRouter()


  const handleAddProject = async (e) => {
    e.preventDefault();

    if (title && img && dmLink && ghLink && desc) {
      await addDoc(collection(db, "projects"), {
        title : title,
        id : id,
        demoLink: dmLink,
        img: img,
        desc: desc,
        githubLink: ghLink
      });
      alert("Item Added Successfully!");
      navigate.push("/");
    }
    else {
      alert("Please Make The Inputs Full To Add Project");
    }
  }



  return (
    <>
      <Header />
      <div>
        <SideBar />
      </div>
      <div className="flex flex-col min-h-screen items-center justify-center ">
        <form onSubmit={handleAddProject} className=" flex flex-col   gap-1 border border-gray-200 bg-white w-80 md:w-110 px-10 pt-18 shadow-xl rounded-4xl">
          <h1 className="head text-3xl font-bold text-center mb-7">Add Project</h1>

          <div className="inputs flex flex-col gap-5">
            <input
              placeholder="Id..."
              className="border  border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setId(e.target.value)}
            />
            <input
              placeholder="Title..."
              className="border  border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Desc..."
              className="border   border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setDesc(e.target.value)}
            />
            <input
              placeholder="Image URL"
              className="border  border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setImg(e.target.value)}
            />
            <input
              placeholder="Demo Link"
              className="border  border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setDmLink(e.target.value)}
            />
            <input
              placeholder="GitHub Link"
              className="border  border-gray-100 py-2 px-5 rounded-2xl outline-0"
              onChange={(e) => setGHLink(e.target.value)}
            />

          </div>
          <button className="bg-black py-2 mx-10 my-10 text-white shadow-lg rounded-2xl cursor-pointer hover:-translate-y-2 transition-all duration-300">Add Project</button>
        </form>
      </div>
      <Footer />
    </>
  )
}

export default page