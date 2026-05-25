"use client";

import { ArrowRight } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import ProjectCard from './ProjectCard';
import { getDocs, collection, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebaseConfig';
import { doc } from 'firebase/firestore';
import { motion } from 'framer-motion';




function FeaturedProjects() {

  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const data = querySnapshot.docs.map(doc => ({
          firebaseId: doc.id,
          ...doc.data()
        }));
        setProjects(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, []);

  const deleteItem = async (id) => {
    try {
      if (window.confirm("Are you sure?")) {
        console.log(id)
        await deleteDoc(doc(db, "projects", id));
        setProjects((prev) => prev.filter(item => item.firebaseId !== id));
        console.log("deleted")
      }
    } catch (err) {
      console.log(err)
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };


  return (
    <>
      <motion.div className='mt-60 ' 
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"        // مهم جداً
          viewport={{ once: true, amount: 0.5 }}  // once = يشتغل مرة واحدة
          transition={{ delay: 1.5 , ease: "easeOut"}} >

        <span className='text-2xl font-bold '>Featured Projects</span>



        <div className="flex w-full items-center justify-center xl:justify-start gap-10 flex-wrap mt-10 lg:mt-20 ">
          {
            projects.length > 0 ?
              projects.map((item, index) => {
                return (

                  <ProjectCard func={() => deleteItem(item.firebaseId)} key={index} title={item.title} img={item.img} desc={item.desc} id={item.id} demoLink={item.demoLink} ghLink={item.ghLink} />

                );
              })
              : <p className='text-center'>No Project Added yet !</p>
          }
        </div>
      </motion.div>
    </>
  )
}

export default FeaturedProjects