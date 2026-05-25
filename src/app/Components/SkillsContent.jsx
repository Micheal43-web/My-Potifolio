"use client"
import React, { useState , useEffect } from 'react'
import SkillCard from './SkillCard';
import { getDocs , collection  } from 'firebase/firestore';
import { db } from '../lib/firebaseConfig';


function SkillsContent() {

  const [skills , setSkills] = useState([])

  useEffect(() => {
      const fetchSkills = async () => {
        try {
          const querySnapshot = await getDocs(collection(db, "skills"));
          const data = querySnapshot.docs.map(doc => ({
            id: doc.firebaseId,
            ...doc.data()
          }));
          setSkills(data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchSkills();
    }, []);

    

  return (
    <>
      <div className='mt-60'>
        <span className='text-3xl font-extrabold'>My Tech Stack</span>

        <div className='flex gap-6 justify-center mt-10 md:mt-15 flex-wrap'>
          {
            skills.map((item,index) => {
              return (
                <SkillCard key={index} title={item.title} icon={item.icon}/>
              )
            }) 
          }
        </div>
        
      </div>
    </>
  )
}

export default SkillsContent