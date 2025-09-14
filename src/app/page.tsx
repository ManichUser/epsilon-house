"use client"
import Hero from "./components/hero";
import {useState,useEffect } from "react";

const handleScroll=(id:string)=>{
  const elt=document.getElementById(id)
  const rect=elt?.getBoundingClientRect()
  if(rect){
    if(rect.top<=window.innerHeight&&rect.bottom>=0) return true;
    else return false
  }else{
    console.log(`l'element avec l'id ${id} est introuvable`)
  }
}

export default function HomePage() {
  // const [isScrolled,setIsScrolled]=useState(false)
  const [animation, setAnimation]=useState(false);
  const [animation1,setAnimation1]=useState(false)
  const [visibilityState,setVisibilityState]=useState(
    Array.from(document.querySelectorAll('[id]')).reduce((acc,element)=>{
      acc[element.id]=false;
      return acc
    },{}as {[Key:string]:boolean})
  )
  const [showPopup,setShowPopup]=useState(false);
  useEffect(()=>{
    const handleScrollEvent = ()=>{
      const ids= Array.from(document.querySelectorAll('[id]')).map(element =>element.id)
      ids.forEach((id)=>{
        const isVisible =handleScroll(id)
          setVisibilityState((prevVisibilityState)=>({
            ...prevVisibilityState,
            [id]:isVisible,
          })as {[Key:string]:boolean})
          if(isVisible)setAnimation(true)
            else setAnimation(false)
      })
      const comment=document.getElementById('')
   
    }
    window.addEventListener("scroll",handleScrollEvent);
    return ()=>window.removeEventListener("scroll",handleScrollEvent);
  },[]);
  const n=16;
  return (
    <main className="flex flex-col items-center   justify-center min-h-screen">
      <Hero></Hero>
      <section className=" lg:w-screen lg:h-screen lg:mt-2 
                          relative top-32 mt-2 text-white " >
      <img 
          src="/img6.png" 
          alt="hero" 
          className="h-96 top-0 lef-0 w-screen absolute z-1000 
                    lg:w-1/2 lg:h-screen lg:right-0" 
      />
       <div className="relative">
          <h1 className="lg:text-5xl lg:mt-24
                      text-4xl  w-screen pl-20  pt-4 pb-4 relative mt-16 font-bold bg-blue-700">Why choose Epsilon House ?</h1>
          <div className="mt-12 flex-col justify-around h-full font-bold text-2xl  pl-48
                          lg:text-blue-800 lg:h-full lg:text-4xl">
            <div  className="flex items-center mb-3 gap-3">
              <img src="/check.png" 
              className={` h-auto w-auto duration-1000
              ${animation? "opacity-100" : " opacity-10"}`}
              alt="check" />
              <span className={` duration-1000 
              ${animation? "opacity-100 ml-0" : " opacity-50 ml-16 "}`}>Fast</span>
            </div>
            <div className="flex items-center mb-3 gap-3">
              <img src="/check.png"
              className={` h-auto w-auto duration-1000
              ${animation? "opacity-100" : " opacity-10"}`}
              alt="check" />
              <span className={` duration-1000 
              ${animation? "opacity-100 ml-0" : " opacity-50 ml-16 "}`}>Sure</span>
            </div>
            <div id="elt3" className="flex items-center gap-3">
              <img src="/check.png" 
              className={` h-auto w-auto duration-1000 
              ${animation? "opacity-100" : " opacity-10"}`}
              alt="check" />
              <span className={` duration-1000 
              ${animation? "opacity-100 ml-0" : " opacity-50 ml-16 "}`}>Effective</span>
            </div> 
          </div>
        </div>
        <div className=" lg:hidden
        bg-black/50 top-0 right-0 absolute w-80 h-96 rounded-l-xl rounded-b-xl shadow-sm"></div>
      </section> 
      <section className="relative top-40  mt-2 pt-8 flex flex-col  gap-8">
        <div className="flex justify-between w-screen pl-5 pr-7">
          <h1 className="text-2xl text-blue-700 font-extrabold"> Comments</h1>
          <button onClick={()=>{setShowPopup(true)}} className="font-bold  bg-blue-500 active:bg-blue-600 h-8 rounded-md w-16">add</button>
        </div>
          {showPopup && (<div className="fixed h-auto inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
            <div className="items-center flex flex-col space-y-4">
            <h1 className="font-bold text-2xl text-white mb-4">Entrer votre commentaire</h1>
                  <form action="/" className="flex flex-col space-y-3 " method="post">
                  <input 
                    type="text"
                    className="border w-72 border-blue-400 text-black p-2 rounded mb-3" 
                    placeholder="votre Nom" 
                    required />
                  <input
                    type="text"
                    placeholder="zone de saisir"
                    required
                    className="border w-72 border-blue-400 text-black p-2 rounded mb-3"
                  />
                  <button
                    type="submit"
                    className="bg-blue-500  text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                  >
                    Poster
                  </button>
                  </form>
                  <button className="text-blue-500 underline active:text-white" onClick={()=>{setShowPopup(false)}}>Fermer</button>
            </div>
            </div>
          )}
      
      </section>
    </main>
  );
}
