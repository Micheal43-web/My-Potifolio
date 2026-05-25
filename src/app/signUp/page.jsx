"use client"

import { useContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword , updateProfile} from "firebase/auth";
import { auth } from "./../lib/firebaseConfig";
import { UserContext } from "../UserContext";
import { useRouter } from "next/navigation";
import NavBar from "../Components/Header";





function SignUp() {

  const { user } = useContext(UserContext)
 

  const [userName,setUserName] = useState("")
  const [email,setEmail] = useState("")
  const [pass,setPass] = useState("")
  const [error , setError] = useState("")
  

  const navigate = useRouter()

  useEffect(() => {
    if(user != null) {
      navigate.push("/")
    }
  },[user,navigate])
  

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {

      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const newUser = userCredential.user;


      if (newUser) {
        await updateProfile(newUser, {
          displayName: userName,
        });
        
        navigate.push("/")
      }
    } catch (err) {
      setError("Error : " + err);
    }

  };



  return (
    <>
      <NavBar />
      <div className="flex flex-col min-h-screen items-center justify-center ">
        <form onSubmit={handleRegister} className="signUp flex flex-col   gap-1 border border-gray-200 bg-white w-80 h-105 md:h-115 md:w-110 px-10 pt-18 shadow-xl rounded-2xl">
          <h1 className="head text-3xl font-bold text-center mb-7">Sign-Up</h1>
          {error && <p className="text-red-500 text-sm text-center mb-2">{error}</p>}
          <div className="inputs flex flex-col gap-5">
            <input
              placeholder="User Name..."
              className="border  border-gray-100 py-2 px-5 rounded-full outline-0"
              onChange={(e) => setUserName(e.target.value)}
            />
            <input
              placeholder="example@email.com"
              className="border   border-gray-100 py-2 px-5 rounded-full outline-0"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              placeholder="Password..."
              className="border  border-gray-100 py-2 px-5 rounded-full outline-0"
              onChange={(e) => setPass(e.target.value)}
            />
            
          </div>
          <button className="bg-black py-2 mx-10 my-10 text-white shadow-lg rounded-full cursor-pointer hover:-translate-y-2 transition-all duration-300">Sign-Up</button>
        </form>
      </div>
    </>
  );
}




export default SignUp;