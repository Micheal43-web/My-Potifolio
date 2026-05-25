"use client";
import { db } from "./../../lib/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useEffect, useState, use, useRef } from "react";
import Header from "@/app/Components/Header";
import Image from "next/image";

function ProductsPage({ params }) {
  const resolvedParams = use(params);
  const id = resolvedParams?.id;
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const loadingRef = useRef(true);

  useEffect(() => {
    if (!id) return;
    const getProject = async () => {
      try {
        const q = query(collection(db, "projects"), where("id", "==", id));
        const querySnap = await getDocs(q);
        if (!querySnap.empty) {
          const docSnap = querySnap.docs[0];
          setProject({ firebaseId: docSnap.id, ...docSnap.data() });
        } else {
          setErrorMsg("Project not found!");
        }
      } catch (err) {
        setErrorMsg("Connection Error");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };
    const timeout = setTimeout(() => {
      if (loadingRef.current) {
        setErrorMsg("Request Timeout");
        setLoading(false);
      }
    }, 7000);
    getProject();
    return () => clearTimeout(timeout);
  }, [id]);

  if (loading) return <div className="p-20 text-center text-xl text-gray-500">Loading...</div>;
  if (errorMsg || !project) {
    return (
      <div className="p-20 flex items-center justify-center min-h-screen">
        <h1 className=" text-2xl text-center font-extralight">{errorMsg || "Not Found"}</h1>
      </div>
    );
  }
  return (
    <>
      <Header />
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex p-7 flex-col md:flex-row gap-10 bg-white border border-gray-200 rounded-3xl shadow-2xl">

          <img
            src={project.img}
            alt={project.title}
            className=" rounded-2xl object-cover border"
          />
          <div className="flex flex-col gap-4">
            <h1>{project.title}</h1>
            <hr />
            <span className="text-gray-600 max-w-100">{project.desc}</span>
            <hr />
            <a href={project.demoLink} >Demo: <span className="text-blue-400">{project.demoLink}</span></a>
            <a href={project.githubLink} >GitHub Link: <span className="text-blue-400">{project.githubLink}</span></a>
            
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductsPage;