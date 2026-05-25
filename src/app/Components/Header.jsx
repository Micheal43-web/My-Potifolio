

"use client"


import Link from "next/link";
import { useContext, useState } from "react";
import { UserContext } from "../UserContext.jsx";






function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useContext(UserContext);


  // حالة الأدمن
  if (user?.email === "michealwaled16@gmail.com") {
    return (
      <nav className="z-1000 px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">

        <span className="text-xl md:text-3xl font-bold">Michael</span>

        <div className="hidden md:flex items-center rounded-full px-5 py-1 gap-3">
          <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
            Home
          </Link>
          
          <Link href="/dashboard/addProject" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
            Dashboard
          </Link>

        </div>

        <div className="buttons flex items-center">


          <span className="hidden md:block">Hi, {user.displayName}</span>
        </div>

        <div className="btnsMob flex items-center gap-4 md:hidden">

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
            <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
              Home
            </Link>
            

            <Link href="/dashboard/addProject" className="block px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
              Dashboard
            </Link>

            <hr className="mt-2" />
            <span className="px-4 mt-2">Hi, {user.displayName}</span>
          </div>
        )}
      </nav>
    );
  }

  // حالة المستخدم العادي
  else if (user != null) {
    return (
      <nav className="z-1000 glassmorphism px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">
        <span className="text-xl md:text-3xl font-bold">Michael</span>

        <div className="hidden md:flex items-center rounded-full px-5 py-1 gap-3">
          <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
            Home
          </Link>
          
            
              
           
          
        </div>

        <div className="buttons flex items-center">


          <span className="hidden md:block">Hi, {user.displayName}</span>
        </div>

        <div className="btnsMob flex items-center gap-4 md:hidden">

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
            <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-black hover:text-zinc-400">
              Home
            </Link>
            
              
            
             

            <hr className="mt-2" />
            <span className="px-4 mt-2">Hi, {user.displayName}</span>
          </div>
        )}
      </nav>
    );
  }

  // حالة غير المسجل
  else {
    return (
      <nav className="z-1000 glassmorphism px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">
        <span className="text-xl md:text-3xl font-bold">Michael</span>



        <div className="buttons md:flex hidden items-center">


          <Link href={"/signUp"} className="bg-[#00010a] text-white py-2 px-7 rounded-full font-light cursor-pointer hover:-translate-y-1 transition-all">Sign-Up</Link>
        </div>

        <div className="btnsMob flex items-center gap-4 md:hidden">

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">


            

            <Link href={"/signUp"} className="bg-[#00010a] text-white py-2 px-7 rounded-full font-light cursor-pointer hover:-translate-y-1 transition-all">Sign-Up</Link>
            
          </div>
        )}
      </nav>
    );
  }
}

export default NavBar;